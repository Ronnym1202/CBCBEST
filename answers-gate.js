/* CBC BEST — answers-gate.js
   Free logged-in members can open the answers/marking scheme of 2 papers per day.
   Premium members and the owner: unlimited. Used by past-papers-revision.html */
import { watchPremium } from './cbc-premium.js';

var FREE_PER_DAY = 2;
var st = { ready: false, user: null, premium: false };
watchPremium(function (i) { st.ready = true; st.user = i.user; st.premium = !!i.premium; });

function day() { return new Date().toISOString().slice(0, 10); }
function key() { return 'cbcAns_' + (st.user ? st.user.uid : 'x') + '_' + day(); }
function used() { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch (e) { return []; } }
function remember(id) { try { var u = used(); if (u.indexOf(id) < 0) { u.push(id); localStorage.setItem(key(), JSON.stringify(u)); } } catch (e) {} }

function css() {
  if (document.getElementById('ag-css')) return;
  var s = document.createElement('style'); s.id = 'ag-css';
  s.textContent =
    '.ag-ov{position:fixed;inset:0;background:rgba(11,31,46,.8);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.ag-box{background:#fff;color:#1E2F3E;border-radius:18px;max-width:460px;width:100%;padding:26px 22px;text-align:center;font-family:"Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '.ag-box .ic{font-size:2.4rem}.ag-box h3{margin:8px 0;font-size:1.2rem}.ag-box p{color:#5a7285;line-height:1.6;margin-bottom:16px}' +
    '.ag-btn{border:none;border-radius:40px;padding:12px 22px;font-weight:800;font-size:.95rem;cursor:pointer;background:#C9A03D;color:#0B1F2E;text-decoration:none;display:inline-block;min-height:44px;margin:4px}' +
    '.ag-btn.alt{background:#eef2f5}';
  document.head.appendChild(s);
}
window.agClose = function () { var o = document.getElementById('ag-ov'); if (o) o.remove(); };
function msg(icon, title, text, buttons) {
  css(); window.agClose();
  var o = document.createElement('div'); o.id = 'ag-ov'; o.className = 'ag-ov';
  o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
  o.innerHTML = '<div class="ag-box"><div class="ic">' + icon + '</div><h3>' + title + '</h3><p>' + text + '</p>' + buttons + '</div>';
  o.addEventListener('click', function (e) { if (e.target === o) window.agClose(); });
  document.body.appendChild(o);
}

/* returns true if the answers of this paper may be shown right now */
window.answersAllowed = function (paperId) {
  if (st.premium) return true;
  if (!st.ready) { msg('⏳', 'One moment…', 'Checking your account. Please tap again in a second.', '<button class="ag-btn" onclick="agClose()">OK</button>'); return false; }
  if (!st.user) {
    msg('🔐', 'Log in to see the answers',
      'Create a free account to open the <b>answers and step-by-step working of ' + FREE_PER_DAY + ' papers every day</b>.',
      '<a class="ag-btn" href="account.html">Log in / Sign up free</a><button class="ag-btn alt" onclick="agClose()">Not now</button>');
    return false;
  }
  var list = used();
  if (list.indexOf(paperId) >= 0) return true;
  if (list.length >= FREE_PER_DAY) {
    msg('⭐', 'You have used your ' + FREE_PER_DAY + ' free answer papers today',
      'Go Premium for unlimited answers with step-by-step working, quizzes, lesson-plan generator and no ads. Your free answers return tomorrow.',
      '<a class="ag-btn" href="premium.html">See Premium plans</a><button class="ag-btn alt" onclick="agClose()">Maybe later</button>');
    return false;
  }
  remember(paperId);
  return true;
};
