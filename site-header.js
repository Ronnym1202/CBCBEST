/* install-app: catch the browser's install event early, then load the card */
(function(){try{window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__cbcIP=e});var x=document.createElement('script');x.src='install-app.js';x.defer=true;document.head.appendChild(x)}catch(e){}})();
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

  /* ONE header for every page: rebuild it from the same markup and the same base styles,
     so no page can have a different logo, a missing Menu button or a menu that does not open. */
  (function normalizeHeader() {
    var hdr = document.querySelector('header.site-header') || document.querySelector('body > header');
    if (!hdr) return;            /* owner/admin tools have no public header: leave them alone */
    hdr.className = 'site-header';
    hdr.innerHTML = '<div class="header-inner"><a href="index.html" class="logo"><div class="logo-icon">CB</div><div class="logo-text"><strong>CBC Best</strong><span>Ronny Mwenda · Kenya\u2019s CBC Hub</span></div></a><button class="menu-toggle" id="mobileMenuBtn" type="button" aria-label="Toggle navigation">☰ Menu</button><nav class="nav-links" id="navLinks" aria-label="Main"></nav></div>';
    if (!document.getElementById('cbc-hdr-base')) {
      var st = document.createElement('style'); st.id = 'cbc-hdr-base';
      st.textContent =
        '.site-header{background:#0B1F2E;position:sticky;top:0;z-index:300;border-bottom:1px solid rgba(201,160,61,.15);font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif}' +
        '.site-header .header-inner{display:flex;align-items:center;justify-content:space-between;max-width:1240px;margin:0 auto;gap:1rem}' +
        '.site-header .logo{display:flex;align-items:center;gap:12px;flex-shrink:0;text-decoration:none}' +
        '.site-header .logo-icon{background:#C9A03D;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:800;color:#0B1F2E;font-family:"Space Mono",ui-monospace,monospace;flex-shrink:0}' +
        '.site-header .logo-text{line-height:1.2}' +
        '.site-header .logo-text strong{display:block;font-weight:800;color:#fff;letter-spacing:-.3px}' +
        '.site-header .logo-text span{color:rgba(255,228,196,.7);letter-spacing:.4px;font-weight:500}' +
        '.site-header .nav-links{display:flex;align-items:center;gap:.15rem;flex-wrap:nowrap}' +
        '.site-header .nav-links a{color:rgba(255,228,196,.9);font-weight:600;text-decoration:none;transition:all .18s}' +
        '.site-header .nav-links a:hover,.site-header .nav-links a.active{color:#fff;background:rgba(201,160,61,.15)}' +
        '.site-header .nav-links a.active{color:#C9A03D}' +
        '.site-header .nav-links a.nav-cta{background:#C9A03D;color:#0B1F2E!important;padding:8px 18px;border-radius:40px;font-weight:800}' +
        '.site-header .nav-links a.nav-cta:hover{background:#E6B94A}' +
        '.site-header .menu-toggle{display:none;background:none;border:1px solid rgba(201,160,61,.4);color:#FFE4C4;border-radius:8px;font-weight:700;font-family:inherit;cursor:pointer;flex-shrink:0}' +
        '.site-header .menu-toggle:hover{border-color:#C9A03D;color:#C9A03D}';
      document.head.appendChild(st);
    }
  })();

  var nav = document.getElementById('navLinks') || document.querySelector('.site-header .nav-links');
  if (!nav) return;

  var GROUPS = [
    ['Learn', [
      ['Pathways', 'pathways.html'], ['Subjects &amp; Skills', 'subjects-skills.html'],
      ['Learning Outcomes', 'learning-outcomes.html'], ['Maths &amp; CS', 'mathematics-computer-science.html'],
      ['Pathway Finder', 'pathway-finder.html'], ['Guides &amp; Articles', 'articles.html']]],
    ['Practise', [
      ['Quizzes', 'quizzes.html'], ['Past Papers Library', 'paper-library.html'], ['Past Papers (KNEC style)', 'past-papers-revision.html'], ['Resources', 'resources.html']]],
    ['Free Tools', [
      ['Compress / Merge / Split PDF', 'tools.html#compress'], ['PDF ⇄ Word, Images, Excel', 'tools.html#pdf2word'], ['Study tools', 'tools.html#level']]],
    ['Teachers', [
      ['Teacher Hub', 'teacher-requirements.html'], ['Assessment Tools', 'assessment-tools.html'],
      ['Teacher Toolkit', 'teacher-toolkit.html'], ['Premium Library', 'premium-library.html']]],
    ['Community', [
      ['Help Centre', 'help.html'], ['Forums', 'forums.html'], ['FAQ', 'faq.html'], ['News', 'blog.html']]]
  ];

  var file = location.pathname.split('/').pop() || 'index.html';
  function cls(href) { return href === file ? ' class="active"' : ''; }

  var html = '<button type="button" class="nv-x" aria-label="Close menu">✕ Close menu</button><a href="index.html"' + cls('index.html') + '>Home</a>';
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


  var css2 =
    /* slim, sticky header like a modern university site */
    '.site-header{position:sticky;top:0;z-index:300;box-shadow:0 2px 14px rgba(0,0,0,.18)}' +
    '.site-header .header-inner{padding:.3rem 22px!important;min-height:58px;gap:1rem!important}' +
    '.site-header .logo-icon{width:38px!important;height:38px!important;font-size:.95rem!important;border-radius:10px!important}' +
    '.site-header .logo-text strong{font-size:1.02rem!important;line-height:1.1}' +
    '.site-header .logo-text span{font-size:.64rem!important;line-height:1.2}' +
    '.nv-x{display:none}' +
    /* announcement strip above the header */
    '.nv-top{background:#07131d;color:#FFE4C4;font:600 .8rem "Plus Jakarta Sans",system-ui,sans-serif;display:flex;align-items:center;gap:12px;padding:0 22px;min-height:34px;overflow:hidden}' +
    '.nv-top .tag{background:#C9A03D;color:#0B1F2E;font-weight:800;font-size:.68rem;letter-spacing:.8px;padding:3px 10px;border-radius:30px;flex:none}' +
    '.nv-top .msg{flex:1;min-width:0;position:relative;height:34px}' +
    '.nv-top .msg a{position:absolute;inset:0;display:flex;align-items:center;color:#FFE4C4;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transform:translateY(100%);transition:opacity .45s,transform .45s}' +
    '.nv-top .msg a.on{opacity:1;transform:none}.nv-top .msg a.out{opacity:0;transform:translateY(-100%)}' +
    '.nv-top .lk{display:flex;gap:14px;flex:none}.nv-top .lk a{color:#C9A03D;text-decoration:none;font-weight:700}.nv-top .lk a:hover{text-decoration:underline}' +
    '.nv-top .xx{background:none;border:none;color:#FFE4C4;cursor:pointer;font-size:1rem;min-width:32px;min-height:32px;flex:none}' +
    '@media(max-width:700px){.nv-top .lk{display:none}.nv-top{padding:0 10px;font-size:.76rem}}' +
    '@media(prefers-reduced-motion:reduce){.nv-top .msg a{transition:none}}' +
    /* phone and tablet: slide-in menu, never fills the whole screen */
    '@media(max-width:1359px){' +
      '.site-header .header-inner{padding:.25rem 14px!important;min-height:54px}' +
      '.site-header .menu-toggle{display:block!important;margin-left:auto;padding:8px 12px!important;font-size:.85rem!important;min-height:42px}' +
      '.site-header .nav-links{display:flex!important;flex-direction:column!important;align-items:stretch!important;position:fixed!important;top:0!important;right:0!important;left:auto!important;bottom:0!important;width:min(88vw,340px)!important;transform:translateX(108%);transition:transform .28s ease;background:#0B1F2E!important;padding:12px 14px 28px!important;overflow-y:auto;gap:2px!important;z-index:420;box-shadow:-12px 0 40px rgba(0,0,0,.45)!important;border:none!important;visibility:hidden}' +
      '.site-header .nav-links.show{transform:none;visibility:visible}' +
      '.site-header .nav-links>a,.site-header .nv-btn{width:100%;padding:13px 12px!important;font-size:1rem!important;min-height:46px;text-align:left}' +
      '.nv-x{display:block;width:100%;background:rgba(255,255,255,.08);border:none;color:#FFE4C4;font:700 .95rem inherit;font-family:inherit;border-radius:10px;padding:12px;margin-bottom:8px;cursor:pointer;min-height:46px;text-align:left}' +
      '.nv-back{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:299;opacity:0;pointer-events:none;transition:opacity .25s}' +
      'body.nv-open .nv-back{opacity:1;pointer-events:auto}body.nv-open{overflow:hidden}' +
    '}';
  css += css2;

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


  /* drawer backdrop + close */
  var back = document.createElement('div'); back.className = 'nv-back'; document.body.appendChild(back);
  var tgl = document.getElementById('mobileMenuBtn');
  function drawerClose() { nav.classList.remove('show'); document.body.classList.remove('nv-open'); if (tgl) tgl.textContent = '☰ Menu'; }
  new MutationObserver(function () { document.body.classList.toggle('nv-open', nav.classList.contains('show') && window.innerWidth <= 1359); }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  back.addEventListener('click', drawerClose);
  nav.addEventListener('click', function (e) { if (e.target.closest('.nv-x')) drawerClose(); else if (e.target.closest('a') && window.innerWidth <= 1359) drawerClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') drawerClose(); });

  /* one reliable menu button for every page (page scripts that also toggle it are stopped, so it never double-toggles) */
  if (tgl && !tgl.getAttribute('data-nvbound')) {
    tgl.setAttribute('data-nvbound', '1');
    tgl.addEventListener('click', function (e) {
      e.stopImmediatePropagation();
      var open = nav.classList.toggle('show');
      tgl.textContent = open ? '✕ Close' : '☰ Menu';
      tgl.setAttribute('aria-expanded', open ? 'true' : 'false');
    }, true);
  }

  /* BACK button on every page except the home page */
  (function backButton() {
    var hdr = nav.closest('.site-header') || document.querySelector('header'); if (!hdr || !hdr.parentNode) return;
    if (/^(index(\.html)?)?$/.test(file) || document.querySelector('.nv-backbar')) return;
    var parent = /^(how-|what-is|grade-10|pathway-performance|practical-|online-safety|careers-by|computer-science|mental-maths)/.test(file) ? ['articles.html', 'Guides'] : ['index.html', 'Home'];
    var bar = document.createElement('div'); bar.className = 'nv-backbar';
    bar.innerHTML = '<div class="nv-bbin"><button type="button" class="nv-bb" aria-label="Go back to the previous page"><span aria-hidden="true">←</span> Back</button><a class="nv-bp" href="' + parent[0] + '">' + parent[1] + '</a></div>';
    hdr.parentNode.insertBefore(bar, hdr.nextSibling);
    bar.querySelector('.nv-bb').addEventListener('click', function () {
      var same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
      if (same && history.length > 1) history.back(); else location.href = parent[0];
    });
  })();

  /* LATEST strip: rotating announcements (live ones come from the notifications bell) */
  (function ticker() {
    var hdr = nav.closest('.site-header'); if (!hdr || /admin|404|offline/.test(file)) return;
    try { if (sessionStorage.getItem('cbcTopX')) return; } catch (e) {}
    var bar = document.createElement('div'); bar.className = 'nv-top'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Latest announcements');
    bar.innerHTML = '<span class="tag">LATEST</span><div class="msg"></div><div class="lk"><a href="tools.html">Free tools</a><a href="paper-library.html">Past papers</a><a href="premium.html">Premium</a></div><button type="button" class="xx" aria-label="Hide announcements">✕</button>';
    hdr.parentNode.insertBefore(bar, hdr);
    var box = bar.querySelector('.msg'), items = [
      ['📄 New: Past Papers Library with 280+ practice papers, Grade 4 to 12', 'paper-library.html'],
      ['🗜️ New: free tools to compress, merge and convert PDF, Word and images', 'tools.html'],
      ['⭐ Premium from Ksh 99: unlimited quizzes, answers and lesson plans', 'premium.html']], idx = 0, timer = null;
    function draw() {
      box.innerHTML = items.map(function (it, i) { return '<a href="' + it[1] + '" class="' + (i === idx ? 'on' : '') + '">' + it[0] + '</a>'; }).join('');
    }
    function next() {
      var a = box.querySelectorAll('a'); if (a.length < 2) return;
      a[idx].className = 'out'; idx = (idx + 1) % a.length; a[idx].className = 'on';
      setTimeout(function () { box.querySelectorAll('a.out').forEach(function (x) { x.className = ''; }); }, 500);
    }
    function start() { clearInterval(timer); if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(next, 4500); }
    window.cbcTicker = function (list) {
      var live = (list || []).slice(0, 4).map(function (n) { return ['🔔 ' + n.title + (n.body ? ': ' + n.body : ''), n.link || 'index.html']; });
      items = live.concat(items); idx = 0; draw(); start();
    };
    bar.addEventListener('mouseenter', function () { clearInterval(timer); }); bar.addEventListener('mouseleave', start);
    bar.querySelector('.xx').onclick = function () { bar.remove(); try { sessionStorage.setItem('cbcTopX', '1'); } catch (e) {} };
    draw(); start();
  })();

  /* Search overlay + mobile bottom dock (not on admin pages) */
  (function dock() {
    if (/admin|404|offline/.test(file)) return;
    var PAGES = [
      ['Home', 'index.html', 'home cbc best'], ['Past Papers Library', 'paper-library.html', 'past papers exams kcpe kpsea knec grade 4 5 6 7 8 9 answers marking scheme'],
      ['Free PDF Tools', 'tools.html', 'compress pdf merge split word convert image qr zip tools'], ['Compress PDF to 100 KB', 'tools.html#compress', 'compress reduce size kb pdf'],
      ['Teacher Toolkit', 'teacher-toolkit.html', 'scheme of work lesson plan outcome kicd teacher generator'], ['Quizzes', 'quizzes.html', 'quiz practice test questions'],
      ['Pathway Finder', 'pathway-finder.html', 'pathway stem social sciences arts sports senior school career'], ['Pathways', 'pathways.html', 'pathways senior school'],
      ['Subjects & Skills', 'subjects-skills.html', 'subjects skills'], ['Learning Outcomes', 'learning-outcomes.html', 'learning outcomes strands'],
      ['Assessment Tools', 'assessment-tools.html', 'assessment rubric checklist tools'], ['Teacher Hub', 'teacher-requirements.html', 'teacher requirements tsc'],
      ['Maths & Computer Science', 'mathematics-computer-science.html', 'mathematics computer science coding'], ['Resources', 'resources.html', 'notes resources downloads'],
      ['Premium Library', 'premium-library.html', 'premium notes schemes lesson plans templates'], ['Premium Plans', 'premium.html', 'premium pay mpesa price subscribe'],
      ['My Account', 'account.html', 'login sign up account'], ['Forums', 'forums.html', 'community forum discuss'], ['FAQ', 'faq.html', 'help questions faq'],
      ['Guides & Articles', 'articles.html', 'articles guides grade 10 placement pathway study parents blog'],['How to Manage Exam Stress: A Practical Guide for Learners and Parents', 'how-to-manage-exam-stress-as-a-learner.html', 'wellbeing how to manage exam stress: a practical guide for learners and parents'],['How to Make a Study Timetable That Works (With Free Templates)', 'how-to-make-a-study-timetable-that-works.html', 'study skills how to make a study timetable that works (with free templates)'],['8 Mental Maths Tricks Every Learner Should Know (With Worked Examples)', 'mental-maths-tricks-for-grades-4-to-8.html', 'mathematics 8 mental maths tricks every learner should know (with worked examples)'],['Computer Science for Junior School: What to Learn and Where to Start', 'computer-science-for-junior-school-where-to-start.html', 'computer science computer science for junior school: what to learn and where to start'],['Careers by Senior School Pathway: STEM, Social Sciences, and Arts & Sports', 'careers-by-senior-school-pathway.html', 'pathways careers by senior school pathway: stem, social sciences, and arts & sports'],['How to Build a Reading Habit in Children (Even With Few Books)', 'how-to-build-a-reading-habit-in-children.html', 'for parents how to build a reading habit in children (even with few books)'],['Help Centre', 'help.html', 'help support how to guide start new ask question stuck problem password premium'],['How to Use Past Papers to Revise: A 5-Step Method That Works', 'how-to-use-past-papers-to-revise.html', 'study skills how to use past papers to revise: a 5-step method that works'],['10 Practical Mathematics Activities for CBC Classrooms (Using Everyday Materials)', 'practical-mathematics-activities-for-cbc-classrooms.html', 'for teachers 10 practical mathematics activities for cbc classrooms (using everyday materials)'],['Online Safety for CBC Learners: A Practical Guide for Parents and Teachers', 'online-safety-for-cbc-learners-parents-and-teachers.html', 'digital literacy online safety for cbc learners: a practical guide for parents and teachers'],['How to Write a CBC Project Report and Build a Portfolio', 'how-to-write-a-cbc-project-report-and-portfolio.html', 'projects how to write a cbc project report and build a portfolio'], ['Blog', 'blog.html', 'blog articles news'], ['Contact', 'about-contact.html', 'contact about support']];
    var css = '.nv-sbtn{background:transparent;border:1px solid rgba(201,160,61,.6);color:#FFE4C4;width:40px;height:40px;border-radius:50%;font-size:17px;cursor:pointer;flex:none;margin-left:8px;display:inline-flex;align-items:center;justify-content:center}.nv-sbtn:hover,.nv-sbtn:focus-visible{background:#C9A03D;color:#0B1F2E}' +
      '.nv-sov{position:fixed;inset:0;z-index:9800;background:rgba(7,19,29,.82);display:none;align-items:flex-start;justify-content:center;padding:max(14px,env(safe-area-inset-top)) 14px 14px}.nv-sov.on{display:flex}' +
      '.nv-sbox{width:min(620px,100%);background:#fff;border-radius:16px;margin-top:6vh;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4);font-family:"Plus Jakarta Sans",system-ui,sans-serif}' +
      '.nv-sbox input{width:100%;border:0;border-bottom:2px solid #C9A03D;padding:16px 18px;font-size:17px;outline:none;box-sizing:border-box;color:#0B1F2E}' +
      '.nv-sres{max-height:60vh;overflow:auto}.nv-sres a{display:block;padding:13px 18px;color:#0B1F2E;text-decoration:none;font-weight:700;border-bottom:1px solid #eee}.nv-sres a:hover,.nv-sres a:focus,.nv-sres a.sel{background:#fbf3df}.nv-sres small{display:block;color:#667;font-weight:500}' +
      '.nv-dock{display:none}' +
      '@media(max-width:1359px){html,body{overflow-x:clip}.header-inner{gap:4px!important;flex-wrap:nowrap!important}.logo{min-width:0;flex:1 1 auto}.logo-text{min-width:0}}' +
      '.nv-backbar{background:#0B1F2E;border-bottom:1px solid rgba(201,160,61,.22)}.nv-bbin{max-width:1200px;margin:0 auto;padding:6px 14px;display:flex;align-items:center;gap:10px}.nv-bb{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:40px;border:1.5px solid rgba(201,160,61,.55);background:rgba(201,160,61,.12);color:#FFE4C4;font:700 .9rem inherit;font-family:inherit;cursor:pointer}.nv-bb:hover,.nv-bb:focus-visible{background:rgba(201,160,61,.28);outline:none}.nv-bp{color:rgba(255,228,196,.7);font-size:.82rem;text-decoration:none;min-height:40px;display:inline-flex;align-items:center}.nv-bp:hover{color:#C9A03D}' +
      '@media(min-width:1360px){.site-header .logo{flex:none!important}.site-header .logo-text{white-space:nowrap}}' +
      '@media(min-width:1360px) and (max-width:1699px){.site-header .nav-links>a,.site-header .nv-btn{padding:8px 7px!important;font-size:.85rem!important}.site-header .logo-text span{display:none}}' +
      '@media(max-width:480px){.nv-sbtn{width:36px;height:36px;margin-left:4px;font-size:15px}.cbx-bell{min-width:36px!important;min-height:36px!important;font-size:1.1rem!important;padding:0!important}#mobileMenuBtn,.menu-toggle{padding:8px 10px!important;font-size:.82rem!important;white-space:nowrap}.logo{gap:8px!important}.logo-icon{width:34px!important;height:34px!important;font-size:.85rem!important}.logo-text strong{font-size:.92rem!important}}' +
      '@media(max-width:340px){.nv-help{display:none}}' +
      '@media(max-width:820px){.nv-dock{position:fixed;left:0;right:0;bottom:0;z-index:7900;display:flex;background:#0B1F2E;border-top:2px solid #C9A03D;padding-bottom:env(safe-area-inset-bottom)}' +
      '.nv-dock a,.nv-dock button{flex:1;min-width:0;background:none;border:0;color:#FFE4C4;font:700 11px "Plus Jakarta Sans",system-ui,sans-serif;padding:8px 2px 7px;display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;cursor:pointer;min-height:56px}' +
      '.nv-dock i{font-style:normal;font-size:20px;line-height:1}.nv-dock .on{color:#C9A03D}' +
      'body{padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}' +
      '#a11y-fab{bottom:calc(76px + env(safe-area-inset-bottom))!important}.cbx-fab{bottom:calc(76px + env(safe-area-inset-bottom))!important}.cbx-tour{bottom:140px!important}' +
      '.cbx-toast,[class*="toast"]{bottom:calc(132px + env(safe-area-inset-bottom))!important}}';
    var st2 = document.createElement('style'); st2.textContent = css; document.head.appendChild(st2);
    var ov = document.createElement('div'); ov.className = 'nv-sov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Search CBC Best');
    ov.innerHTML = '<div class="nv-sbox"><input type="search" placeholder="Search papers, tools, lesson plans…" aria-label="Search"><div class="nv-sres"></div></div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('input'), res = ov.querySelector('.nv-sres');
    function draw() {
      var q = inp.value.toLowerCase().trim(), words = q.split(/\s+/).filter(Boolean);
      var list = PAGES.filter(function (p) { var h = (p[0] + ' ' + p[2]).toLowerCase(); return words.every(function (w) { return h.indexOf(w) > -1; }); });
      res.innerHTML = list.length ? list.slice(0, 8).map(function (p, i) { return '<a href="' + p[1] + '" class="' + (i === 0 && q ? 'sel' : '') + '">' + p[0].replace(/&/g, '&amp;') + '<small>' + p[1] + '</small></a>'; }).join('') : '<a href="paper-library.html">No match — browse Past Papers Library<small>Try a different word</small></a>';
    }
    function openS() { ov.classList.add('on'); inp.value = ''; draw(); setTimeout(function () { inp.focus(); }, 30); }
    function closeS() { ov.classList.remove('on'); }
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = res.querySelector('a'); if (a) location.href = a.getAttribute('href'); } });
    ov.addEventListener('click', function (e) { if (e.target === ov) closeS(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeS(); else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openS(); } });
    var hi = nav.closest('.header-inner') || nav.parentNode, sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'nv-sbtn'; sb.setAttribute('aria-label', 'Search'); sb.textContent = '🔍'; sb.onclick = openS;
    var mbtn = document.getElementById('mobileMenuBtn'); if (mbtn && mbtn.parentNode) mbtn.parentNode.insertBefore(sb, mbtn); else hi.appendChild(sb);
    var hb = document.createElement('a'); hb.href = 'help.html'; hb.className = 'nv-sbtn nv-help'; hb.setAttribute('aria-label', 'Help'); hb.title = 'Help'; hb.textContent = '?'; hb.style.cssText = 'text-decoration:none;font-weight:800;font-family:inherit'; sb.parentNode.insertBefore(hb, sb.nextSibling);
    var dk = document.createElement('nav'); dk.className = 'nv-dock'; dk.setAttribute('aria-label', 'Quick navigation');
    function it(l, ic, h) { return '<a href="' + h + '"' + (file === h ? ' class="on"' : '') + '><i>' + ic + '</i>' + l + '</a>'; }
    dk.innerHTML = it('Home', '🏠', 'index.html') + it('Papers', '📄', 'paper-library.html') + '<button type="button" id="nvDS"><i>🔍</i>Search</button>' + it('Tools', '🧰', 'tools.html') + it('Premium', '⭐', 'premium.html');
    document.body.appendChild(dk); dk.querySelector('#nvDS').onclick = openS;
  })();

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
