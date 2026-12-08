/* CBC BEST — member-dashboard.js
   On premium.html: Premium members (and the owner) do not see the sales page.
   They see a dashboard with quick access to their Premium features, until Premium ends. */
import { watchPremium } from './cbc-premium.js';

var st = document.createElement('style');
st.textContent =
  '#mdash{background:#0B1F2E;color:#FFE4C4;border-radius:22px;padding:24px;margin-bottom:18px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;border:2px solid #C9A03D}' +
  '#mdash h2{color:#fff;font-size:1.4rem;margin-bottom:4px}#mdash .sb{color:rgba(255,228,196,.8);font-size:.95rem;margin-bottom:16px;line-height:1.5}' +
  '#mdash .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}' +
  '#mdash a.t{background:rgba(255,255,255,.07);border:1px solid rgba(201,160,61,.35);border-radius:16px;padding:16px;color:#fff;text-decoration:none;display:block;min-height:96px}' +
  '#mdash a.t:hover,#mdash a.t:focus-visible{background:rgba(201,160,61,.18);border-color:#C9A03D}' +
  '#mdash a.t b{display:block;font-size:1rem;margin:4px 0 2px}#mdash a.t span{font-size:.82rem;color:rgba(255,228,196,.78);line-height:1.4}' +
  '#mdash .rn{margin-top:16px}#mdash .rb{background:none;border:1.5px solid #C9A03D;color:#FFE4C4;border-radius:40px;padding:11px 20px;font:700 .9rem inherit;font-family:inherit;cursor:pointer;min-height:46px}';
document.head.appendChild(st);

function fmt(ms) { return new Date(ms).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }); }

watchPremium(function (info) {
  var old = document.getElementById('mdash'); if (old) old.remove();
  var cards = [].slice.call(document.querySelectorAll('.pm-card'));
  if (!cards.length) return;
  if (!info.premium) { cards.forEach(function (c) { c.style.display = ''; }); return; }
  cards.forEach(function (c) { c.style.display = 'none'; });

  var days = info.until ? Math.max(0, Math.ceil((info.until - Date.now()) / 86400000)) : 0;
  var status = info.admin ? '👑 Owner account: everything is unlocked for you, always.'
    : '⭐ Premium is active until <b>' + (info.until ? fmt(info.until) : '—') + '</b>' + (info.until ? ' (' + days + (days === 1 ? ' day' : ' days') + ' left)' : '') + '.';
  var T = [
    ['🧠', 'Maths quizzes', 'Unlimited, with step-by-step solutions', 'quizzes.html'],
    ['🔑', 'Past papers library', 'All grades and subjects, answers unlocked', 'paper-library.html'],
    ['📄', 'KPSEA and KJSEA papers', 'All subjects, answers unlocked', 'past-papers-revision.html'],
    ['🧰', 'Teacher Toolkit', 'Unlimited schemes, lesson plans and exports', 'teacher-toolkit.html'],
    ['🗂️', 'Premium Library', 'Notes, papers, schemes and lesson plans by grade', 'premium-library.html'],
    ['🗜️', 'Free file tools', 'Compress, merge and convert files', 'tools.html'],
    ['🧭', 'Pathway report', 'PDF for parents', 'pathway-finder.html']
  ];
  var d = document.createElement('section'); d.id = 'mdash'; d.setAttribute('aria-label', 'Your Premium');
  d.innerHTML = '<h2>Welcome back 👋</h2><p class="sb">' + status + ' Choose what you want to do:</p><div class="tiles">' +
    T.map(function (t) { return '<a class="t" href="' + t[3] + '"><span aria-hidden="true" style="font-size:1.6rem">' + t[0] + '</span><b>' + t[1] + '</b><span>' + t[2] + '</span></a>'; }).join('') +
    '</div>' + (info.admin ? '' : '<div class="rn"><button class="rb" type="button" id="mdRenew" aria-expanded="false">Renew or extend my Premium</button></div>');
  cards[0].parentNode.insertBefore(d, cards[0]);
  var rb = document.getElementById('mdRenew');
  if (rb) rb.onclick = function () {
    var open = rb.getAttribute('aria-expanded') === 'true';
    rb.setAttribute('aria-expanded', open ? 'false' : 'true');
    rb.textContent = open ? 'Renew or extend my Premium' : 'Hide renewal options';
    cards.forEach(function (c, i) { if (i > 0) c.style.display = open ? 'none' : ''; });
  };
});
