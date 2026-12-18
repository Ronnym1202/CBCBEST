/* ════════════════════════════════════════════════════════════
   CBC BEST — site-extras.js
   1) 💬 Feedback / complaint panel      (user-centred design: involve users)
   2) 🔔 Notifications bell              (tells visitors what changed on the site)
   3) 👋 First-visit guide               (learnability)
   4) 🔍 SEO helper                      (structured data + fallbacks on every page)
   Loaded automatically by site-header.js. Not used on admin pages.
════════════════════════════════════════════════════════════ */
import { watchPremium, db, app } from './cbc-premium.js';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot, getDocs, where, setDoc, doc }
  from "https://www.gstatic.com/firebasejs/11.9.0/firebase-firestore.js";

/* Phone alerts: paste your Firebase Web Push key (VAPID) here. See the setup notes. */
var VAPID_KEY = 'BLSBz5korv43aYaohNswDJViQytgKBkV40Z00A9sQXGd3VPRFDPp0FgXswO-2lrbglDxpktAPN8IVKQxZLxyqaQ';
var OWNER_EMAIL = 'ronnymwenda89@gmail.com';
var ME = null, PREMIUM = false;
/* alert settings belong to the signed-in account, not to the phone */
function AK(n) { return n + '_' + (ME ? ME.uid : 'guest'); }
var file = location.pathname.split('/').pop() || 'index.html';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

/* ───────────── shared styles ───────────── */
var st = document.createElement('style');
st.textContent =
  '.cbx-fab{position:fixed;right:16px;bottom:16px;z-index:8000;background:#0B1F2E;color:#FFE4C4;border:2px solid #C9A03D;border-radius:40px;padding:12px 18px;min-height:48px;font:700 .9rem "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.3)}' +
  '.cbx-fab:hover,.cbx-fab:focus-visible{background:#C9A03D;color:#0B1F2E}' +
  '.cbx-ov{position:fixed;inset:0;background:rgba(11,31,46,.75);z-index:9500;display:flex;align-items:center;justify-content:center;padding:14px}' +
  '.cbx-box{background:#fff;color:#1E2F3E;border-radius:20px;width:100%;max-width:480px;max-height:92vh;overflow:auto;padding:22px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.4)}' +
  '.cbx-box h3{font-size:1.2rem;margin-bottom:4px}.cbx-box .sub{color:#5a7285;font-size:.88rem;margin-bottom:14px;line-height:1.5}' +
  '.cbx-types{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}' +
  '.cbx-types label{border:2px solid #e3e8ec;border-radius:12px;padding:10px;cursor:pointer;font-weight:700;font-size:.88rem;display:flex;gap:8px;align-items:center;min-height:48px}' +
  '.cbx-types input{accent-color:#C9A03D}.cbx-types label:has(input:checked){border-color:#C9A03D;background:#fff8ee}' +
  '.cbx-box label.l{display:block;font-weight:700;font-size:.85rem;margin:10px 0 5px}' +
  '.cbx-box textarea,.cbx-box input[type=email]{width:100%;border:2px solid #e3e8ec;border-radius:12px;padding:11px 13px;font:inherit;font-size:.95rem}' +
  '.cbx-box textarea:focus,.cbx-box input:focus{outline:none;border-color:#C9A03D}' +
  '.cbx-hint{font-size:.78rem;color:#5a7285;margin-top:4px}.cbx-err{color:#b3261e;font-size:.85rem;margin-top:8px;min-height:1.2em}' +
  '.cbx-row{display:flex;gap:10px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}' +
  '.cbx-btn{border:none;border-radius:40px;padding:12px 22px;font:800 .95rem inherit;font-family:inherit;cursor:pointer;background:#C9A03D;color:#0B1F2E;min-height:46px;text-decoration:none;display:inline-flex;align-items:center}' +
  '.cbx-btn.alt{background:#eef2f5}.cbx-btn:disabled{opacity:.6;cursor:wait}' +
  '.cbx-ok{text-align:center;padding:14px 0}.cbx-ok .ic{font-size:2.6rem}' +
  '.cbx-hp{position:absolute;left:-9999px;height:0;overflow:hidden}' +
  /* bell */
  '.cbx-bell{position:relative;background:none;border:none;color:#FFE4C4;font-size:1.35rem;cursor:pointer;min-width:46px;min-height:46px;border-radius:12px}' +
  '.cbx-bell:hover,.cbx-bell:focus-visible{background:rgba(201,160,61,.2)}' +
  '.cbx-dot{position:absolute;top:4px;right:2px;background:#c0392b;color:#fff;border-radius:40px;font:800 .66rem system-ui;min-width:19px;height:19px;display:none;align-items:center;justify-content:center;padding:0 5px;border:2px solid #0B1F2E}' +
  '.cbx-panel{position:fixed;top:68px;right:12px;width:min(390px,calc(100vw - 24px));max-height:78vh;display:none;flex-direction:column;background:#fff;color:#1E2F3E;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.4);z-index:9600;font-family:"Plus Jakarta Sans",system-ui,sans-serif;overflow:hidden}' +
  '.cbx-panel.open{display:flex}.cbx-ph{padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center}' +
  '.cbx-ph b{font-size:1rem}.cbx-pl{overflow:auto;flex:1}' +
  '.cbx-it{display:flex;gap:11px;padding:12px 16px;border-bottom:1px solid #f0f2f4;text-decoration:none;color:inherit}' +
  '.cbx-it:hover{background:#fff8ee}.cbx-it.new{background:#fffbf0}.cbx-it .ic{font-size:1.4rem;width:30px;text-align:center}' +
  '.cbx-it b{display:block;font-size:.9rem;line-height:1.35}.cbx-it span{display:block;font-size:.82rem;color:#5a7285;line-height:1.45;margin-top:2px}' +
  '.cbx-it small{color:#8a99a6;font-size:.72rem}.cbx-pf{padding:10px 16px;border-top:1px solid #eee;display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between}' +
  '.cbx-lnk{background:none;border:none;color:#7a5a00;font:700 .82rem inherit;font-family:inherit;cursor:pointer;text-decoration:underline;min-height:40px}' +
  '.cbx-sec{padding:8px 14px 4px;font-weight:800;font-size:.78rem;letter-spacing:.03em;text-transform:uppercase;color:#1a5c42;background:#f1f7f4;position:sticky;top:0}.cbx-sec small{font-weight:600;text-transform:none;letter-spacing:0;color:#667;margin-left:6px}.cbx-empty{padding:28px 16px;text-align:center;color:#5a7285;font-size:.9rem}' +
  '.cbx-toast{position:fixed;left:12px;right:12px;margin:0 auto;width:max-content;max-width:calc(100vw - 24px);bottom:calc(84px + env(safe-area-inset-bottom,0px));background:#0B1F2E;color:#FFE4C4;border:1px solid #C9A03D;border-radius:14px;padding:12px 16px;z-index:9700;font:600 .92rem/1.4 "Plus Jakarta Sans",system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 30px rgba(0,0,0,.4)}' +
  '.cbx-toast span{flex:1 1 180px;min-width:0;white-space:normal;overflow-wrap:anywhere}.cbx-toast button{flex:0 0 auto;background:#C9A03D;color:#0B1F2E;border:none;border-radius:30px;padding:8px 14px;font-weight:800;cursor:pointer;min-height:40px}' +
  '.cbx-tour{position:fixed;right:16px;bottom:78px;z-index:8100;background:#fff;color:#1E2F3E;border-radius:16px;padding:16px;width:min(320px,calc(100vw - 32px));box-shadow:0 14px 44px rgba(0,0,0,.35);font:.9rem/1.55 "Plus Jakarta Sans",system-ui,sans-serif;border-top:4px solid #C9A03D}' +
  '.cbx-tour b{display:block;font-size:1rem;margin-bottom:4px}';
document.head.appendChild(st);

/* ───────────── toast ───────────── */
function toast(msg, actionLabel, action) {
  var old = document.getElementById('cbx-toast'); if (old) old.remove();
  var t = document.createElement('div'); t.id = 'cbx-toast'; t.className = 'cbx-toast'; t.setAttribute('role', 'status');
  t.innerHTML = '<span>' + esc(msg) + '</span>';
  if (actionLabel) { var b = document.createElement('button'); b.textContent = actionLabel; b.onclick = function () { t.remove(); action && action(); }; t.appendChild(b); }
  document.body.appendChild(t); setTimeout(function () { if (t.parentNode) t.remove(); }, actionLabel ? 12000 : 4500);
}

/* ═════════════ 1. FEEDBACK PANEL ═════════════ */
(function feedback() {
  var fab = document.createElement('button');
  fab.className = 'cbx-fab'; fab.type = 'button';
  fab.setAttribute('aria-label', 'Send feedback or a complaint'); fab.innerHTML = '💬 Feedback';
  document.body.appendChild(fab);

  /* outbox: messages are saved on the phone first, then sent in the background, so the visitor never waits */
  var OUTK = 'cbcFbOutbox', flushing = false;
  function outGet() { try { return JSON.parse(lsGet(OUTK, '[]')); } catch (e) { return []; } }
  function outSet(a) { lsSet(OUTK, JSON.stringify(a.slice(-20))); }
  function outAdd(it) { var a = outGet(); a.push(it); outSet(a); }
  function outUpd(it) { var a = outGet().map(function (x) { return x.id === it.id ? it : x; }); outSet(a); }
  function outDone(it) { outSet(outGet().filter(function (x) { return x.id !== it.id; })); }
  function flushOut() {
    if (flushing) return; flushing = true;
    var list = outGet(), jobs = list.map(function (it) {
      it.tries = (it.tries || 0) + 1; var steps = [];
      if (!it.saved) steps.push(setDoc(doc(db, 'feedback', it.id), Object.assign({}, it.payload, { status: 'new', createdAt: serverTimestamp() }))
        .then(function () { it.saved = true; }, function (e) { if (e && e.code === 'permission-denied' && it.tries > 1) it.saved = true; }));
      if (!it.mailed) {
        var ac = ('AbortController' in window) ? new AbortController() : null; var to = setTimeout(function () { if (ac) ac.abort(); }, 10000);
        steps.push(fetch('https://formsubmit.co/ajax/' + OWNER_EMAIL, { method: 'POST', signal: ac ? ac.signal : undefined, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ _subject: 'CBC Best ' + it.payload.type + ': ' + it.payload.message.slice(0, 50), _captcha: 'false', _template: 'table', type: it.payload.type, message: it.payload.message, contact: it.payload.contact || '(none)', page: it.payload.page }) })
          .then(function (r) { if (r.ok) it.mailed = true; }, function () {}).then(function () { clearTimeout(to); }));
      }
      return Promise.all(steps).then(function () { if (it.saved && (it.mailed || it.tries >= 3)) outDone(it); else if (it.tries >= 6) outDone(it); else outUpd(it); });
    });
    Promise.all(jobs).then(function () { flushing = false; }, function () { flushing = false; });
  }
  window.addEventListener('online', flushOut);
  setTimeout(flushOut, 4000);

  var DRAFT = 'cbcFeedbackDraft';
  function close() { var o = document.getElementById('cbx-fb'); if (o) o.remove(); fab.focus(); }
  function open() {
    close();
    var d = {}; try { d = JSON.parse(sessionStorage.getItem(DRAFT) || '{}'); } catch (e) {}
    var o = document.createElement('div'); o.id = 'cbx-fb'; o.className = 'cbx-ov';
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'cbx-t');
    o.innerHTML =
      '<form class="cbx-box" novalidate><h3 id="cbx-t">💬 Tell us what you think</h3>' +
      '<p class="sub">Found a problem? Have an idea? Want to complain? We read every message and use it to improve CBC Best.</p>' +
      '<div class="cbx-types" role="radiogroup" aria-label="Type of message">' +
      [['suggestion', '💡 Suggestion'], ['complaint', '😞 Complaint'], ['bug', '🐞 Something is broken'], ['praise', '❤️ Compliment']].map(function (t, i) {
        return '<label><input type="radio" name="fbtype" value="' + t[0] + '"' + ((d.type || 'suggestion') === t[0] ? ' checked' : '') + '> ' + t[1] + '</label>';
      }).join('') + '</div>' +
      '<label class="l" for="cbx-m">Your message</label>' +
      '<textarea id="cbx-m" rows="5" maxlength="1500" placeholder="Write here. For a problem, tell us which page and what happened.">' + esc(d.msg || '') + '</textarea>' +
      '<div class="cbx-hint"><span id="cbx-c">0</span> / 1500 · at least 10 characters</div>' +
      '<label class="l" for="cbx-e">Email or phone (optional)</label>' +
      '<input id="cbx-e" type="email" maxlength="120" autocomplete="email" placeholder="Only if you want a reply" value="' + esc(d.email || '') + '">' +
      '<div class="cbx-hp" aria-hidden="true"><input id="cbx-h" tabindex="-1" autocomplete="off"></div>' +
      '<div class="cbx-hint">We save the page you are on so we can find the problem. Your message goes to the site owner only.</div>' +
      '<div class="cbx-err" id="cbx-x" role="alert"></div>' +
      '<div class="cbx-row"><button type="button" class="cbx-btn alt" id="cbx-cancel">Close</button><button type="submit" class="cbx-btn" id="cbx-send">Send message</button></div></form>';
    document.body.appendChild(o);
    var f = o.querySelector('form'), m = o.querySelector('#cbx-m');
    function counter() { o.querySelector('#cbx-c').textContent = m.value.length; try { sessionStorage.setItem(DRAFT, JSON.stringify({ msg: m.value, email: o.querySelector('#cbx-e').value, type: (f.fbtype.value || 'suggestion') })); } catch (e) {} }
    f.addEventListener('input', counter); counter(); m.focus();
    o.addEventListener('click', function (e) { if (e.target === o) close(); });
    o.querySelector('#cbx-cancel').onclick = close;
    o.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = o.querySelector('#cbx-x'), btn = o.querySelector('#cbx-send');
      var msg = m.value.trim(), em = o.querySelector('#cbx-e').value.trim();
      err.textContent = '';
      if (o.querySelector('#cbx-h').value) { close(); return; }
      if (msg.length < 10) { err.textContent = 'Please write at least 10 characters so we can understand you.'; m.focus(); return; }
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && !/^[0-9+ ]{9,15}$/.test(em)) { err.textContent = 'That email or phone number does not look right. Please check it or leave it empty.'; return; }
      var last = Number(lsGet('cbcFbLast', 0)); if (Date.now() - last < 30000) { err.textContent = 'Please wait a few seconds before sending another message.'; return; }
      btn.disabled = true; btn.textContent = 'Sending…';
      var payload = { type: f.fbtype.value || 'suggestion', message: msg, contact: em, page: (location.pathname || '/').slice(0, 100), uid: ME ? ME.uid : '' };
      var item = { id: 'fb' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), payload: payload, saved: false, mailed: false, tries: 0 };
      outAdd(item);
      lsSet('cbcFbLast', String(Date.now())); try { sessionStorage.removeItem(DRAFT); } catch (e) {}
      var offline = navigator.onLine === false;
      f.innerHTML = '<div class="cbx-ok"><div class="ic">✅</div><h3>Thank you!</h3><p class="sub">' + (offline ? 'You are offline, so your message is saved and will be sent automatically when you are back online.' : 'Your message is on its way. We read every one and use it to make CBC Best better.') + '</p><div class="cbx-row" style="justify-content:center"><button type="button" class="cbx-btn" id="cbx-done">Close</button></div></div>';
      f.querySelector('#cbx-done').onclick = close; f.querySelector('#cbx-done').focus();
      flushOut();
    });
  }
  fab.addEventListener('click', open);
  window.cbcFeedback = open;
})();

/* ═════════════ 2. NOTIFICATIONS ═════════════ */
(function notifications() {
  var nav = document.getElementById('navLinks') || document.querySelector('.site-header .nav-links');
  var bell = document.createElement('button');
  bell.className = 'cbx-bell'; bell.type = 'button'; bell.setAttribute('aria-label', 'Notifications'); bell.setAttribute('aria-haspopup', 'dialog'); bell.setAttribute('aria-expanded', 'false');
  bell.innerHTML = '<span aria-hidden="true">🔔</span><span class="cbx-dot" id="cbx-dot" aria-hidden="true"></span>';
  if (nav && nav.parentNode) nav.parentNode.insertBefore(bell, nav.nextSibling); else { bell.style.cssText += ';position:fixed;top:10px;right:60px;z-index:8000'; document.body.appendChild(bell); }

  var panel = document.createElement('div');
  panel.className = 'cbx-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Notifications');
  document.body.appendChild(panel);

  var SITE = [], PERSONAL = [], first = true, prevSeen = Number(lsGet('cbcNotifSeen', Date.now() - 7 * 86400000));
  var ICON = { update: '📢', paper: '📄', quiz: '🧠', premium: '⭐', forum: '💬', resource: '📚', system: '🔄', welcome: '👋' };

  /* personal notifications are kept per account, so a second account on the same phone never sees them */
  var curUid = '';
  function pkey() { return 'cbcPersonal_' + (curUid || 'guest'); }
  function loadPersonal() { try { PERSONAL = JSON.parse(lsGet(pkey(), '[]')); } catch (e) { PERSONAL = []; } PERSONAL.forEach(function (p) { p.mine = true; }); }
  loadPersonal();
  function savePersonal() { lsSet(pkey(), JSON.stringify(PERSONAL.slice(0, 20))); }
  function addPersonal(id, type, title, body, link) {
    if (PERSONAL.some(function (p) { return p.id === id; })) return;
    PERSONAL.unshift({ id: id, type: type, title: title, body: body, link: link || '', ts: Date.now(), mine: true }); savePersonal(); render();
  }
  window.cbcNotify = addPersonal;

  function ago(ts) {
    var s = Math.max(1, Math.round((Date.now() - ts) / 1000));
    if (s < 60) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago'; var d = Math.round(s / 86400); return d + (d === 1 ? ' day ago' : ' days ago');
  }
  function all() {
    return SITE.concat(PERSONAL).sort(function (a, b) { return b.ts - a.ts; }).slice(0, 25);
  }
  function unread() { return all().filter(function (n) { return n.ts > prevSeen; }).length; }
  function render() {
    var list = all(), u = unread(), dot = document.getElementById('cbx-dot');
    if (dot) { dot.style.display = u ? 'flex' : 'none'; dot.textContent = u > 9 ? '9+' : u; }
    bell.setAttribute('aria-label', u ? 'Notifications, ' + u + ' new' : 'Notifications');
    var canAlert = 'Notification' in window && Notification.permission !== 'denied' && !lsGet(AK('cbcAlerts'), '');
    panel.innerHTML =
      '<div class="cbx-ph"><b>🔔 What is new</b><button class="cbx-lnk" id="cbx-pc" type="button">Close ✕</button></div><div class="cbx-pl">' +
      (list.length ? (function () {
        function row(n) {
          var tag = n.link ? 'a href="' + esc(n.link) + '"' : 'div';
          return '<' + tag + ' class="cbx-it' + (n.ts > prevSeen ? ' new' : '') + '"><span class="ic" aria-hidden="true">' + (ICON[n.type] || '📢') + '</span><div><b>' + esc(n.title) + '</b>' +
            (n.body ? '<span>' + esc(n.body) + '</span>' : '') + '<small>' + ago(n.ts) + '</small></div></' + (n.link ? 'a' : 'div') + '>';
        }
        var mine = list.filter(function (n) { return n.mine; }), site = list.filter(function (n) { return !n.mine; }), h = '';
        if (mine.length) h += '<div class="cbx-sec">👤 For you <small>only you can see these</small></div>' + mine.map(row).join('');
        if (site.length) h += '<div class="cbx-sec">📢 Site news <small>for everyone</small></div>' + site.map(row).join('');
        return h;
      })() : '<div class="cbx-empty">🎉 You are all caught up.<br>New resources, papers and updates will appear here.</div>') +
      '</div><div class="cbx-pf">' + (canAlert ? '<button class="cbx-lnk" id="cbx-al" type="button">🔔 Get alerts even when the site is closed</button>' : '<span class="cbx-hint">' + (lsGet(AK('cbcPush'), '') ? '✅ Phone alerts are on.' : (('Notification' in window && Notification.permission === 'denied') ? 'Alerts are blocked in your browser settings.' : 'Alerts are on.')) + '</span>') +
      '<button class="cbx-lnk" id="cbx-mr" type="button">Mark all as read</button></div>';
    var c = panel.querySelector('#cbx-pc'); if (c) c.onclick = closeP;
    var mr = panel.querySelector('#cbx-mr'); if (mr) mr.onclick = function () { markRead(); prevSeen = Date.now(); render(); };
    var al = panel.querySelector('#cbx-al');
    if (al) al.onclick = enablePush;
  }
  function enablePush() {
    if (!('Notification' in window)) { toast('This browser cannot show alerts.'); return Promise.resolve(); }
    return Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { toast('Alerts were not allowed. You can allow them in your browser settings.'); return; }
      lsSet(AK('cbcAlerts'), '1');
      if (VAPID_KEY.indexOf('PASTE') === 0 || !('serviceWorker' in navigator) || !('PushManager' in window)) { toast('Alerts are on while CBC Best is open.'); render(); return; }
      return Promise.all([import('https://www.gstatic.com/firebasejs/11.9.0/firebase-messaging.js'), navigator.serviceWorker.ready]).then(function (a) {
        return a[0].getToken(a[0].getMessaging(app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: a[1] });
      }).then(function (token) {
        if (!token) throw new Error('no token');
        lsSet(AK('cbcPush'), '1');
        return setDoc(doc(db, 'pushTokens', token), { token: token, uid: ME ? ME.uid : '', ua: navigator.userAgent.slice(0, 120), createdAt: serverTimestamp() });
      }).then(function () { toast('✅ Alerts are on, even when CBC Best is closed.'); render(); })
        .catch(function () { toast('Alerts are on while CBC Best is open.'); render(); });
    });
  }
  window.cbcEnablePush = enablePush;
  function markRead() { lsSet('cbcNotifSeen', String(Date.now())); }
  function openP() { panel.classList.add('open'); bell.setAttribute('aria-expanded', 'true'); render(); setTimeout(function () { markRead(); }, 600); var f = panel.querySelector('a,button'); if (f) f.focus(); }
  function closeP() { panel.classList.remove('open'); bell.setAttribute('aria-expanded', 'false'); prevSeen = Number(lsGet('cbcNotifSeen', Date.now())); render(); bell.focus(); }
  bell.addEventListener('click', function () { panel.classList.contains('open') ? closeP() : openP(); });
  document.addEventListener('click', function (e) { if (panel.classList.contains('open') && !panel.contains(e.target) && !bell.contains(e.target)) { panel.classList.remove('open'); bell.setAttribute('aria-expanded', 'false'); prevSeen = Number(lsGet('cbcNotifSeen', Date.now())); render(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) closeP(); });

  /* live announcements from Firestore */
  try {
    onSnapshot(query(collection(db, 'notifications'), orderBy('createdAt', 'desc'), limit(20)), function (snap) {
      SITE = snap.docs.map(function (d) {
        var x = d.data(), t = x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : Date.now();
        return { id: d.id, type: x.type || 'update', title: x.title || '', body: x.body || '', link: x.link || '', ts: t, mine: false };
      });
      if (!first && lsGet(AK('cbcAlerts'), '') === '1' && 'Notification' in window && Notification.permission === 'granted') {
        snap.docChanges().forEach(function (c) { if (c.type === 'added') { var x = c.doc.data(); try { new Notification(x.title || 'CBC Best', { body: x.body || '', icon: 'images/icon-192.png' }); } catch (e) {} } });
      }
      if (!first) snap.docChanges().forEach(function (c) { if (c.type === 'added' && !panel.classList.contains('open')) toast('🔔 ' + (c.doc.data().title || 'New update')); });
      /* announcements show ONLY in the bell panel, never inside page content */
      first = false; render();
    }, function () { first = false; render(); });
  } catch (e) { render(); }

  /* personal notifications */
  if (!lsGet('cbcWelcomed', '')) { lsSet('cbcWelcomed', '1'); addPersonal('welcome', 'welcome', 'Welcome to CBC Best 👋', 'Practise quizzes, open past papers, and use the Teacher Toolkit. Tap here any time to see what is new.', ''); }
  if ('serviceWorker' in navigator) {
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!had) { had = true; return; }
      var busy = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || document.querySelector('[contenteditable="true"]:focus');
      try { if (sessionStorage.getItem('cbcReloaded') === String(Math.floor(Date.now() / 20000))) return; sessionStorage.setItem('cbcReloaded', String(Math.floor(Date.now() / 20000))); } catch (e) {}
      addPersonal('sw-' + Date.now(), 'system', 'CBC Best was updated', 'The newest version is now showing.', location.pathname);
      if (!busy) { toast('🔄 New version — updating now…'); setTimeout(function () { location.reload(); }, 900); }
      else toast('🔄 CBC Best was updated.', 'Refresh', function () { location.reload(); });
    });
    /* look for a new version whenever the app is opened, regained focus, or every 3 minutes */
    var chk = function () { navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); };
    document.addEventListener('visibilitychange', function () { if (!document.hidden) chk(); });
    window.addEventListener('focus', chk); window.addEventListener('online', chk);
    setInterval(chk, 180000); chk();
  }
  render();
  /* LIVE personal inbox: payments, approvals and account news arrive here the instant the server saves them */
  var liveUid = '', liveOff = null, liveFirst = true, livePrem = null;
  function watchMine(uid) {
    if (liveOff) { try { liveOff(); } catch (e) {} liveOff = null; }
    liveFirst = true; livePrem = null;
    if (!uid) return;
    try {
      liveOff = onSnapshot(doc(db, 'users', uid), function (snap) {
        if (uid !== curUid) return;
        var d = snap.exists() ? snap.data() : {}, list = Array.isArray(d.notifs) ? d.notifs : [], added = [];
        list.forEach(function (n) {
          if (!n || !n.id || PERSONAL.some(function (p) { return p.id === n.id; })) return;
          PERSONAL.push({ id: String(n.id), type: n.type || 'premium', title: n.title || '', body: n.body || '', link: n.link || '', ts: Number(n.ts) || Date.now(), mine: true }); added.push(n);
        });
        PERSONAL.sort(function (a, b) { return b.ts - a.ts; }); savePersonal();
        var on = !!d.premium && Number(d.premiumUntil || 0) > Date.now();
        if (livePrem === false && on) { var l = document.querySelector('.nv-premium'); if (l) l.textContent = '⭐ My Premium'; PREMIUM = true; }
        livePrem = on;
        render();
        if (!liveFirst) added.forEach(function (n) {
          if (n.type === 'premium' && /active/i.test(n.title || '')) toast('⭐ ' + n.title, 'Refresh', function () { location.reload(); });
          else toast('🔔 ' + (n.title || 'New notification'), n.link ? 'Open' : '', n.link ? function () { location.href = n.link; } : null);
        });
        liveFirst = false;
      }, function () {});
    } catch (e) {}
  }
  window.cbcPersonalHook = function (info) {
    var uid = info.user ? info.user.uid : '';
    if (uid !== curUid) { curUid = uid; loadPersonal(); render(); }
    if (uid !== liveUid) { liveUid = uid; watchMine(uid); }   /* switched account or logged out: show only that account's own notifications */
    if (!info.user) return;
    var k = 'cbcPrem_' + info.user.uid, was = lsGet(k, ''), now = info.premium ? '1' : '0';
    if (was === '0' && now === '1' && !info.admin) addPersonal('prem-on-' + (info.until || 0), 'premium', 'Your Premium is now active ⭐', 'Thank you! Everything is unlocked' + (info.until ? ' until ' + new Date(info.until).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '.', 'premium.html');
    lsSet(k, now);
    /* countdown alerts: 15, 10, 7, 5, 3, 2, 1 days left, and the day it ends */
    if (info.premium && !info.admin && info.until) {
      var left = info.until - Date.now(), days = Math.ceil(left / 86400000);
      var steps = [1, 2, 3, 5, 7, 10, 15], th = null;
      for (var i = 0; i < steps.length; i++) { if (days <= steps[i]) { th = steps[i]; break; } }
      var nav2 = document.querySelector('.nv-premium');
      if (nav2 && days <= 15) nav2.textContent = '⭐ ' + (days <= 1 ? 'Ends today' : days + ' days left');
      if (th !== null && days >= 0) {
        var title = days <= 1 ? 'Your Premium ends today ⏰' : 'Your Premium has ' + days + ' days left ⏳';
        var id = 'prem-t-' + th + '-' + info.until, fresh = !PERSONAL.some(function (p) { return p.id === id; });
        addPersonal(id, 'premium', title, 'Pay again before it ends so you do not lose unlimited quizzes, answers and the plan generator.', 'premium.html');
        if (fresh) toast('⏳ ' + title, 'Renew now', function () { location.href = 'premium.html'; });
      }
    }
    /* Premium ended: cut off, tell the person clearly */
    if (!info.admin && !info.premium && (was === '1' || info.expired)) {
      var eid = 'prem-ended-' + (info.until || (info.data && info.data.premiumUntil) || 0);
      addPersonal(eid, 'premium', 'Your Premium has ended', 'Pay again to get unlimited access back.', 'premium.html');
      if (!lsGet('cbcEndedShown_' + eid, '')) {
        lsSet('cbcEndedShown_' + eid, '1');
        var o = document.createElement('div'); o.className = 'cbx-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
        o.innerHTML = '<div class="cbx-box" style="text-align:center"><div style="font-size:2.6rem">⌛</div><h3>Your Premium has ended</h3><p class="sub">The period you paid for is finished, so unlimited access is switched off. Pay again to continue. Your free daily limits still work.</p><div class="cbx-row" style="justify-content:center"><a class="cbx-btn" href="premium.html">Renew Premium ⭐</a><button class="cbx-btn alt" type="button">Not now</button></div></div>';
        o.querySelector('button').onclick = function () { o.remove(); };
        document.body.appendChild(o);
      }
    }
  };
})();

/* ═════════════ 3. FIRST-VISIT GUIDE ═════════════ */
setTimeout(function () {
  if (lsGet('cbcTourSeen', '')) return;
  var t = document.createElement('div'); t.className = 'cbx-tour'; t.setAttribute('role', 'region'); t.setAttribute('aria-label', 'Quick guide');
  t.innerHTML = '<b>👋 Quick guide</b>🔔 <b style="display:inline">Bell</b>: what is new on the site.<br>💬 <b style="display:inline">Feedback</b>: tell us what to improve.<br>♿ <b style="display:inline">Accessibility</b> (bottom left): text size, contrast, voice reader and <b style="display:inline">any language</b>.' +
    '<div class="cbx-row"><button class="cbx-btn" type="button">Got it</button></div>';
  t.querySelector('button').onclick = function () { lsSet('cbcTourSeen', '1'); t.remove(); };
  document.body.appendChild(t);
}, 2500);

/* ═════════════ 4. Premium state, menu label ═════════════ */
watchPremium(function (info) {
  ME = info.user; PREMIUM = !!info.premium;
  if (window.cbcPersonalHook) window.cbcPersonalHook(info);
  var a = document.querySelector('.nv-premium');
  if (a && info.premium) a.textContent = info.admin ? '👑 Owner' : '⭐ My Premium';
  if (info.admin && !window.__inboxDone) {
    window.__inboxDone = true;
    var nav = document.getElementById('navLinks') || document.querySelector('.site-header .nav-links');
    getDocs(query(collection(db, 'feedback'), where('status', '==', 'new'), limit(50))).then(function (snap) {
      var n = snap.size;
      if (nav) { var l = document.createElement('a'); l.href = 'premium-admin.html#fb'; l.innerHTML = '📥 Inbox' + (n ? ' <b style="background:#c0392b;color:#fff;border-radius:20px;padding:1px 8px;font-size:.72rem">' + n + '</b>' : ''); nav.insertBefore(l, nav.firstChild.nextSibling); }
      if (n) toast('📥 You have ' + n + ' new feedback message' + (n === 1 ? '' : 's'), 'Open inbox', function () { location.href = 'premium-admin.html#fb'; });
    }).catch(function () {});
  }
});

/* soft invitation to turn on alerts (only on a later visit, only once) */
setTimeout(function () {
  try {
    if (!('Notification' in window) || Notification.permission !== 'default' || lsGet('cbcPushAsked', '') || !lsGet('cbcTourSeen', '')) return;
    lsSet('cbcPushAsked', '1');
    toast('🔔 Want a message when new papers or notes are added?', 'Turn on alerts', function () { window.cbcEnablePush && window.cbcEnablePush(); });
  } catch (e) {}
}, 9000);

/* ═════════════ 5. SEO helper (structured data + fallbacks) ═════════════ */
(function seo() {
  var base = 'https://cbcbest.netlify.app/';
  function add(obj) { var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(obj); document.head.appendChild(s); }
  function meta(attr, name, content) { if (!document.head.querySelector('meta[' + attr + '="' + name + '"]')) { var m = document.createElement('meta'); m.setAttribute(attr, name); m.content = content; document.head.appendChild(m); } }
  var url = base + (file === 'index.html' ? '' : file), title = document.title.replace(/\s*[|—-]\s*CBC Best.*$/i, '') || 'CBC Best';
  var h = document.head.querySelector('meta[name="description"]');
  var desc = h ? h.content : 'CBC Best: quizzes with solutions, past papers with answers, teacher toolkit and pathway guidance for Kenya\'s Competency Based Curriculum.';
  if (!h) meta('name', 'description', desc);
  if (!document.head.querySelector('link[rel="canonical"]')) { var l = document.createElement('link'); l.rel = 'canonical'; l.href = url; document.head.appendChild(l); }
  meta('property', 'og:title', document.title); meta('property', 'og:description', desc); meta('property', 'og:url', url);
  meta('property', 'og:type', 'website'); meta('property', 'og:site_name', 'CBC Best'); meta('property', 'og:locale', 'en_KE');
  meta('property', 'og:image', base + 'images/screenshot-home.png'); meta('name', 'twitter:card', 'summary_large_image');
  if (document.head.querySelector('script[data-cbc-ld]')) return;
  var common = document.createElement('script'); common.setAttribute('data-cbc-ld', '1'); common.type = 'application/ld+json';
  common.textContent = JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'CBC Best', url: base, logo: base + 'images/icon-192.png', founder: { '@type': 'Person', name: 'Ronny Mwenda' }, areaServed: 'KE', email: 'ronnymwenda89@gmail.com' },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'CBC Best', url: base, inLanguage: 'en-KE' }
  ]);
  document.head.appendChild(common);
  if (file !== 'index.html') {
    add({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base }, { '@type': 'ListItem', position: 2, name: title, item: url }] });
  }
})();

/* ═════════════ 6. Instant Premium activation box (premium page only) ═════════════ */
if (file === 'premium.html') { import('./auto-claim.js').catch(function () {}); }
if (file === 'account.html') { import('./account-upgrade.js').catch(function () {}); }
