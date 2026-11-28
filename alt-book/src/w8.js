/* Chapter 8 interactive elements */
W.effective = r => {
  head(r, 'Mission profile → one effective constant stress', 'Illustrative six-level profiles. The effective stress is the single chamber setting that produces the same total degradation as the whole table.');
  const KB = 8.617e-5, bars = el('div', {}), st = el('div', { class: 'stats' }), out = el('div', { class: 'out' }), slot = el('div', {});
  const P = [{ name: 'Thermal profile, Arrhenius model', unit: '°C', lv: [25, 40, 55, 70, 85, 105], f: [0.30, 0.30, 0.20, 0.10, 0.05, 0.05], par: ['Activation energy', 0.3, 1.2, 0.05, 0.7, v => v.toFixed(2) + ' eV'] },
  { name: 'Voltage profile, power-law model', unit: 'V', lv: [3.0, 3.3, 3.6, 4.0, 4.5, 5.0], f: [0.20, 0.40, 0.20, 0.10, 0.07, 0.03], par: ['Power-law exponent n', 1, 40, 1, 20, v => String(v)] }];
  let k = 0, s;
  const up = () => {
    const p = P[k], a = s.v, rate = p.lv.map(x => k === 0 ? Math.exp(-a / (KB * (x + 273.15))) : Math.pow(x, a)), w = rate.map((q, i) => q * p.f[i]), tot = w.reduce((x, y) => x + y, 0);
    const eff = k === 0 ? -a / (KB * Math.log(tot)) - 273.15 : Math.pow(tot, 1 / a), mean = p.lv.reduce((x, y, i) => x + y * p.f[i], 0), top = w.indexOf(Math.max(...w));
    barChart(bars, p.lv.flatMap((x, i) => [{ label: x + ' ' + p.unit + ' — share of life', value: 100 * p.f[i], color: 'var(--teal)', text: (100 * p.f[i]).toFixed(0) + '%' }, { label: x + ' ' + p.unit + ' — share of damage', value: 100 * w[i] / tot, color: 'var(--amber)', text: (100 * w[i] / tot).toFixed(1) + '%' }]), { max: 100 });
    setStats(st, [[eff.toFixed(k ? 2 : 1) + ' ' + p.unit, 'effective constant stress'], [mean.toFixed(k ? 2 : 1) + ' ' + p.unit, 'simple time-weighted average', 't'], [(100 * w[top] / tot).toFixed(0) + '%', `of the damage comes from ${p.lv[top]} ${p.unit}, which is ${(100 * p.f[top]).toFixed(0)}% of the life`, 'r']]);
    out.innerHTML = k === 0 ? 'Arrhenius form: the effective temperature satisfies exp(−E<sub>a</sub>/kT<sub>eff</sub>) = Σ f<sub>i</sub> · exp(−E<sub>a</sub>/kT<sub>i</sub>) — a duty-cycle-weighted log-sum of exponentials. Testing at the time-weighted average instead would understate the degradation.' : 'Power-law form: S<sub>eff</sub> = (Σ f<sub>i</sub> · S<sub>i</sub><sup>n</sup>)<sup>1/n</sup> — a duty-cycle-weighted power mean. The larger n is, the closer the effective stress sits to the highest level in the table.';
  };
  const load = i => () => { k = i; const q = P[i].par; s = slider(q[0], q[1], q[2], q[3], q[4], q[5], up); slot.replaceChildren(s.el); up(); };
  const pb = presetBar([[P[0].name, load(0)], [P[1].name, load(1)]]);
  r.append(pb, slot, bars, st, out); pb.pick(0);
};
W.resonance = r => {
  head(r, 'Highest energy is not the same as most damaging', 'Two road conditions and one part. Move the part\'s natural frequency. Illustrative levels; damage taken as exposure × response to the sixth power.');
  const c = el('div', {}), bars = el('div', {}), out = el('div', { class: 'out' });
  const ch = lineChart(c, { xlog: true, xlab: 'Frequency, Hz', ylab: 'Response amplification', h: 280, xfmt: v => String(v), yfmt: v => v.toFixed(0) + '×' });
  const B = { lo: 10, hi: 60, psd: 0.01, miles: 30000 }, D = { lo: 80, hi: 300, psd: 0.05, miles: 500 }, z = 0.05; let fn;
  const T2 = (f, n) => { const q = f / n, a = Math.pow(2 * z * q, 2); return (1 + a) / (Math.pow(1 - q * q, 2) + a); };
  const varr = (b, n) => { let s2 = 0; for (let f = b.lo; f < b.hi; f += 0.25) s2 += b.psd * T2(f + 0.125, n) * 0.25; return s2; };
  const up = () => {
    const n = fn.v, pts = []; for (let e = Math.log10(5); e <= Math.log10(500); e += 0.004) { const f = Math.pow(10, e); pts.push([f, Math.sqrt(T2(f, n))]); }
    ch.draw({ x: [5, 500], y: [0, 11], xticks: [5, 10, 20, 50, 100, 200, 500].map(v => [v, String(v)]), series: [{ name: 'Part response', color: 'var(--amber)', pts }], bands: [{ x0: B.lo, x1: B.hi, color: 'var(--teal)', label: 'lower-energy · 30,000 mi' }, { x0: D.lo, x1: D.hi, color: 'var(--rose)', label: 'higher-energy · 500 mi' }], vlines: [{ x: n, label: 'fₙ = ' + n + ' Hz' }] });
    const dB = B.miles * Math.pow(varr(B, n), 3), dD = D.miles * Math.pow(varr(D, n), 3), t = dB + dD;
    barChart(bars, [{ label: 'Lower-energy condition (10–60 Hz)', value: 100 * dB / t, color: 'var(--teal)', text: (100 * dB / t).toFixed(1) + '% of damage' }, { label: 'Higher-energy condition (80–300 Hz)', value: 100 * dD / t, color: 'var(--rose)', text: (100 * dD / t).toFixed(1) + '% of damage' }], { max: 100 });
    out.innerHTML = dB > dD ? `With the resonance at <b>${n} Hz</b>, the lower-energy condition dominates. A test built only on the highest-energy PSD would <b class="warn">pass a part that fails in service</b> — the blind spot of the worst-case-axis shortcut.` : `With the resonance at <b>${n} Hz</b>, the higher-energy condition dominates, and the worst-case shortcut is <b class="good">safe for this part</b>.`;
  };
  fn = slider('Natural frequency of the part', 15, 300, 1, 40, v => v + ' Hz', up);
  const pb = presetBar([['Resonance at 40 Hz', () => { fn.set(40); up(); }], ['Resonance at 150 Hz', () => { fn.set(150); up(); }], ['Resonance between the bands, 70 Hz', () => { fn.set(70); up(); }]]);
  r.append(pb, fn.el, c, bars, out, el('div', { class: 'note' }, 'Input energy: lower-energy band 0.01 g²/Hz over 50 Hz; higher-energy band 0.05 g²/Hz over 220 Hz — about twenty times more energy, driven for one-sixtieth of the distance.')); pb.pick(0);
};
W.samples = r => {
  head(r, 'Parts versus lives — the success-run trade', 'C = 1 − Rᴺ and N₁ / Nₓ = X^β. Hover the curve.');
  const c = el('div', {}), st = el('div', { class: 'stats' }), out = el('div', { class: 'out' });
  const ch = lineChart(c, { xlab: 'Assumed Weibull shape parameter β', ylab: 'Lives each part must survive', h: 260, yfmt: v => v.toFixed(1), xfmt: v => v.toFixed(1) });
  let R, n1, nx, b;
  const up = () => {
    const ratio = n1.v / Math.min(nx.v, n1.v), X = Math.pow(ratio, 1 / b.v), C = 1 - Math.pow(R.v, n1.v), pts = [];
    for (let q = 0.6; q <= 4.001; q += 0.05) pts.push([q, Math.pow(ratio, 1 / q)]);
    ch.draw({ x: [0.5, 4], y: [1, Math.max(4.5, Math.ceil(pts[0][1]))], series: [{ name: 'Lives required', color: 'var(--teal)', pts }], marks: [{ x: b.v, y: X, label: X.toFixed(2) + ' lives' }] });
    setStats(st, [[C.toFixed(2), `confidence that R ≥ ${R.v.toFixed(2)} from ${n1.v} parts × 1 life`], [X.toFixed(2), `lives each of ${Math.min(nx.v, n1.v)} parts must survive for the same R and C`, 't'], [(Math.log(ratio) / Math.log(3) || 0).toFixed(2), 'β at which exactly 3 lives would be equivalent', 'r']]);
    out.innerHTML = `If the true β is <b>lower</b> than ${b.v.toFixed(2)}, this plan is less demanding than it appears. β cannot be verified by a success-run test, so bracket it: at β = 1 the same ${Math.min(nx.v, n1.v)} parts need <b>${ratio.toFixed(1)}</b> lives; at β = 3 they need <b>${Math.pow(ratio, 1 / 3).toFixed(1)}</b>.`;
  };
  R = slider('Reliability to demonstrate', 0.8, 0.99, 0.01, 0.9, v => v.toFixed(2), up); n1 = slider('Parts in the one-life benchmark', 3, 30, 1, 12, v => String(v), up); nx = slider('Parts actually available', 1, 12, 1, 3, v => String(v), up); b = slider('Assumed β', 0.6, 4, 0.01, 1.26, v => v.toFixed(2), up);
  const set = (...v) => () => { [R, n1, nx, b].forEach((s, i) => s.set(v[i])); up(); };
  const pb = presetBar([['Porter: 12 → 3 parts at β = 1.26', set(0.9, 12, 3, 1.26)], ['Exhaust bracket, β = 2', set(0.9, 12, 3, 2)], ['Exhaust bracket, β = 3', set(0.9, 12, 3, 3)], ['Random failures, β = 1', set(0.9, 12, 3, 1)]]);
  r.append(pb, R.el, n1.el, nx.el, b.el, c, st, out); pb.pick(0);
};
W.fds = r => {
  head(r, 'Exhaust bracket — fatigue damage spectrum and shock response spectrum', 'Schematic curves drawn to the shapes the example describes; not measured data.');
  const c = el('div', {}), out = el('div', { class: 'out' }), tg = el('div', { class: 'chips' });
  const ch = lineChart(c, { xlog: true, xlab: 'Candidate resonant frequency, Hz', ylab: 'Relative level', h: 300, xfmt: v => String(v), yfmt: v => v.toFixed(1) });
  const g = (f, c0, s, a) => a * Math.exp(-Math.pow(Math.log(f / c0), 2) / (2 * s * s)), F = []; for (let e = Math.log10(5); e <= Math.log10(500) + 1e-9; e += 0.01) F.push(Math.pow(10, e));
  const cc = f => g(f, 25, 0.45, 1), bb = f => g(f, 150, 0.5, 1.6), srsF = f => 0.9 + g(f, 30, 0.6, 0.5) + g(f, 140, 0.7, 0.9);
  let view = 0, opt = false;
  const up = () => {
    const xt = [5, 10, 20, 50, 100, 200, 500].map(v => [v, String(v)]);
    tg.replaceChildren(el('button', { class: 'chip ' + (opt ? 'on' : ''), onclick: () => { opt = !opt; up(); } }, view === 0 ? (opt ? '✓ ' : '') + 'Show a test built from the Belgian-block PSD only' : (opt ? '✓ ' : '') + 'Notch the test profile near 200 Hz'));
    if (view === 0) {
      const ser = [{ name: 'Cross-country', color: 'var(--teal)', pts: F.map(f => [f, cc(f)]), dash: '5 4', width: 1.8 }, { name: 'Belgian block', color: 'var(--blue)', pts: F.map(f => [f, bb(f)]), dash: '5 4', width: 1.8 }, { name: 'Field FDS (all road classes)', color: 'var(--ink)', pts: F.map(f => [f, cc(f) + bb(f)]), width: 3 }];
      if (opt) ser.push({ name: 'Worst-case-only test', color: 'var(--rose)', pts: F.map(f => [f, bb(f)]), width: 3 });
      ch.draw({ x: [5, 500], y: [0, 2], xticks: xt, series: ser, bands: [{ x0: 15, x1: 40, color: 'var(--amber)', label: 'first bending modes' }] });
      out.innerHTML = opt ? `At 25 Hz the worst-case-only test delivers <b class="warn">${(100 * bb(25) / (cc(25) + bb(25))).toFixed(0)}%</b> of the field damage; at 150 Hz, ${(100 * bb(150) / (cc(150) + bb(150))).toFixed(0)}%. The brackets that cracked in the field sit in the band this test barely exercises.` : 'Cross-country dominates between 15 and 40 Hz; Belgian block dominates above about 60 Hz. A test whose FDS matches the field total is representative wherever the critical bracket\'s resonance turns out to be.';
    } else {
      const bump = f => opt ? 0 : g(f, 200, 0.07, 0.75);
      ch.draw({ x: [5, 500], y: [0, 2.6], xticks: xt, series: [{ name: 'Field SRS (envelope of worst events)', color: 'var(--ink)', pts: F.map(f => [f, srsF(f)]), width: 3 }, { name: 'Accelerated test SRS', color: opt ? 'var(--teal)' : 'var(--rose)', pts: F.map(f => [f, 0.88 * srsF(f) + bump(f)]), width: 2.5 }] });
      out.innerHTML = opt ? 'Notched: the test SRS now stays under the field SRS at every frequency. The price is a small extension of test duration; the gain is that any failure the test produces is one the field could also produce.' : 'Near 200 Hz the accelerated profile\'s peak response <b class="warn">exceeds the field SRS</b> — enough to risk local yielding at a weld toe, a mechanism the field never excited. That is acceleration beyond reason.';
    }
  };
  const pb = presetBar([['Step 1: fatigue damage spectrum', () => { view = 0; opt = false; up(); }], ['Step 3: shock response spectrum check', () => { view = 1; opt = false; up(); }]], 'View:');
  r.append(pb, tg, c, out); pb.pick(0);
};
