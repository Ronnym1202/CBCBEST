/* ════════════════════════════════════════════════════════════
   CBC BEST — site-header.js
   Gives every page the same clear, grouped menu (no more 13 tiny links)
   and hides ad slots for Premium members.
   The logo and the mobile "Menu" button on each page are left untouched.
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__cbcNav) return;
  window.__cbcNav = true;

  /* phone-friendly layout on every page */
  if (!document.querySelector('meta[name="viewport"]')) { var vm = document.createElement('meta'); vm.name = 'viewport'; vm.content = 'width=device-width, initial-scale=1, viewport-fit=cover'; document.head.appendChild(vm); }
  if (!document.getElementById('cbc-mobile-css')) { var ml = document.createElement('link'); ml.rel = 'stylesheet'; ml.id = 'cbc-mobile-css'; ml.href = 'mobile.css'; document.head.appendChild(ml); }

  var nav = document.getElementById('navLinks') || document.querySelector('.site-header .nav-links');
  if (!nav) return;

  var GROUPS = [
    ['Learn', [
      ['Pathways', 'pathways.html'], ['Subjects &amp; Skills', 'subjects-skills.html'],
      ['Learning Outcomes', 'learning-outcomes.html'], ['Maths &amp; CS', 'mathematics-computer-science.html'],
      ['Pathway Finder', 'pathway-finder.html']]],
    ['Practise', [
      ['Quizzes', 'quizzes.html'], ['Past Papers Library', 'paper-library.html'], ['Past Papers (KNEC style)', 'past-papers-revision.html'], ['Resources', 'resources.html']]],
    ['Free Tools', [
      ['Compress / Merge / Split PDF', 'tools.html#compress'], ['PDF ⇄ Word, Images, Excel', 'tools.html#pdf2word'], ['Study tools', 'tools.html#level']]],
    ['Teachers', [
      ['Teacher Hub', 'teacher-requirements.html'], ['Assessment Tools', 'assessment-tools.html'],
      ['Teacher Toolkit', 'teacher-toolkit.html'], ['Premium Library', 'premium-library.html']]],
    ['Community', [
      ['Forums', 'forums.html'], ['FAQ', 'faq.html'], ['News', 'blog.html']]]
  ];

  var file = location.pathname.split('/').pop() || 'index.html';
  function cls(href) { return href === file ? ' class="active"' : ''; }

  var html = '<a href="index.html"' + cls('index.html') + '>Home</a>';
  GROUPS.forEach(function (g) {
    var on = g[1].some(function (l) { return l[1] === file; });
    html += '<div class="nv-dd"><button type="button" class="nv-btn' + (on ? ' active' : '') +
            '" aria-expanded="false" aria-haspopup="true">' + g[0] + ' <span aria-hidden="true">▾</span></button>' +
            '<div class="nv-menu">' +
            g[1].map(function (l) { return '<a href="' + l[1] + '"' + cls(l[1]) + '>' + l[0] + '</a>'; }).join('') +
            '</div></div>';
  });
  html += '<a href="premium.html" class="nv-premium"' + (file === 'premium.html' ? ' aria-current="page"' : '') + '>⭐ Premium</a>' +
          '<a href="account.html"' + cls('account.html') + '>My Account</a>' +
          '<a href="about-contact.html" class="nav-cta">Contact →</a>';
  nav.innerHTML = html;

  var css =
    '.site-header .nav-links>a,.site-header .nv-btn{font-size:.9rem;padding:8px 12px;border-radius:8px;white-space:nowrap}' +
    '.nv-btn{background:none;border:none;color:rgba(255,228,196,.9);font-weight:600;font-family:inherit;cursor:pointer}' +
    '.nv-btn:hover,.nv-btn.active,.nv-dd.open .nv-btn{color:#fff;background:rgba(201,160,61,.15)}' +
    '.nv-btn.active{color:#C9A03D}' +
    '.nv-dd{position:relative}' +
    '.nv-menu{display:none;position:absolute;top:100%;left:0;min-width:230px;background:#0B1F2E;border:1px solid rgba(201,160,61,.3);border-radius:14px;padding:8px;box-shadow:0 14px 40px rgba(0,0,0,.35);z-index:300}' +
    '.nv-dd.open .nv-menu{display:block}' +
    '@media(hover:hover) and (min-width:769px){.nv-dd:hover .nv-menu{display:block}}' +
    '.site-header .nv-menu a{display:block;font-size:.95rem;padding:11px 14px;border-radius:10px;white-space:normal}' +
    '.site-header .nav-links a.nv-premium{color:#C9A03D;font-weight:800}' +
    '.site-header .nav-links a.nv-premium:hover{background:rgba(201,160,61,.18);color:#e6b94a}' +
    '@media(max-width:768px){.nv-dd,.nv-btn{width:100%;text-align:left}' +
    '.nv-menu{position:static;box-shadow:none;border:none;background:transparent;padding:0 0 6px 14px;min-width:0}}';

  /* Premium members: hide ad slots (the AdSense code itself is untouched) */
  try {
    if (Number(localStorage.getItem('cbcPremiumUntil') || 0) > Date.now()) {
      css += 'ins.adsbygoogle,.google-auto-placed,iframe[id^="aswift"]{display:none!important}';
    }
  } catch (e) {}

  var st = document.createElement('style');
  st.id = 'cbc-nav-style'; st.textContent = css; document.head.appendChild(st);

  function closeAll(except) {
    nav.querySelectorAll('.nv-dd.open').forEach(function (d) {
      if (d !== except) { d.classList.remove('open'); d.querySelector('.nv-btn').setAttribute('aria-expanded', 'false'); }
    });
  }
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('.nv-btn');
    if (!b) return;
    var dd = b.parentNode, open = !dd.classList.contains('open');
    closeAll(dd);
    dd.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  /* Premium information strip (skipped on account, premium and admin pages) */
  if (!/admin|account|premium\.html|404/.test(file)) {
    var pb = document.createElement('script');
    pb.type = 'module'; pb.src = 'premium-banner.js';
    document.head.appendChild(pb);
  }

  /* Feedback panel, notifications bell, first-visit guide, SEO helper (not on admin pages) */
  if (!/admin|404|offline/.test(file)) {
    var sx = document.createElement('script');
    sx.type = 'module'; sx.src = 'site-extras.js';
    document.head.appendChild(sx);
  }
})();
