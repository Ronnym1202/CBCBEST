/* CBC BEST — exam-paper.js
   Shows every practice paper the way a real printed exam looks: logo, grade badge, title block,
   candidate lines, instructions, numbered questions with marks on the right, watermark, page numbers.
   "Save as PDF" uses the browser's own print engine, so the PDF is sharp, small and works offline. */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function gnum(g) { var m = String(g || '').match(/\d+/); return m ? Number(m[0]) : 0; }
  function level(n) {
    if (n >= 10) return 'Kenya Senior School Assessment';
    if (n >= 7) return 'Kenya Junior School Education Assessment';
    return 'Kenya Primary School Education Assessment';
  }
  var LOGO = '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0B1F2E"/><rect x="5" y="5" width="54" height="54" rx="10" fill="none" stroke="#C9A03D" stroke-width="2"/><text x="32" y="41" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="25" fill="#C9A03D">CB</text></svg>';

  function parse(p) {
    var raw = ''; try { raw = String(p.content()); } catch (e) { raw = ''; }
    var lines = raw.replace(/\r/g, '').split('\n'), cut = -1;
    for (var i = 0; i < Math.min(lines.length, 12); i++) if (/^[═=─-]{8,}\s*$/.test(lines[i])) { cut = i; break; }
    var head = cut >= 0 ? lines.slice(0, cut).join('\n') : '', body = cut >= 0 ? lines.slice(cut + 1) : lines;
    var tm = head.match(/Time:\s*(.*?)(?:\s{2,}|Total Marks|$)/i), time = tm ? tm[1].trim() : '';
    var ins = [];
    while (body.length && !body[0].trim()) body.shift();
    while (body.length && /^(answer|attempt|read|show|write|use|calculators|this paper)/i.test(body[0].trim()) && body[0].trim().length < 200) { ins.push(body.shift().trim()); while (body.length && !body[0].trim() && ins.length < 1) body.shift(); }
    while (body.length && (!body[body.length - 1].trim() || /^[═=─-]{4,}|^END OF PAPER/i.test(body[body.length - 1].trim()))) body.pop();
    return { time: time, ins: ins, body: body };
  }

  function questions(body) {
    var out = [], cur = null;
    body.forEach(function (ln) {
      var m = ln.match(/^(\d{1,3})[.)]\s+(.*)$/);
      if (m) { cur = { n: m[1], lines: [m[2]] }; out.push(cur); }
      else if (cur) cur.lines.push(ln);
      else if (ln.trim()) out.push({ n: '', lines: [ln] });
    });
    return out.map(function (q) { while (q.lines.length && !q.lines[q.lines.length - 1].trim()) q.lines.pop(); return q; });
  }

  function lineHTML(l) {
    var marks = '', m = l.match(/\s*\[(\d+)\s*marks?\]\s*$/i);
    if (m) { marks = m[1] + (m[1] === '1' ? ' mark' : ' marks'); l = l.slice(0, m.index); }
    var lead = (l.match(/^ */) || [''])[0].length, t = l.trim();
    if (!t && !marks) return '<div class="gap"></div>';
    var cls = lead >= 2 ? 'sub' : '';
    return '<div class="ln ' + cls + '"><span class="tx">' + esc(t) + '</span>' + (marks ? '<span class="mk">[' + esc(marks) + ']</span>' : '') + '</div>';
  }

  function html(p) {
    var d = parse(p), n = gnum(p.grade), ser = 'CBC BEST EXAMS ' + esc(p.year || new Date().getFullYear());
    var qs = questions(d.body).map(function (q) {
      return '<div class="q">' + (q.n ? '<span class="qn">' + esc(q.n) + '.</span>' : '') + '<div class="qb">' + q.lines.map(lineHTML).join('') + '<div class="space"></div></div></div>';
    }).join('');
    var ins = d.ins.length ? d.ins : ['Answer ALL the questions.', 'Show all your working clearly.'];
    var terms = [p.term, p.year].filter(Boolean).join(' · ');
    return '<!DOCTYPE html><html lang="en-KE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(p.title) + ' — CBC Best</title><style>' +
      '@page{size:A4;margin:14mm 14mm 16mm}' +
      '*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      'body{margin:0;background:#e9edf0;font-family:"Times New Roman",Times,"Liberation Serif",serif;color:#111;font-size:14.5px;line-height:1.5}' +
      '.wm{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-35deg);font:900 clamp(60px,16vw,130px)/1 Arial,Helvetica,sans-serif;color:rgba(11,31,46,.08);letter-spacing:.06em;white-space:nowrap;pointer-events:none;z-index:0}' +
      '.sheet{position:relative;z-index:1;max-width:210mm;margin:12px auto;background:#fff;padding:12mm 13mm 14mm;box-shadow:0 2px 14px rgba(0,0,0,.18)}' +
      '.top{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:3px double #0B1F2E;padding-bottom:10px}' +
      '.brand{display:flex;align-items:center;gap:10px}.brand b{display:block;font:800 1.25rem/1.1 Arial,Helvetica,sans-serif;color:#0B1F2E;letter-spacing:.02em}.brand small{font:600 .68rem Arial,sans-serif;color:#5a7285;letter-spacing:.04em}' +
      '.badge{background:#0B1F2E;color:#fff;font:800 1.05rem Arial,sans-serif;padding:8px 18px;border-radius:30px;letter-spacing:.06em;white-space:nowrap}' +
      '.tb{text-align:center;margin:14px 0 8px}.tb .s{font:900 1.35rem/1.2 Arial,sans-serif;color:#0B1F2E;letter-spacing:.05em}.tb .l{font:700 .95rem Arial,sans-serif;margin-top:4px}.tb .sub{font:900 1.7rem/1.2 Arial,sans-serif;margin-top:6px;letter-spacing:.04em;text-transform:uppercase}' +
      '.tb .term{font:700 .9rem Arial,sans-serif;color:#444;margin-top:3px}' +
      '.meta{display:flex;justify-content:space-between;gap:10px;font:700 .95rem Arial,sans-serif;border-top:1.5px solid #0B1F2E;border-bottom:1.5px solid #0B1F2E;padding:7px 2px;margin:10px 0}' +
      '.cand{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:12px;margin:12px 0;font:600 .88rem Arial,sans-serif}.cand span{border-bottom:1.5px dotted #444;padding-bottom:2px;white-space:nowrap;overflow:hidden}' +
      '.ins{border:1.5px solid #0B1F2E;border-radius:6px;padding:9px 14px;margin:12px 0 16px}.ins h4{margin:0 0 4px;font:800 .9rem Arial,sans-serif;letter-spacing:.05em;text-transform:uppercase}.ins ol{margin:0;padding-left:20px;font-size:.95rem}' +
      '.q{display:flex;gap:8px;margin:0 0 10px;break-inside:avoid}.qn{font-weight:700;min-width:24px}.qb{flex:1;min-width:0}' +
      '.ln{display:flex;justify-content:space-between;gap:12px;align-items:flex-end}.ln .tx{white-space:pre-wrap;overflow-wrap:anywhere}.ln.sub{padding-left:16px}.mk{font:700 .85rem Arial,sans-serif;white-space:nowrap;color:#111}.gap{height:4px}.space{height:4px}' +
      '.end{text-align:center;font:800 .9rem Arial,sans-serif;letter-spacing:.2em;margin:18px 0 6px}' +
      '.foot{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #999;margin-top:14px;padding-top:6px;font:600 .72rem Arial,sans-serif;color:#555}' +
      '.bar{position:sticky;top:0;z-index:5;background:#0B1F2E;color:#fff;display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 12px;font:700 .85rem Arial,sans-serif}.bar button{border:0;border-radius:30px;padding:9px 16px;font:800 .85rem Arial,sans-serif;cursor:pointer;background:#C9A03D;color:#0B1F2E;min-height:40px}.bar button.g{background:#fff}.bar div{display:flex;gap:8px;flex-wrap:wrap}.bar .tt{display:none}' +
      '@media(max-width:600px){body{font-size:13.5px}.sheet{margin:0;padding:14px 12px;box-shadow:none}.badge{font-size:.85rem;padding:6px 12px}.brand b{font-size:1.05rem}.cand{grid-template-columns:1fr}.tb .sub{font-size:1.35rem}}' +
      '@media print{body{background:#fff}.bar{display:none}.sheet{box-shadow:none;margin:0;padding:0;max-width:none}.wm{color:rgba(11,31,46,.07)}@page{@bottom-center{content:"CBC Best · Page " counter(page) " of " counter(pages);font:600 9px Arial,sans-serif;color:#555}}}' +
      '</style></head><body><div class="wm" aria-hidden="true">CBC BEST</div>' +
      '<div class="bar"><span class="tt"></span><div><button type="button" onclick="window.print()">🖨 Save PDF</button><button class="g" type="button" id="ansb" onclick="parent.cbcExam&&parent.cbcExam.answers()" style="display:none">🔑 Answers</button></div><button class="g" type="button" onclick="parent.cbcExam&&parent.cbcExam.close()">✕ Close</button></div>' +
      '<div class="sheet"><div class="top"><div class="brand">' + LOGO + '<div><b>CBC BEST</b><small>cbcbest.netlify.app</small></div></div><div class="badge">' + esc((p.grade || '').toUpperCase()) + '</div></div>' +
      '<div class="tb"><div class="s">' + ser + '</div><div class="l">' + level(n) + '</div><div class="sub">' + esc(p.subject || '') + '</div>' + (terms ? '<div class="term">' + esc(terms) + '</div>' : '') + '</div>' +
      '<div class="meta"><span>Time: ' + esc(d.time || '—') + '</span><span>Total marks: ' + esc(p.totalMarks || '—') + '</span></div>' +
      '<div class="cand"><span>Name:</span><span>Assessment No.:</span><span>Date:</span></div>' +
      '<div class="ins"><h4>Instructions to candidates</h4><ol>' + ins.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' +
      qs + '<div class="end">*** END OF PAPER ***</div>' +
      '<div class="foot"><span>© CBC Best · Original practice paper written in KNEC / KICD style (not an official KNEC paper)</span><span>cbcbest.netlify.app</span></div></div></body></html>';
  }

  var ov = null, ANS = null;
  function close() { if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; } }
  function view(p, onAnswers) {
    close();
    ov = document.createElement('div'); ov.id = 'cbcExamView';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', p.title);
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#e9edf0;display:flex;flex-direction:column';
    var f = document.createElement('iframe'); f.title = p.title; f.style.cssText = 'border:0;flex:1;width:100%;background:#e9edf0'; f.srcdoc = html(p);
    ov.appendChild(f);
    ANS = typeof onAnswers === 'function' ? function () { onAnswers(p); } : null;
    if (ANS) f.onload = function () { try { f.contentDocument.getElementById('ansb').style.display = ''; } catch (e) {} };
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.cbcExam = { html: html, view: view, close: close, answers: function () { if (ANS) ANS(); } };
})();
