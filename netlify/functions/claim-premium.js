// CBC Best — netlify/functions/claim-premium.js
// A signed-in visitor sends the M-Pesa code they paid with. If the code is in "receipts" and unused,
// Premium is activated at once (or extended) and the receipt is marked used.
const admin = require('firebase-admin');
const { notifyUser, notifyAdmins } = require('./lib/notify');

function init() {
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
}
const json = (c, o) => ({ statusCode: c, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
const PRICES = { month: { price: 99, days: 30, label: '1 Month' }, term: { price: 249, days: 90, label: '1 Term' }, year: { price: 799, days: 365, label: '1 Year' } };
function planFor(amount) {
  if (amount >= 799) return { plan: 'year', days: 365 };
  if (amount >= 249) return { plan: 'term', days: 90 };
  if (amount >= 99) return { plan: 'month', days: 30 };
  return null;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false });
  try {
    init();
    const h = event.headers.authorization || event.headers.Authorization || '';
    const dec = await admin.auth().verifyIdToken(h.replace(/^Bearer\s+/i, ''));
    const db = admin.firestore();
    const reqBody = JSON.parse(event.body || '{}');
    let code = String(reqBody.code || '').trim().toUpperCase();
    const nameWords = String(reqBody.name || '').toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 3);
    const want = PRICES[String(reqBody.plan || '')] ? String(reqBody.plan) : '';
    if (!/^[A-Z0-9]{10}$/.test(code)) return json(200, { ok: false, status: 'bad_code', message: 'An M-Pesa code has 10 letters and numbers, for example UAB1CDE2FG.' });

    // Typing slips: O/0 and I/1 look alike. If the exact code is not found, try the look-alike versions.
    if (/^[A-Z0-9]{10}$/.test(code) && !(await db.collection('receipts').doc(code).get()).exists) {
      const SW = { O: '0', '0': 'O', I: '1', '1': 'I' };
      let vs = [code];
      for (let i = 0; i < code.length; i++) if (SW[code[i]]) { const add = []; vs.forEach(v => { if (vs.length + add.length < 64) add.push(v.slice(0, i) + SW[code[i]] + v.slice(i + 1)); }); vs = vs.concat(add); }
      const snaps = await db.getAll(...vs.slice(1).map(v => db.collection('receipts').doc(v)));
      const hit = snaps.find(x => x.exists);
      if (hit) code = hit.id;
    }
    const rRef = db.collection('receipts').doc(code), uRef = db.collection('users').doc(dec.uid);
    const result = await db.runTransaction(async (t) => {
      const r = await t.get(rRef);
      if (!r.exists) return { ok: false, status: 'not_found', message: 'We have not received this payment yet. Wait 1 to 2 minutes and try again. If it still fails, use the "Send my payment code" form just below this box and the owner will approve it.' };
      const rd = r.data();
      const ageMs = rd.createdAt && rd.createdAt.toMillis ? Date.now() - rd.createdAt.toMillis() : 0;
      if (!rd.used && ageMs > 72 * 3600 * 1000) return { ok: false, status: 'old', message: 'This payment is more than 3 days old and can no longer be activated automatically. Use the "Send my payment code" form just below this box and the owner will approve it.' };
      const payerWords = String(rd.from || '').toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 3);
      if (!rd.used && payerWords.length && !nameWords.some(w => payerWords.includes(w))) return { ok: false, status: 'name', message: 'The name does not match the M-Pesa payer name. Type your name exactly as it appears in your M-Pesa messages (your registered M-Pesa name).' };
      if (rd.used) return { ok: false, status: 'used', message: rd.usedBy === dec.uid ? 'This code was already used on your account.' : 'This code has already been used.' };
      const p = planFor(rd.amount);   // the plan is decided by the amount actually paid
      if (!p) return { ok: false, status: 'low', message: 'The amount (Ksh ' + rd.amount + ') is below the lowest plan (Ksh 99). Please contact the owner.' };
      const u = await t.get(uRef);
      const cur = u.exists ? u.data() : {};
      const base = Math.max(Date.now(), cur.premium === true && Number(cur.premiumUntil || 0) > Date.now() ? Number(cur.premiumUntil) : 0);
      const until = base + p.days * 86400000;
      if (u.exists) t.update(uRef, { premium: true, premiumUntil: until });
      else t.set(uRef, { name: dec.name || '', email: dec.email || '', premium: true, premiumUntil: until, createdAt: admin.firestore.FieldValue.serverTimestamp() });
      t.update(rRef, { used: true, usedBy: dec.uid, usedAt: admin.firestore.FieldValue.serverTimestamp() });
      t.set(db.collection('payments').doc(code), { uid: dec.uid, email: dec.email || '', plan: p.plan, amount: rd.amount, code, phone: '', status: 'approved', auto: true, createdAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
      return { ok: true, status: 'activated', plan: p.plan, label: PRICES[p.plan].label, amount: rd.amount, days: p.days, until };
    });
    if (result && result.ok) {
      const when = new Date(result.until).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Nairobi' });
      await Promise.all([
        notifyUser(db, dec.uid, { id: 'prem-' + code, type: 'premium', title: 'Premium is now active ⭐', body: result.label + ' is switched on until ' + when + '. Thank you!', link: 'premium.html', push: false }),
        notifyAdmins(db, { id: 'act-' + code, type: 'premium', title: '⭐ ' + (dec.name || dec.email || 'A learner') + ' activated ' + result.label, body: 'Ksh ' + result.amount + ' · code ' + code + ' · active until ' + when + '.', link: 'premium-admin.html#pay' })
      ]).catch(() => {});
    }
    return json(200, result);
  } catch (e) {
    return json(500, { ok: false, status: 'error', message: 'Something went wrong. Please try again.' });
  }
};
