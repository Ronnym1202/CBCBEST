/* CBC BEST — auto-claim.js
   Adds an "Instant activation" box to premium.html: pay, type the M-Pesa code, Premium switches on at once.
   Works with the Netlify functions mpesa-sms.js + claim-premium.js. Loaded automatically by site-extras.js */
import { watchPremium, claimPremium } from './cbc-premium.js';

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
var box = null;

function build(info) {
  if (box) box.remove();
  if (info.admin) return;
  var anchor = document.getElementById('howto') || document.querySelector('.pm-card') || document.querySelector('main .container') || document.querySelector('main');
  if (!anchor) return;
  box = document.createElement('section');
  box.id = 'autoClaim'; box.setAttribute('aria-label', 'Instant activation');
  box.style.cssText = 'max-width:760px;margin:1.2rem auto;padding:20px 18px;border-radius:20px;background:linear-gradient(135deg,#0B1F2E,#14344d);color:#fff;border:2px solid #C9A03D;box-shadow:0 10px 36px rgba(0,0,0,.25);font-family:"Plus Jakarta Sans",system-ui,sans-serif';
  box.innerHTML =
    '<h2 style="font-size:1.25rem;margin:0 0 6px;color:#fff">⚡ Step 2: Paid already? Activate instantly</h2>' +
    '<p style="margin:0 0 12px;color:#FFE4C4;line-height:1.55;font-size:.92rem">First pay using the steps above. Then type your name as it appears on M-Pesa and the 10-character code from the M-Pesa message you received. Tip: copy and paste the code so letters like O and 0 do not get mixed up. Premium switches on at once. Your plan is set automatically from the amount you paid (Ksh 99 = 1 Month, Ksh 249 = 1 Term, Ksh 799 = 1 Year).</p>' +
    (info.user ?
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><input id="acCode" maxlength="10" autocomplete="off" autocapitalize="characters" placeholder="Paste the code from your M-Pesa SMS" aria-label="M-Pesa code" style="flex:1;min-width:180px;padding:13px;border-radius:12px;border:2px solid #C9A03D;font:800 1rem monospace;text-transform:uppercase;color:#0B1F2E">' +
      '<button id="acGo" type="button" style="border:none;border-radius:40px;padding:13px 24px;background:#C9A03D;color:#0B1F2E;font:800 .95rem inherit;font-family:inherit;cursor:pointer;min-height:48px">Activate Premium</button></div>' +
      '<p id="acMsg" role="status" aria-live="polite" style="margin:12px 0 0;font-weight:700;line-height:1.5"></p>'
      : '<a href="account.html" style="display:inline-block;background:#C9A03D;color:#0B1F2E;font-weight:800;border-radius:40px;padding:13px 24px;text-decoration:none">Log in first</a>');
  anchor.parentNode.insertBefore(box, anchor.id === 'howto' ? anchor.nextSibling : anchor);
  var go = box.querySelector('#acGo');
  if (!go) return;
  var inp = box.querySelector('#acCode'), msg = box.querySelector('#acMsg');
  var ph = inp.cloneNode(); ph.id = 'acPhone'; ph.removeAttribute('maxlength'); ph.setAttribute('maxlength', '15'); ph.setAttribute('inputmode', 'text'); ph.setAttribute('autocapitalize', 'words'); ph.placeholder = 'Your M-Pesa name, e.g. Esther Mutiso'; ph.setAttribute('aria-label', 'Name registered on your M-Pesa');
  function wrapLab(t, el) { var w = document.createElement('div'); w.style.cssText = 'flex:1;min-width:200px'; var l = document.createElement('label'); l.textContent = t; l.htmlFor = el.id; l.style.cssText = 'display:block;font-weight:700;font-size:.85rem;color:#FFE4C4;margin:0 0 5px'; el.style.width = '100%'; el.style.boxSizing = 'border-box'; el.parentNode.insertBefore(w, el); w.appendChild(l); w.appendChild(el); }
  inp.parentNode.insertBefore(ph, inp); wrapLab('1. Your name as on M-Pesa', ph); wrapLab('2. M-Pesa code from the message', inp);
  function run() {
    var code = inp.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{10}$/.test(code)) { msg.style.color = '#ffb4a9'; msg.textContent = 'An M-Pesa code has 10 letters and numbers.'; inp.focus(); return; }
    go.disabled = true; go.textContent = 'Checking…'; msg.style.color = '#FFE4C4'; msg.textContent = 'Checking your payment…';
    var planId = '';   // the server picks the plan from the amount you paid
    var payName = (box.querySelector('#acPhone').value || '').trim();
    if (payName.replace(/[^A-Za-z]/g, '').length < 3) { go.disabled = false; go.textContent = 'Activate Premium'; msg.style.color = '#ffb4a9'; msg.textContent = 'Enter your name as it appears on your M-Pesa (for example Esther Mutiso).'; return; }
    claimPremium(code, planId, payName).then(function (r) {
      go.disabled = false; go.textContent = 'Activate Premium';
      if (r && r.ok) {
        msg.style.color = '#9be7b0';
        msg.innerHTML = '✅ We received Ksh ' + esc(r.amount) + ', so you now have <b>' + esc(r.label || 'Premium') + '</b>. Active until <b>' + esc(new Date(r.until).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' })) + '</b>. Opening your dashboard…';
        setTimeout(function () { location.reload(); }, 1800);
      } else { msg.style.color = '#ffb4a9'; msg.textContent = (r && r.message) || 'Could not activate. Please try again.'; }
    });
  }
  go.onclick = run; inp.onkeydown = function (e) { if (e.key === 'Enter') run(); };
}
watchPremium(build);
