/* Chapter 5 interactive elements */
W.units = r => {
  head(r, 'State life in the unit that actually does the damage', 'Tap a product.');
  const U = [['Switch', 'Switch reversals, and the frequency at which they occur', 'O\'Connor & Kleyner'], ['Sequence valve', 'Sequencing operations and their frequency', 'O\'Connor & Kleyner'], ['Data recorder', 'Operating cycles on record, playback, and switch on/off', 'O\'Connor & Kleyner'], ['Washing machine motor', 'Wash cycles, not operating hours', 'this chapter'], ['Relay', 'Switching operations', 'this chapter'], ['Gearbox', 'Output-shaft revolutions (wear) or load-reversal cycles (fatigue), depending on the governing mechanism', 'Chapter 4\'s gearbox']];
  const out = el('div', { class: 'out' });
  const cards = U.map((u, i) => el('div', { class: 'card', onclick: () => { cards.forEach(c => c.classList.remove('on')); cards[i].classList.add('on'); out.innerHTML = `<b>${u[0]}:</b> ${u[1]}. <span style="color:var(--mute)">Example from ${u[2]}.</span><br>A number of hours with no operating cycle attached is a placeholder that looks like a specification.`; } }, el('div', { class: 'n' }, 'Product'), el('h4', {}, u[0])));
  r.append(el('div', { class: 'cards', style: 'grid-template-columns:repeat(auto-fit,minmax(140px,1fr))' }, cards), out); cards[3].click();
};
const WM = { mu: 1.12, sg: 0.243, b: 1.69, eta: 6.67, g: 3.2 };
const wbF = (x, p) => x <= p.g ? 0 : 1 - Math.exp(-Math.pow((x - p.g) / p.eta, p.b));
const lnPdf = (x, mu, sg) => Math.exp(-Math.pow(Math.log(x) - mu, 2) / (2 * sg * sg)) / (x * sg * Math.sqrt(2 * Math.PI));
W.survey = r => {
  head(r, 'Who loads how much — and what that load does to the motor', 'Bars: survey share of users at each maximum load. Curve: share of motors failed by 100 cycles (the fitted Weibull, which reproduces the chapter\'s load-life table). Drag the test load.');
  const S = [[2, 4], [3, 42], [4, 40], [5, 12], [6, 1.7]], c = el('div', {}), st = el('div', { class: 'stats' });
  const ch = lineChart(c, { xlab: 'Maximum load, kg', ylab: 'Percent', yfmt: v => v.toFixed(0) + '%', h: 300, xfmt: v => v + ' kg' });
  const bars = S.map(([k, p]) => ({ name: 'Users at ' + k + ' kg', color: 'var(--teal)', pts: [[k - 0.3, 0], [k - 0.3, p], [k + 0.3, p], [k + 0.3, 0]], fill: true, width: 1.5, noTip: true }));
  const curve = []; for (let x = 2; x <= 9.01; x += 0.1) curve.push([x, 100 * wbF(x, WM)]);
  let s;
  const up = () => {
    const L = s.v, above = S.filter(q => q[0] > L).reduce((a, q) => a + q[1], 0), f = 100 * wbF(L, WM), f6 = 100 * wbF(6, WM);
    ch.draw({ x: [1.5, 9.5], y: [0, 60], series: [...bars, { name: 'Failed by 100 cycles', color: 'var(--amber)', pts: curve, width: 3 }], vlines: [{ x: L, label: 'test load ' + L + ' kg', color: 'var(--rose)' }], marks: [[4, 2.73], [5, 10.32], [6, 20.6], [7, 32], [9, 54.6]].map(([x, y]) => ({ x, y, color: 'var(--amber)' })) });
    setStats(st, [[f.toFixed(1) + '%', `failed by 100 cycles at the ${L} kg test load`], [above.toFixed(0) + '%', 'of surveyed users load more than the test did', 'r'], [f > 0.05 ? '× ' + (f6 / f).toFixed(1) : 'none seen', 'failure rate at the 6 kg rated maximum versus the test load', 't']]);
  };
  s = slider('Single test load', 2, 6, 1, 4, v => v + ' kg', up);
  const pb = presetBar([['"Typical" load, 4 kg', () => { s.set(4); up(); }], ['Modal load, 3 kg', () => { s.set(3); up(); }], ['Rated maximum, 6 kg', () => { s.set(6); up(); }]]);
  r.append(pb, s.el, c, st); pb.pick(0);
};
W.interference = r => {
  head(r, 'Load–strength interference — the washing machine motor', 'Load: lognormal from the customer survey. Strength: three-parameter Weibull from the fatigue tests. A unit fails when its load exceeds its strength.');
  const c = el('div', {}), st = el('div', { class: 'stats' }), out = el('div', { class: 'out' }, 'Press the button to simulate 10,000 units.');
  const ch = lineChart(c, { xlab: 'Load / strength, kg', ylab: 'Probability density', yfmt: v => v.toFixed(2), h: 280 });
  let mu, sg, eta, last = null;
  const P = () => ({ mu: mu.v, sg: sg.v, b: WM.b, eta: eta.v, g: WM.g });
  const calc = p => { let a = 0; const dx = 0.005; for (let x = 0.5; x < 15; x += dx) a += lnPdf(x + dx / 2, p.mu, p.sg) * wbF(x + dx / 2, p) * dx; return a; };
  const up = () => {
    const p = P(), L = [], Sx = [];
    for (let x = 0.5; x <= 14; x += 0.05) { L.push([x, lnPdf(x, p.mu, p.sg)]); const z = (x - p.g) / p.eta; Sx.push([x, z <= 0 ? 0 : p.b / p.eta * Math.pow(z, p.b - 1) * Math.exp(-Math.pow(z, p.b))]); }
    ch.draw({ x: [0, 14], y: [0, 0.6], series: [{ name: 'Customer load', color: 'var(--teal)', pts: L, fill: true }, { name: 'Motor strength', color: 'var(--amber)', pts: Sx, fill: true }] });
    const f = calc(p);
    setStats(st, [[(100 * f).toFixed(2) + '%', 'expected to fail: P(load > strength), by integration', 'r'], [Math.exp(p.mu).toFixed(2) + ' kg', 'median customer load', 't'], [(p.g + p.eta * Math.pow(Math.log(2), 1 / p.b)).toFixed(1) + ' kg', 'median motor strength']]);
    out.textContent = 'Press the button to simulate 10,000 units.';
  };
  const mc = () => {
    const p = P(); let fail = 0; const n = 10000;
    for (let i = 0; i < n; i++) { const u1 = Math.random() || 1e-12, u2 = Math.random(), z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); const load = Math.exp(p.mu + p.sg * z), str = p.g + p.eta * Math.pow(-Math.log(Math.random() || 1e-12), 1 / p.b); if (load > str) fail++; }
    out.innerHTML = `Monte Carlo run: <b>${fail}</b> of 10,000 simulated units had load above strength — <b>${(fail / 100).toFixed(2)}%</b>. Each run differs slightly; that scatter is the sampling error of a 10,000-unit simulation.`;
  };
  mu = slider('Median customer load', 2.5, 5, 0.01, 3.06, v => v.toFixed(2) + ' kg', up); mu = { el: mu.el, get v() { return Math.log(+mu.el.querySelector('input').value); }, set(v) { const i = mu.el.querySelector('input'); i.value = v; i.dispatchEvent(new Event('input')); } };
  sg = slider('Spread of customer load (σ)', 0.1, 0.5, 0.001, 0.243, v => v.toFixed(3), up);
  eta = slider('Motor strength scale (η)', 4, 12, 0.01, 6.67, v => v.toFixed(2), up);
  const set = (a, b, c2) => () => { sg.set(b); eta.set(c2); mu.set(a); };
  const pb = presetBar([['Chapter values (≈ 1.2%)', set(3.06, 0.243, 6.67)], ['Heavier-loading market', set(3.7, 0.243, 6.67)], ['Wider spread of users', set(3.06, 0.38, 6.67)], ['Stronger motor', set(3.06, 0.243, 9.5)]]);
  r.append(pb, mu.el, sg.el, eta.el, c, st, el('div', { class: 'row' }, el('button', { class: 'btn amber', onclick: mc }, 'Run 10,000-unit Monte Carlo')), out); pb.pick(0);
};
