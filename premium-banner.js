/* CBC BEST — premium-banner.js
   A slim, dismissible strip that tells visitors what Premium gives them and invites them to log in.
   Hidden for Premium members and the owner. Loaded automatically by site-header.js. */
import { watchPremium } from './cbc-premium.js';

var KEY = 'cbcBannerHide';
try { if (Number(localStorage.getItem(KEY) || 0) > Date.now()) throw 0; } catch (e) { if (e === 0) { /* dismissed */ } }
function hidden() { try { return Number(localStorage.getItem(KEY) || 0) > Date.now(); } catch (e) { return false; } }

watchPremium(function (i) {
  var old = document.getElementById('cbc-pb'); if (old) old.remove();
  if (i.premium || hidden()) return;

  var loggedIn = !!i.user;
  var lead = loggedIn
    ? '⭐ <b>You are on the free plan.</b> Free daily limit: 2 quizzes, 2 answer sheets, 2 lesson plans or schemes, 3 exports.'
    : '🔐 <b>Log in free</b> to try Premium features every day: 2 quizzes, 2 answer sheets and 2 lesson plans or schemes.';
  var list = 'Premium gives you: <b>unlimited quizzes with step-by-step solutions</b> · <b>answers to past papers</b> · <b>unlimited scheme of work &amp; lesson plan generator</b> · <b>printable templates &amp; exam bundles</b> · <b>Pathway PDF report for parents</b> · <b>no ads</b>';

  var d = document.createElement('div');
  d.id = 'cbc-pb'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Premium information');
  d.innerHTML =
    '<style>#cbc-pb{background:#0B1F2E;color:#FFE4C4;font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-size:.88rem;line-height:1.5;border-bottom:3px solid #C9A03D;padding:10px 16px;position:relative}' +
    '#cbc-pb .in{max-width:1100px;margin:0 auto;display:flex;gap:12px 18px;align-items:center;flex-wrap:wrap;padding-right:36px}' +
    '#cbc-pb .tx{flex:1 1 420px}#cbc-pb .tx small{display:block;color:rgba(255,228,196,.75);margin-top:2px;font-size:.8rem}' +
    '#cbc-pb a.b{background:#C9A03D;color:#0B1F2E;font-weight:800;text-decoration:none;border-radius:40px;padding:10px 18px;min-height:44px;display:inline-flex;align-items:center}' +
    '#cbc-pb a.b.alt{background:transparent;color:#FFE4C4;border:1.5px solid #C9A03D}' +
    '#cbc-pb button{position:absolute;top:6px;right:8px;background:none;border:none;color:#FFE4C4;font-size:1.3rem;cursor:pointer;min-width:44px;min-height:44px}</style>' +
    '<div class="in"><div class="tx">' + lead + '<small>' + list + '</small></div>' +
    (loggedIn ? '' : '<a class="b" href="account.html">Log in / Sign up free</a>') +
    '<a class="b' + (loggedIn ? '' : ' alt') + '" href="premium.html">See Premium plans</a></div>' +
    '<button type="button" aria-label="Hide this message for today">✕</button>';
  d.querySelector('button').onclick = function () {
    try { localStorage.setItem(KEY, String(Date.now() + 86400000)); } catch (e) {}
    d.remove();
  };
  document.body.insertBefore(d, document.body.firstChild);
});
