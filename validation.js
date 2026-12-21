// Renders the validation cases of one kind ('stress' or 'rosette') and lets the user load a case into the calculator.
function renderValidation(id, kind, loader) {
  const f = (v, d = 4) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d);
  const inputText = c => { const i = c.inputs;
    return c.kind === 'stress' ? `σx = ${i.sx}, σy = ${i.sy}, τxy = ${i.txy} MPa;  plane angle θ = ${i.th}°`
      : `${i.type === 'rect' ? 'Rectangular 0°/45°/90°' : 'Delta 0°/60°/120°'} gauges: ${i.e1}, ${i.e2}, ${i.e3} µε;  E = ${i.E} GPa, ν = ${i.nu}`; };
  const list = CASES.filter(c => c.kind === kind);
  let total = 0, passed = 0, html = '';
  for (const c of list) {
    const rows = runCase(c), ok = rows.every(r => r.pass);
    total += rows.length; passed += rows.filter(r => r.pass).length;
    html += `<div class="box vc"><div class="row"><h3>${c.id}. ${c.title} <span class="${ok ? 'ok' : 'bad'}">${ok ? 'PASS' : 'FAIL'}</span></h3>
    <button data-case="${c.id}">Load into calculator</button></div>
    <p class="note">Source: ${c.source}</p><p class="note"><b>Inputs:</b> ${inputText(c)}</p>
    <div class="tbl"><table class="vt"><tr><th>Quantity</th><th>Expected (hand)</th><th>Computed (app)</th><th>Difference</th><th>Tolerance</th><th>Result</th></tr>
    ${rows.map(r => `<tr><td>${r.label} (${r.unit})</td><td>${f(r.exp)}</td><td>${f(r.got)}</td><td>${f(r.got - r.exp)}</td><td>±${r.tol}</td><td class="${r.pass ? 'ok' : 'bad'}">${r.pass ? 'Pass' : 'Fail'}</td></tr>`).join('')}</table></div>
    <details><summary>Hand calculation</summary><ul>${c.working.map(w => `<li>${w}</li>`).join('')}</ul></details></div>`;
  }
  document.getElementById(id).innerHTML = html;
  const s = document.getElementById('vsum');
  s.textContent = `${passed} of ${total} checks passed across ${list.length} cases.`; s.className = 'vsum ' + (passed === total ? 'ok' : 'bad');
  document.getElementById(id).querySelectorAll('button[data-case]').forEach(b => b.onclick = () => loader(list.find(c => c.id === b.dataset.case).inputs));
}
