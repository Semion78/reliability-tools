/* Chapter 6 interactive elements */
W.hvac = r => {
  head(r, 'HVAC actuator — from measured life to test plan', 'Mileage by measured vibration condition, then the arithmetic of the test plan. Change any input.');
  const b = el('div', {}), st = el('div', { class: 'stats' });
  barChart(b, [['PSD A', 100000], ['PSD B', 30000], ['PSD C', 19500], ['PSD D — harshest, 40–45 mph', 500]].map(([l, v], i) => ({ label: l, value: v, color: i === 3 ? 'var(--rose)' : 'var(--teal)', text: num(v) + ' miles · ' + (v / 1500).toFixed(1) + '%' })));
  let a, y, h, ax, lv;
  const up = () => {
    const tot = a.v * y.v, life = h.v * ax.v, rate = tot / life;
    setStats(st, [[num(tot), 'control adjustments over the vehicle life'], [life + ' h', `shaker time for one life (${ax.v} axis × ${h.v} h)`, 't'], [rate.toFixed(0) + ' / h', 'adjustments per test hour'], [(3600 / rate).toFixed(0) + ' s', 'between adjustments', 't'], [life * lv.v + ' h', `per test article at ${lv.v} lives`, 'r']]);
  };
  a = slider('Adjustments per year', 100, 2000, 10, 430, v => String(v), up); y = slider('Design life', 5, 20, 1, 15, v => v + ' years', up);
  h = slider('Hours per axis for one life', 4, 24, 1, 12, v => v + ' h', up); ax = slider('Axes run in sequence', 1, 3, 1, 3, v => String(v), up); lv = slider('Lives per part', 1, 4, 1, 3, v => String(v), up);
  const set = (...v) => () => { [a, y, h, ax, lv].forEach((s, i) => s.set(v[i])); up(); };
  const pb = presetBar([['Chapter plan: 3 parts × 3 lives', set(430, 15, 12, 3, 3)], ['12 parts × 1 life', set(430, 15, 12, 3, 1)], ['Heavy user, 1,200 adjustments a year', set(1200, 15, 12, 3, 3)]]);
  r.append(b, el('div', { class: 'wh', style: 'margin-top:10px' }, 'The plan tests against PSD D alone — 0.3% of the mileage — on the assumption that it carries most of the fatigue damage.'), pb, a.el, y.el, h.el, ax.el, lv.el, st); pb.pick(0);
};
W.sources = r => {
  head(r, 'Five data sources, five built-in assumptions', 'Tap a source.');
  const D = [['Instrumented field campaign', 'What stress does the product actually see? Multi-channel: three-axis vibration, thermal, electrical or mechanical load.', 'Only the platforms, routes and climates the instrumented units happened to experience.'],
  ['Road-load data acquisition', 'What is the composite spectrum across conditions? Each measured condition carries a repeat count (Belgian block × 1,800, cross-country × 806, engine vibration 2,000 h).', 'The repeat counts are the duty cycle; drop them and every condition is weighted equally.'],
  ['Customer survey', 'How often, and by which customers, is the product used this way? Useful early, before instrumented data exists.', 'Self-report bias.'],
  ['Telematics / IoT logging', 'Continuous first-party usage data at fleet scale, without a dedicated campaign.', 'Only what the product was built to log.'],
  ['Warranty and field returns', 'What actually failed, when, and under what recorded conditions.', 'Drawn only from units that failed: describes the failure tail, not the whole usage population.']];
  const out = el('div', { class: 'out' });
  const cards = D.map((d, i) => el('div', { class: 'card', onclick: () => { cards.forEach(c => c.classList.remove('on')); cards[i].classList.add('on'); out.innerHTML = `<b>${d[0]}.</b> ${d[1]}<br><span class="warn">Built-in limit:</span> ${d[2]}`; } }, el('div', { class: 'n' }, i < 2 ? 'What stress' : 'How often, by whom'), el('h4', {}, d[0])));
  r.append(el('div', { class: 'cards' }, cards), out); cards[0].click();
};
function reversals(sig) { const r = [sig[0]]; for (let i = 1; i < sig.length; i++) { const n = r.length; if (n >= 2 && (r[n - 1] - r[n - 2]) * (sig[i] - r[n - 1]) >= 0) r[n - 1] = sig[i]; else if (sig[i] !== r[n - 1]) r.push(sig[i]); } return r; }
function rainflow(rv) { const s = [], out = []; for (const p of rv) { s.push(p); while (s.length >= 3) { const X = Math.abs(s[s.length - 1] - s[s.length - 2]), Y = Math.abs(s[s.length - 2] - s[s.length - 3]); if (X < Y) break; if (s.length === 3) { out.push([Y, 0.5]); s.shift(); } else { out.push([Y, 1]); const t = s.pop(); s.pop(); s.pop(); s.push(t); } } } for (let i = 0; i + 1 < s.length; i++) out.push([Math.abs(s[i + 1] - s[i]), 0.5]); return out; }
W.rainflow = r => {
  head(r, 'Rainflow counting versus simple range counting — same signal, different damage', 'Damage is summed as cycles × range raised to the S-N exponent (Miner\'s rule on a power-law S-N curve). Illustrative signals.');
  const c = el('div', {}), bars = el('div', {}), st = el('div', { class: 'stats' }), out = el('div', { class: 'out' });
  const ch = lineChart(c, { xlab: 'Time', ylab: 'Load', h: 240, yfmt: v => v.toFixed(0) });
  let kind = 0, m;
  const gen = k => { const s = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const ph = [rnd() * 6, rnd() * 6, rnd() * 6, rnd() * 6]; for (let i = 0; i <= 600; i++) { const t = i / 600; s.push(k === 0 ? 100 * Math.sin(2 * Math.PI * 3 * t) + 12 * Math.sin(2 * Math.PI * 45 * t) : k === 1 ? 60 * Math.sin(2 * Math.PI * 2 * t + ph[0]) + 35 * Math.sin(2 * Math.PI * 7.3 * t + ph[1]) + 22 * Math.sin(2 * Math.PI * 19 * t + ph[2]) + 10 * Math.sin(2 * Math.PI * 41 * t + ph[3]) : 100 * Math.sin(2 * Math.PI * 8 * t)); } return s; };
  const up = () => {
    const sig = gen(kind), rv = reversals(sig), rf = rainflow(rv), rc = []; for (let i = 0; i + 1 < rv.length; i++) rc.push([Math.abs(rv[i + 1] - rv[i]), 0.5]);
    const dmg = a => a.reduce((x, q) => x + q[1] * Math.pow(q[0], m.v), 0), mx = Math.max(...rf.map(q => q[0]));
    const bin = a => { const b = [0, 0, 0]; a.forEach(q => b[Math.min(2, Math.floor(3 * q[0] / (mx * 1.0001)))] += q[1]); return b; };
    const b1 = bin(rf), b2 = bin(rc), d1 = dmg(rf), d2 = dmg(rc);
    ch.draw({ x: [0, 600], y: [-140, 140], xticks: [], series: [{ name: 'Load', color: 'var(--teal)', pts: sig.map((v, i) => [i, v]), width: 1.5 }] });
    barChart(bars, ['Small', 'Medium', 'Large'].flatMap((n, i) => [{ label: n + ' cycles — rainflow', value: b1[i], color: 'var(--amber)', text: b1[i] + ' cycles' }, { label: n + ' cycles — range count', value: b2[i], color: 'var(--mute)', text: b2[i] + ' cycles' }]));
    setStats(st, [[String(rv.length), 'load reversals in the signal'], ['100%', 'damage by rainflow counting (reference)', 't'], [(100 * d2 / d1).toFixed(d2 / d1 < 0.1 ? 1 : 0) + '%', 'damage by simple range counting', d2 / d1 < 0.95 ? 'r' : 't'], ['× ' + (d1 / d2).toFixed(d1 / d2 < 10 ? 1 : 0), 'how much longer range counting says the part will last']]);
    out.innerHTML = d2 / d1 > 0.99 ? 'Constant amplitude: every reversal is a full large cycle, so the two methods agree. The choice of counting method only matters for irregular signals — which is every real field signal.' : `Range counting only measures peak-to-next-valley steps, so the ripple breaks each large swing into small pieces and the large closed cycles vanish from its count (large bin: <b>${b2[2]}</b> versus <b>${b1[2]}</b> by rainflow). With damage rising as range to the power ${m.v}, it reports only <b class="warn">${(100 * d2 / d1).toFixed(d2 / d1 < 0.1 ? 1 : 0)}%</b> of the rainflow damage from the same measurement.`;
  };
  m = slider('S-N exponent (how steeply damage rises with range)', 3, 10, 0.5, 5, v => v.toFixed(1), up);
  const pb = presetBar([['Large swings with ripple', () => { kind = 0; up(); }], ['Random road signal', () => { kind = 1; up(); }], ['Constant amplitude', () => { kind = 2; up(); }]]);
  r.append(pb, m.el, c, bars, st, out); pb.pick(0);
};
W.equiv = r => {
  head(r, 'Damage-equivalence calculator — the two claims in this example', 'Stated ratios from the chapter; both can be changed. A ratio is a claim to be verified, not a property of the test.');
  const st = el('div', { class: 'stats' });
  let s, c, k;
  const up = () => setStats(st, [[num(s.v / c.v, 3) + ' h', `shaker time at ${c.v}:1 compression`, 't'], [num(s.v * k.v), `block cycles at ${num(k.v)} per service hour`], [num(s.v) + ' h', 'service exposure represented', 'r']]);
  s = slider('Service hours to represent', 500, 20000, 500, 4000, v => num(v) + ' h', up); c = slider('PSD compression ratio', 20, 500, 10, 200, v => v + ' : 1', up); k = slider('Block cycles per service hour', 500, 6000, 100, 3000, v => num(v), up);
  const set = (a, b, d) => () => { s.set(a); c.set(b); k.set(d); up(); };
  const pb = presetBar([['Chapter claims: 4,000 h', set(4000, 200, 3000)], ['A 10,000-hour service life', set(10000, 200, 3000)], ['Gentler acceleration, 50:1', set(4000, 50, 3000)]]);
  r.append(pb, s.el, c.el, k.el, st); pb.pick(0);
};
