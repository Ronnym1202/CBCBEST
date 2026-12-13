/* CBC BEST — account-upgrade.js : on the account page, free members get a clear "Upgrade to Premium" button. */
import { watchPremium } from './cbc-premium.js';
var btn = null;
function find() {
  var best = null;
  document.querySelectorAll('div,section,article').forEach(function (d) {
    var t = d.textContent || '';
    if (t.indexOf('Your plan') > -1 && t.length < 260 && (!best || t.length < best.textContent.length)) best = d;
  });
  return best;
}
watchPremium(function (info) {
  if (btn) { btn.remove(); btn = null; }
  if (!info.user || info.premium || info.admin) return;
  var card = find(); if (!card) return;
  btn = document.createElement('a');
  btn.href = 'premium.html'; btn.id = 'acctUpgrade';
  btn.innerHTML = '⭐ Upgrade to Premium — from Ksh 99';
  btn.style.cssText = 'display:block;text-align:center;margin:12px 0;padding:14px 18px;border-radius:40px;background:#C9A03D;color:#0B1F2E;font:800 1rem "Plus Jakarta Sans",system-ui,sans-serif;text-decoration:none;min-height:48px;box-sizing:border-box';
  card.parentNode.insertBefore(btn, card.nextSibling);
});
