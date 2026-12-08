/* CBC BEST — papers-addon.js
   Adds the 2025/2026 practice papers and the "Answers & Workings" button.
   Free rule: logged-in members see 2 answer sheets per day. Premium/owner: unlimited. */
import { watchPremium } from './cbc-premium.js';
import { ALL_PAPERS as NEW_PAPERS } from './papers-bank.js';

var FREE_PER_DAY = 2;
var state = { ready: false, user: null, premium: false };

/* 1. add the papers to the page */
(function () {
  window.BUILTIN_PAPERS = window.BUILTIN_PAPERS || [];
  NEW_PAPERS.forEach(function (p) {
    if (!window.BUILTIN_PAPERS.some(function (x) { return x.id === p.id; })) window.BUILTIN_PAPERS.push(p);
  });
  var n = window.BUILTIN_PAPERS.length;
  ['papersBuiltinCount', 'statPapers'].forEach(function (id) {
    var el = document.getElementById(id); if (el) el.textContent = n;
  });
  if (typeof window.applyPapersFilters === 'function') window.applyPapersFilters();
})();

/* 2. who is signed in */
watchPremium(function (i) {
  state.ready = true; state.user = i.user; state.premium = !!i.premium;
});

/* 3. daily counter (per user, per day, per device) */
function today() { return new Date().toISOString().slice(0, 10); }
function key() { return 'cbcAns_' + (state.user ? state.user.uid : 'x') + '_' + today(); }
function used() { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch (e) { return []; } }
function remember(id) {
  try { var u = used(); if (u.indexOf(id) < 0) { u.push(id); localStorage.setItem(key(), JSON.stringify(u)); } } catch (e) {}
}

/* 4. pop-up window */
function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
function css() {
  if (document.getElementById('ans-css')) return;
  var s = document.createElement('style'); s.id = 'ans-css';
  s.textContent =
    '.ans-ov{position:fixed;inset:0;background:rgba(11,31,46,.75);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.ans-box{background:#fff;color:#1E2F3E;border-radius:18px;max-width:720px;width:100%;max-height:90vh;display:flex;flex-direction:column;font-family:"Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '.ans-h{padding:16px 20px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;gap:10px;align-items:flex-start}' +
    '.ans-h h3{font-size:1.05rem;line-height:1.3}.ans-h small{color:#5a7285;display:block;margin-top:3px}' +
    '.ans-x{background:none;border:none;font-size:1.4rem;cursor:pointer;color:#5a7285;min-width:44px;min-height:44px}' +
    '.ans-b{padding:18px 20px;overflow:auto;white-space:pre-wrap;font-size:.95rem;line-height:1.75}' +
    '.ans-m{padding:26px 22px;text-align:center}.ans-m .ic{font-size:2.4rem}.ans-m h3{margin:8px 0;font-size:1.2rem}.ans-m p{color:#5a7285;line-height:1.6;margin-bottom:16px}' +
    '.ans-f{padding:12px 20px;border-top:1px solid #eee;display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
    '.ans-btn{border:none;border-radius:40px;padding:12px 22px;font-weight:800;font-size:.95rem;cursor:pointer;background:#C9A03D;color:#0B1F2E;text-decoration:none;display:inline-block;min-height:44px}' +
    '.ans-btn.alt{background:#eef2f5;color:#0B1F2E}';
  document.head.appendChild(s);
}
function close() { var o = document.getElementById('ans-ov'); if (o) o.remove(); }
function open(html) {
  css(); close();
  var o = document.createElement('div'); o.id = 'ans-ov'; o.className = 'ans-ov';
  o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
  o.innerHTML = '<div class="ans-box">' + html + '</div>';
  o.addEventListener('click', function (e) { if (e.target === o) close(); });
  document.body.appendChild(o);
  var f = o.querySelector('a,button'); if (f) f.focus();
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
window.ansClose = close;

function msg(icon, title, text, buttons) {
  open('<div class="ans-m"><div class="ic">' + icon + '</div><h3>' + title + '</h3><p>' + text + '</p>' +
    '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' + buttons + '</div></div>');
}

/* 5. the button calls this */
window.showAnswers = function (id) {
  var p = (window.BUILTIN_PAPERS || []).find(function (x) { return x.id === id; });
  if (!p || typeof p.answers !== 'function') return;

  if (!state.ready) { msg('⏳', 'One moment…', 'Checking your account. Please tap the button again in a second.', '<button class="ans-btn" onclick="ansClose()">OK</button>'); return; }

  if (!state.user) {
    msg('🔐', 'Log in to see the answers',
      'Create a free account to unlock <b>' + FREE_PER_DAY + ' answer sheets with step-by-step working every day</b>.',
      '<a class="ans-btn" href="account.html">Log in / Sign up free</a><button class="ans-btn alt" onclick="ansClose()">Not now</button>');
    return;
  }

  var list = used(), already = list.indexOf(id) >= 0;
  if (!state.premium && !already && list.length >= FREE_PER_DAY) {
    msg('⭐', 'You have used your ' + FREE_PER_DAY + ' free answer sheets today',
      'Go Premium for unlimited answers with step-by-step working, quizzes, templates and no ads. Your free answers come back tomorrow.',
      '<a class="ans-btn" href="premium.html">See Premium plans</a><button class="ans-btn alt" onclick="ansClose()">Maybe later</button>');
    return;
  }

  if (!state.premium) remember(id);
  var left = state.premium ? 'Premium: unlimited answers' : (FREE_PER_DAY - used().length) + ' free answer sheet(s) left today';
  var text = p.answers();
  open('<div class="ans-h"><div><h3>🔑 ' + esc(p.title) + '</h3><small>' + esc(left) + '</small></div>' +
       '<button class="ans-x" aria-label="Close" onclick="ansClose()">✕</button></div>' +
       '<div class="ans-b" id="ans-text">' + esc(text) + '</div>' +
       '<div class="ans-f"><button class="ans-btn alt" onclick="ansPrint()">🖨 Print</button><button class="ans-btn" onclick="ansClose()">Close</button></div>');
};
window.ansPrint = function () {
  var t = document.getElementById('ans-text'); if (!t) return;
  var w = window.open('', '_blank'); if (!w) return;
  w.document.write('<pre style="font:14px/1.7 system-ui;white-space:pre-wrap">' + t.innerHTML + '</pre><p style="font:12px system-ui;color:#666">cbcbest.netlify.app</p>');
  w.document.close(); w.print();
};
