/* CBC BEST — install-app.js : friendly "Install the app" card (Android/Chrome/Edge/desktop) + iPhone how-to */
(function () {
  if (window.__cbcInstall) return; window.__cbcInstall = 1;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (standalone) return;
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (get('cbcInstalled')) return;
  var snooze = Number(get('cbcInstallSnooze') || 0);
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  var safari = /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios/i.test(navigator.userAgent);
  var card = null;

  function show(isIos) {
    if (card || Date.now() < snooze) return;
    var st = document.createElement('style');
    st.textContent = '.cbi{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:420px;margin:0 auto;z-index:7500;background:#0B1F2E;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 10px 36px rgba(0,0,0,.4);display:flex;gap:12px;align-items:center;font-family:"Plus Jakarta Sans",system-ui,sans-serif;animation:cbiUp .4s ease both}' +
      '.cbi img{width:44px;height:44px;border-radius:10px;flex:none}.cbi b{display:block;font-size:.95rem}.cbi span{display:block;font-size:.8rem;opacity:.85;line-height:1.4;margin-top:2px}' +
      '.cbi button{border:0;cursor:pointer;font:800 .88rem inherit;font-family:inherit}.cbi .go{background:#C9A03D;color:#0B1F2E;border-radius:30px;padding:11px 18px;min-height:44px;flex:none}.cbi .x{background:none;color:#fff;font-size:1.2rem;min-width:44px;min-height:44px;flex:none}' +
      '@keyframes cbiUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){.cbi{animation:none}}';
    document.head.appendChild(st);
    card = document.createElement('div'); card.className = 'cbi'; card.setAttribute('role', 'region'); card.setAttribute('aria-label', 'Install CBC Best');
    card.innerHTML = '<img src="images/icon-192.png" alt=""><div style="flex:1;min-width:0"><b>Install CBC Best</b><span>' + (isIos ? 'Tap Share, then “Add to Home Screen”.' : 'Get the app for quick access and offline use.') + '</span></div>' +
      (isIos ? '' : '<button class="go" type="button">Install</button>') + '<button class="x" type="button" aria-label="Not now">✕</button>';
    document.body.appendChild(card);
    card.querySelector('.x').onclick = function () { set('cbcInstallSnooze', String(Date.now() + 7 * 86400000)); card.remove(); card = null; };
    var go = card.querySelector('.go');
    if (go) go.onclick = function () {
      var e = window.__cbcIP; if (!e) return;
      e.prompt(); e.userChoice.then(function (r) { if (r && r.outcome === 'accepted') set('cbcInstalled', '1'); window.__cbcIP = null; if (card) { card.remove(); card = null; } });
    };
  }
  function ready() {
    if (window.__cbcIP) setTimeout(function () { show(false); }, 4000);
    else if (ios && safari) setTimeout(function () { show(true); }, 6000);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.__cbcIP = e; setTimeout(function () { show(false); }, 4000); });
  window.addEventListener('appinstalled', function () { set('cbcInstalled', '1'); if (card) { card.remove(); card = null; } });
  window.cbcInstallApp = function () { if (window.__cbcIP) { set('cbcInstallSnooze', '0'); snooze = 0; show(false); } else if (ios) { snooze = 0; show(true); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
