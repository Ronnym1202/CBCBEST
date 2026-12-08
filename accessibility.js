/* ════════════════════════════════════════════════════════════
   CBC BEST — accessibility.js  (v1)
   One file, one <script> line per page. No dependencies.
   Adds: skip link, visible focus, and a full Accessibility Menu
   (text, colour, reading, navigation, ready-made profiles).
   Choices are saved on the user's device and apply on every page.
   © 2026 CBC Best — Ronny Mwenda
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__cbcA11y) return;
  window.__cbcA11y = true;

  /* ───────── settings ───────── */
  var KEY = 'cbcA11y';
  var DEF = { size:100, dys:0, ls:0, lh:0, bold:0, left:0, links:0, heads:0,
              color:'none', still:0, cursor:0, guide:0, mute:0, lang:'en' };
  var S = load();
  function load(){ try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e){ return Object.assign({}, DEF); } }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }

  /* ───────── styles ───────── */
  var SC = 'body>*:not(#a11y-root)';          /* everything except our own widget */
  function all(cls, decl){ return 'html.'+cls+' '+SC+',html.'+cls+' '+SC+' *{'+decl+'}'; }
  function on(cls, sel, decl){ return 'html.'+cls+' '+SC+' '+sel+'{'+decl+'}'; }
  var DARK = 'invert(1) hue-rotate(180deg)';

  var css = [
    /* always-on improvements */
    '.a11y-skip{position:fixed;left:12px;top:-70px;z-index:2147483647;background:#C9A03D;color:#0B1F2E;padding:12px 18px;border-radius:10px;font:800 16px system-ui,sans-serif;text-decoration:none;transition:top .15s}',
    '.a11y-skip:focus{top:12px}',
    ':focus-visible{outline:3px solid #C9A03D!important;outline-offset:2px!important}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}',

    /* user options */
    all('a11y-dys',  "font-family:'Lexend',Verdana,'Comic Sans MS',sans-serif!important"),
    all('a11y-ls',   'letter-spacing:.12em!important;word-spacing:.16em!important'),
    all('a11y-lh',   'line-height:1.9!important'),
    all('a11y-bold', 'font-weight:700!important'),
    all('a11y-left', 'text-align:left!important'),
    on('a11y-links', 'a,html.a11y-links '+SC+' a *', 'background:#ffeb3b!important;color:#000!important;text-decoration:underline!important;outline:2px solid #000!important'),
    on('a11y-heads', 'h1,html.a11y-heads '+SC+' h2,html.a11y-heads '+SC+' h3,html.a11y-heads '+SC+' h4', 'background:#fff3b0!important;color:#000!important;outline:2px dashed #0B1F2E!important;padding:2px 8px!important'),
    all('a11y-still','animation:none!important;transition:none!important;scroll-behavior:auto!important'),
    'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 2l7 19 3-8 8-3z\' fill=\'black\' stroke=\'white\' stroke-width=\'1.5\'/%3E%3C/svg%3E") 2 2,auto!important}',

    /* colour modes (one at a time) */
    'html.a11y-c-dark{background:#0b0b0b}',
    'html.a11y-c-dark '+SC+'{filter:'+DARK+'}',
    'html.a11y-c-dark '+SC+' img,html.a11y-c-dark '+SC+' video,html.a11y-c-dark '+SC+' iframe{filter:'+DARK+'}',
    'html.a11y-c-light '+SC+'{filter:brightness(1.1) contrast(.92)}',
    'html.a11y-c-hc '+SC+'{filter:contrast(1.6)}',
    'html.a11y-c-hsat '+SC+'{filter:saturate(1.8)}',
    'html.a11y-c-lsat '+SC+'{filter:saturate(.4)}',
    'html.a11y-c-mono '+SC+'{filter:grayscale(1)}',

    /* reading guide */
    '#a11y-guide{position:fixed;left:0;right:0;height:56px;top:-100px;pointer-events:none;z-index:2147483000;border-top:3px solid #C9A03D;border-bottom:3px solid #C9A03D;background:rgba(255,235,59,.18);display:none}',
    'html.a11y-guide #a11y-guide{display:block}',

    /* floating button */
    '#a11y-fab{position:fixed;left:16px;bottom:16px;z-index:2147483500;display:flex;align-items:center;gap:8px;background:#0B1F2E;color:#fff;border:3px solid #C9A03D;border-radius:40px;padding:10px 16px 10px 12px;font:700 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35)}',
    '#a11y-fab svg{width:26px;height:26px;stroke:#FFE4C4;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '#a11y-fab:hover{background:#132c40}',
    '@media(max-width:600px){#a11y-fab{padding:11px}#a11y-fab span{display:none}}',

    /* panel */
    '#a11y-back{position:fixed;inset:0;background:rgba(11,31,46,.55);z-index:2147483550;display:none}',
    '#a11y-back.open{display:block}',
    '#a11y-panel{position:fixed;top:0;right:0;bottom:0;width:min(400px,100%);background:#f3f4f6;z-index:2147483600;display:flex;flex-direction:column;transform:translateX(100%);visibility:hidden;transition:transform .25s,visibility .25s;box-shadow:-8px 0 40px rgba(0,0,0,.3);font:16px/1.4 system-ui,sans-serif;color:#0B1F2E}',
    '#a11y-panel.open{transform:none;visibility:visible}',
    '#a11y-panel header{background:#0B1F2E;color:#fff;display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:3px solid #C9A03D}',
    '#a11y-panel header h2{flex:1;font:800 18px system-ui,sans-serif;margin:0;color:#fff}',
    '#a11y-panel header button{background:rgba(255,255,255,.12);border:none;color:#fff;border-radius:10px;min-width:44px;height:44px;font:700 20px system-ui;cursor:pointer}',
    '#a11y-panel header button:hover{background:rgba(255,255,255,.22)}',
    '#a11y-body{flex:1;overflow-y:auto;padding:14px 16px 24px}',
    '#a11y-body h3{font:800 13px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5a7285;margin:18px 0 8px}',
    '#a11y-body h3:first-child{margin-top:4px}',
    '.a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.a11y-card{background:#fff;border:2px solid #e2e5ea;border-radius:14px;padding:12px 8px;min-height:88px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:600 14px/1.25 system-ui,sans-serif;color:#0B1F2E;cursor:pointer;text-align:center}',
    '.a11y-card .ic{font-size:24px;font-weight:800;line-height:1}',
    '.a11y-card:hover{border-color:#C9A03D}',
    '.a11y-card[aria-pressed="true"]{background:#0B1F2E;color:#fff;border-color:#C9A03D}',
    '.a11y-card.wide{grid-column:1/-1;min-height:60px;flex-direction:row;gap:12px;justify-content:flex-start;padding:10px 14px;text-align:left}',
    '.a11y-size{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #e2e5ea;border-radius:14px;padding:12px}',
    '.a11y-size b{flex:1;text-align:center;font:800 18px system-ui}',
    '.a11y-size button{width:52px;height:52px;border-radius:50%;border:none;background:#0B1F2E;color:#fff;font:800 24px system-ui;cursor:pointer}',
    '.a11y-size button:hover{background:#C9A03D;color:#0B1F2E}',
    '#a11y-reset{width:100%;margin-top:20px;background:#0B1F2E;color:#fff;border:3px solid #C9A03D;border-radius:14px;padding:14px;font:800 16px system-ui,sans-serif;cursor:pointer}',
    '#a11y-note{font-size:13px;color:#5a7285;text-align:center;margin-top:12px}',
    '#a11y-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',

    /* language: hide Google's own banner, keep our menu as the only control */
    '#gt_el{position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden}',
    '.goog-te-banner-frame,.skiptranslate>iframe,#goog-gt-tt,.goog-tooltip{display:none!important}',
    'body{top:0!important}',
    '.goog-text-highlight{background:none!important;box-shadow:none!important}',
    '.a11y-lang select{width:100%;padding:14px;border-radius:12px;border:2px solid #e2e5ea;font:600 16px system-ui,sans-serif;background:#fff;color:#0B1F2E}',
    '.a11y-lang p{font-size:12.5px;color:#5a7285;margin-top:8px;line-height:1.5}'
  ].join('\n');

  var st = document.createElement('style');
  st.id = 'a11y-style'; st.textContent = css; document.head.appendChild(st);

  /* ───────── widget markup ───────── */
  var TEXT = [
    ['dys','Df','Dyslexia-friendly font'], ['ls','A↔V','Letter spacing'],
    ['lh','↕','Line height'], ['bold','B','Bold text'],
    ['left','☰','Align text left'], ['links','🔗','Highlight links'],
    ['heads','H','Highlight headings']
  ];
  var COL = [
    ['none','🎨','Normal colours'], ['dark','🌙','Dark mode'], ['light','☀️','Light mode'],
    ['hc','◐','High contrast'], ['hsat','🌈','High saturation'], ['lsat','🌫️','Low saturation'],
    ['mono','⚫','Black & white']
  ];
  var NAV = [
    ['read','🔊','Read page aloud'], ['guide','▤','Reading guide'],
    ['still','⏸','Pause animations'], ['cursor','➤','Big cursor'], ['mute','🔇','Mute sounds']
  ];
  var PROF = [
    ['epilepsy','🛡️','Epilepsy safe'], ['seizure','🧠','Seizure safe'],
    ['adhd','🎯','ADHD focus'], ['vision','👁️','Low vision']
  ];

  function card(attr, key, ic, label, cls){
    return '<button type="button" class="a11y-card'+(cls?' '+cls:'')+'" '+attr+'="'+key+'" aria-pressed="false">' +
           '<span class="ic" aria-hidden="true">'+ic+'</span><span>'+label+'</span></button>';
  }

/* ───────── languages (Google Translate, about 100 languages) ───────── */
  var LANGS = [
    ['en','English'],['sw','Kiswahili'],['fr','Français'],['ar','العربية'],['es','Español'],['pt','Português'],
    ['de','Deutsch'],['it','Italiano'],['hi','हिन्दी'],['bn','বাংলা'],['ur','اردو'],['zh-CN','中文 (简体)'],
    ['zh-TW','中文 (繁體)'],['ja','日本語'],['ko','한국어'],['ru','Русский'],['tr','Türkçe'],['vi','Tiếng Việt'],
    ['th','ไทย'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['tl','Filipino'],['fa','فارسی'],['iw','עברית'],
    ['nl','Nederlands'],['pl','Polski'],['uk','Українська'],['ro','Română'],['el','Ελληνικά'],['cs','Čeština'],
    ['sv','Svenska'],['da','Dansk'],['no','Norsk'],['fi','Suomi'],['hu','Magyar'],['bg','Български'],
    ['sr','Српски'],['hr','Hrvatski'],['sk','Slovenčina'],['sl','Slovenščina'],['lt','Lietuvių'],['lv','Latviešu'],
    ['et','Eesti'],['ne','नेपाली'],['si','සිංහල'],['ta','தமிழ்'],['te','తెలుగు'],['ml','മലയാളം'],
    ['kn','ಕನ್ನಡ'],['mr','मराठी'],['gu','ગુજરાતી'],['pa','ਪੰਜਾਬੀ'],['am','አማርኛ'],['so','Soomaali'],
    ['ha','Hausa'],['yo','Yorùbá'],['ig','Igbo'],['zu','isiZulu'],['xh','isiXhosa'],['af','Afrikaans'],
    ['st','Sesotho'],['sn','chiShona'],['ny','Chichewa'],['mg','Malagasy'],['rw','Kinyarwanda'],['ku','Kurdî'],
    ['ps','پښتو'],['uz','Oʻzbekcha'],['kk','Қазақша'],['az','Azərbaycanca'],['hy','Հայերեն'],['ka','ქართული'],
    ['mn','Монгол'],['my','မြန်မာ'],['km','ខ្មែរ'],['lo','ລາວ'],['sq','Shqip'],['mk','Македонски'],
    ['bs','Bosanski'],['is','Íslenska'],['ga','Gaeilge'],['cy','Cymraeg'],['mt','Malti'],['eu','Euskara'],
    ['ca','Català'],['gl','Galego'],['haw','ʻŌlelo Hawaiʻi'],['sm','Gagana Samoa'],['mi','Māori'],['jw','Basa Jawa'],
    ['su','Basa Sunda'],['ceb','Cebuano'],['yi','ייִדיש'],['eo','Esperanto'],['la','Latina']
  ];
  var LANG_LOADED = S.lang || 'en', gtLoaded = false;

  function langBox(){
    return '<div class="a11y-lang"><select id="a11y-lang" translate="no" class="notranslate" aria-label="Choose language">' +
      LANGS.map(function(l){ return '<option value="' + l[0] + '"' + (S.lang === l[0] ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('') +
      '</select><p>Translated automatically by Google Translate, so some words may not be perfect. Choose English to go back.</p></div>';
  }
  function gcode(c){ return c; }
  function setCk(v){
    document.cookie = 'googtrans=' + v + '; path=/';
    try { document.cookie = 'googtrans=' + v + '; path=/; domain=' + location.hostname; } catch (e) {}
  }
  function clearCk(){
    var past = '; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = 'googtrans=' + past;
    document.cookie = 'googtrans=' + past + '; domain=' + location.hostname;
    document.cookie = 'googtrans=' + past + '; domain=.' + location.hostname;
  }
  function translated(){ return /translated-(ltr|rtl)/.test(document.documentElement.className); }
  function langMsg(html){ var m = document.getElementById('a11y-langmsg'); if (m) m.innerHTML = html; }
  function proxyLink(){
    return 'https://translate.google.com/translate?sl=en&tl=' + encodeURIComponent(S.lang) + '&u=' + encodeURIComponent(location.href);
  }
  function gtFail(){
    if (translated()) return;
    langMsg('Translation could not start on this page. <a href="' + proxyLink() + '" target="_blank" rel="noopener">Open the translated version of this page</a>.');
  }
  function loadGT(){
    if (gtLoaded) return; gtLoaded = true;
    /* make sure the page is allowed to be translated */
    document.documentElement.removeAttribute('translate');
    document.querySelectorAll('meta[name="google"][content="notranslate"]').forEach(function (m) { m.remove(); });
    langMsg('Translating… please wait.');
    window.cbcGTInit = function(){
      try { new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'gt_el'); } catch (e) { gtFail(); return; }
      var tries = 0, iv = setInterval(function(){
        tries++;
        var sel = document.querySelector('select.goog-te-combo');
        if (translated()) { clearInterval(iv); langMsg(''); return; }
        if (sel) {
          if (sel.value !== S.lang) { sel.value = S.lang; sel.dispatchEvent(new Event('change')); }
          if (tries > 8) { clearInterval(iv); setTimeout(function(){ if (translated()) langMsg(''); else gtFail(); }, 3000); }
        } else if (tries > 48) { clearInterval(iv); gtFail(); }
      }, 250);
    };
    var g = document.createElement('script');
    g.async = true; g.src = 'https://translate.google.com/translate_a/element.js?cb=cbcGTInit';
    g.onerror = gtFail;
    document.head.appendChild(g);
    setTimeout(function(){ if (!translated() && !document.querySelector('select.goog-te-combo')) gtFail(); }, 15000);
  }
  function syncLang(){
    var want = S.lang || 'en';
    if (want !== LANG_LOADED){
      save();
      if (want === 'en') clearCk(); else setCk('/en/' + want);
      location.reload();
      return;
    }
    if (want !== 'en'){ setCk('/en/' + want); loadGT(); }
  }

  var root = document.createElement('div');
  root.id = 'a11y-root';
  root.innerHTML =
    '<button type="button" id="a11y-fab" aria-haspopup="dialog" aria-expanded="false" aria-label="Open accessibility menu">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M4.5 8.5h15M12 8.5v5.5m0 0l-3.5 6m3.5-6l3.5 6"/></svg><span>Accessibility</span></button>' +
    '<div id="a11y-back"></div>' +
    '<aside id="a11y-panel" role="dialog" aria-modal="true" aria-labelledby="a11y-title">' +
      '<header><h2 id="a11y-title">Accessibility menu</h2>' +
        '<button type="button" data-act="reset" aria-label="Reset all settings" title="Reset">⟲</button>' +
        '<button type="button" data-act="close" aria-label="Close menu" title="Close">✕</button></header>' +
      '<div id="a11y-body">' +
        '<h3>Language</h3>' + langBox() + '<h3>Quick profiles</h3><div class="a11y-grid">' + PROF.map(function(p){ return card('data-prof',p[0],p[1],p[2]); }).join('') + '</div>' +
        '<h3>Text &amp; reading</h3>' +
        '<div class="a11y-size"><button type="button" data-size="-10" aria-label="Smaller text">A−</button><b id="a11y-size-val">100%</b><button type="button" data-size="10" aria-label="Bigger text">A+</button></div>' +
        '<div class="a11y-grid" style="margin-top:10px">' + TEXT.map(function(t){ return card('data-k',t[0],t[1],t[2]); }).join('') + '</div>' +
        '<h3>Colour &amp; contrast</h3><div class="a11y-grid">' + COL.map(function(c){ return card('data-color',c[0],c[1],c[2]); }).join('') + '</div>' +
        '<h3>Navigation &amp; interaction</h3><div class="a11y-grid">' + NAV.map(function(n){ return card(n[0]==='read'?'data-act':'data-k',n[0],n[1],n[2]); }).join('') + '</div>' +
        '<button type="button" id="a11y-reset" data-act="reset">⟲ Reset all settings</button>' +
        '<p id="a11y-note">Your choices are saved on this device and used on every page.</p>' +
      '</div>' +
    '</aside>' +
    '<div id="a11y-guide"></div>' +
    '<div id="gt_el" translate="no"></div>' +
    '<div id="a11y-live" aria-live="polite"></div>';
  document.body.appendChild(root);

  /* skip link */
  var main = document.querySelector('main') || document.getElementById('main');
  if (main){
    if (!main.id) main.id = 'main-content';
    main.setAttribute('tabindex', '-1');
    var skip = document.createElement('a');
    skip.className = 'a11y-skip'; skip.href = '#' + main.id; skip.textContent = 'Skip to main content';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  var $ = function (id) { return document.getElementById(id); };
  var panel = $('a11y-panel'), back = $('a11y-back'), fab = $('a11y-fab');
  var speaking = false, fontLinked = false;

  function say(msg){ var l = $('a11y-live'); l.textContent = ''; setTimeout(function(){ l.textContent = msg; }, 50); }

  /* ───────── apply settings ───────── */
  function apply(){
    var h = document.documentElement, c = h.classList;
    h.style.fontSize = S.size === 100 ? '' : S.size + '%';
    [['dys','a11y-dys'],['ls','a11y-ls'],['lh','a11y-lh'],['bold','a11y-bold'],['left','a11y-left'],
     ['links','a11y-links'],['heads','a11y-heads'],['still','a11y-still'],['cursor','a11y-cursor'],['guide','a11y-guide']
    ].forEach(function (m) { c.toggle(m[1], !!S[m[0]]); });
    ['dark','light','hc','hsat','lsat','mono'].forEach(function (k) { c.remove('a11y-c-' + k); });
    if (S.color !== 'none') c.add('a11y-c-' + S.color);

    if (S.dys && !fontLinked){
      var l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap';
      document.head.appendChild(l); fontLinked = true;
    }
    document.querySelectorAll('audio,video').forEach(function (m) { m.muted = !!S.mute; if (S.mute) m.pause(); });
    if (S.mute && speaking) stopRead();

    $('a11y-size-val').textContent = S.size + '%';
    panel.querySelectorAll('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', S[b.dataset.k] ? 'true' : 'false'); });
    panel.querySelectorAll('[data-color]').forEach(function (b) { b.setAttribute('aria-pressed', S.color === b.dataset.color ? 'true' : 'false'); });
    var rd = panel.querySelector('[data-act="read"]'); if (rd) rd.setAttribute('aria-pressed', speaking ? 'true' : 'false');
    var lg = $('a11y-lang'); if (lg) lg.value = S.lang || 'en';
    save();
    syncLang();
  }

  /* ───────── read aloud ───────── */
  function stopRead(){ try { speechSynthesis.cancel(); } catch(e){} speaking = false; apply(); }
  function readPage(){
    if (!('speechSynthesis' in window)) { say('Sorry, your browser cannot read aloud.'); return; }
    if (speaking) { stopRead(); say('Reading stopped.'); return; }
    var sel = String(window.getSelection ? window.getSelection() : '').trim();
    var src = document.querySelector('main') || document.body;
    var text = (sel || src.innerText || '').replace(/\s+/g, ' ');
    var parts = text.match(/[^.!?]+[.!?]*/g) || [text], q = [], cur = '';
    parts.forEach(function (p) { if ((cur + p).length > 220) { if (cur) q.push(cur); cur = p; } else cur += p; });
    if (cur) q.push(cur);
    if (!q.length) return;
    speaking = true; apply(); closePanel();
    q.forEach(function (t, i) {
      var u = new SpeechSynthesisUtterance(t);
      u.lang = ({ iw: 'he', jw: 'jv', tl: 'fil' }[S.lang]) || ((S.lang && S.lang !== 'en') ? S.lang : (document.documentElement.lang || 'en')); u.rate = .95;
      if (i === q.length - 1) u.onend = u.onerror = function () { speaking = false; apply(); };
      speechSynthesis.speak(u);
    });
  }

  /* ───────── reading guide follows finger / mouse ───────── */
  var guide = $('a11y-guide');
  function moveGuide(e){
    if (!S.guide) return;
    var y = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    guide.style.top = (y - 28) + 'px';
  }
  document.addEventListener('mousemove', moveGuide, { passive: true });
  document.addEventListener('touchmove', moveGuide, { passive: true });
  document.addEventListener('touchstart', moveGuide, { passive: true });

  /* ───────── profiles ───────── */
  var PROFILES = {
    epilepsy: { still:1, color:'lsat' },
    seizure:  { still:1, color:'lsat', mute:1 },
    adhd:     { still:1, guide:1, heads:1, lh:1 },
    vision:   { size:130, color:'hc', cursor:1, ls:1, lh:1 }
  };
  var PNAME = { epilepsy:'Epilepsy safe', seizure:'Seizure safe', adhd:'ADHD focus', vision:'Low vision' };

  /* ───────── open / close ───────── */
  function openPanel(){
    panel.classList.add('open'); back.classList.add('open');
    fab.setAttribute('aria-expanded', 'true');
    setTimeout(function () { var x = panel.querySelector('[data-act="close"]'); if (x) x.focus(); }, 60);
  }
  function closePanel(){
    panel.classList.remove('open'); back.classList.remove('open');
    fab.setAttribute('aria-expanded', 'false'); fab.focus();
  }
  fab.addEventListener('click', openPanel);
  back.addEventListener('click', closePanel);

  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'close') { closePanel(); return; }
    if (b.dataset.act === 'reset') { S = Object.assign({}, DEF, { lang: S.lang }); stopRead(); apply(); say('All settings reset.'); return; }
    if (b.dataset.act === 'read')  { readPage(); return; }
    if (b.dataset.size) { S.size = Math.min(160, Math.max(80, S.size + parseInt(b.dataset.size, 10))); apply(); say('Text size ' + S.size + ' percent.'); return; }
    if (b.dataset.color) { S.color = b.dataset.color; apply(); say(b.textContent.trim() + ' on.'); return; }
    if (b.dataset.prof) { S = Object.assign({}, DEF, { lang: S.lang }, PROFILES[b.dataset.prof]); apply(); say(PNAME[b.dataset.prof] + ' profile on.'); return; }
    if (b.dataset.k) { S[b.dataset.k] = S[b.dataset.k] ? 0 : 1; apply(); say(b.textContent.trim() + (S[b.dataset.k] ? ' on.' : ' off.')); }
  });

  /* language chooser */
  panel.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'a11y-lang') { S.lang = e.target.value; apply(); }
  });

  /* keyboard: Esc closes, Tab stays inside the open panel */
  document.addEventListener('keydown', function (e) {
    if (!panel.classList.contains('open')) return;
    if (e.key === 'Escape') { closePanel(); return; }
    if (e.key === 'Tab') {
      var f = panel.querySelectorAll('button'); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.CBCA11y = { open: openPanel, close: closePanel };
  apply();
})();