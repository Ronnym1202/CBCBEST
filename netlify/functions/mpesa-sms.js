// CBC Best — netlify/functions/mpesa-sms.js
// Receives the M-Pesa "You have received Ksh..." SMS that an SMS-forwarder app on Ronny's phone sends here,
// and saves a receipt (code + amount). Visitors then claim Premium with that code (claim-premium.js).
const admin = require('firebase-admin');
const crypto = require('crypto');

function init() {
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
}
const json = (c, o) => ({ statusCode: c, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
function same(a, b) { a = Buffer.from(String(a || '')); b = Buffer.from(String(b || '')); return a.length === b.length && crypto.timingSafeEqual(a, b); }

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false });
  try {
    init();
    let body = {};
    const ct = (event.headers['content-type'] || '').toLowerCase();
    if (ct.includes('application/json')) body = JSON.parse(event.body || '{}');
    else body = Object.fromEntries(new URLSearchParams(event.body || ''));
    const q = event.queryStringParameters || {};
    const key = q.key || event.headers['x-key'] || body.key;
    if (!process.env.MPESA_WEBHOOK_SECRET || !same(key, process.env.MPESA_WEBHOOK_SECRET)) return json(401, { ok: false, error: 'bad key' });

    const sms = String(body.message || body.text || body.body || body.content || body.sms || '');
    const m = sms.match(/\b([A-Z0-9]{10})\s+Confirmed/i);
    if (!m || !/received/i.test(sms)) return json(200, { ok: true, ignored: true });   // not a payment-received message
    const code = m[1].toUpperCase();
    const a = sms.match(/Ksh\.?\s?([\d,]+(?:\.\d{1,2})?)/i);
    const amount = a ? Math.round(parseFloat(a[1].replace(/,/g, ''))) : 0;
    if (!amount) return json(200, { ok: true, ignored: true });
    const f = sms.match(/from\s+(.+?)\s+(\+?[\d*]{9,14})/i);
    const from = f ? f[1].slice(0, 40) + ' ' + f[2].slice(0, 4) + '***' + f[2].slice(-2) : '';

    const ref = admin.firestore().collection('receipts').doc(code);
    if ((await ref.get()).exists) return json(200, { ok: true, duplicate: true });
    const tailM = f ? String(f[2]).match(/(\d{3})$/) : null;
    const phoneTail = tailM ? tailM[1] : '';
    await ref.set({ code, amount, from, phoneTail, used: false, createdAt: admin.firestore.FieldValue.serverTimestamp() });
    return json(200, { ok: true, code, amount });
  } catch (e) {
    return json(500, { ok: false, error: String(e.message || e) });
  }
};
