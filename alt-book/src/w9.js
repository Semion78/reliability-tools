/* Chapter 9 interactive elements */
W.stages = r => {
  head(r, 'DFMEA and validation plan, stage by stage', 'Step through the program. At every stage the plan follows the DFMEA.');
  const St = [['Initiation', 'Concept; specific features not yet defined', 'Captures all potential failure modes at the function level, naturally broad', 'Its general outline is derived from the broad failure modes'],
  ['Design iteration', 'Features being developed and changed', 'Kept current — details added as features appear, changed as the design changes', 'Detailed planning begins, following the DFMEA\'s evolving detail'],
  ['Design validation', 'Nearly complete', 'Reflects all design details and their failure modes; changes are mostly closures of recommended actions', 'Reflects checks on all the key assumptions in the DFMEA'],
  ['Production validation', 'Frozen; production process being proven', 'Reflects minor changes made to improve or correct production problems', 'Validation reflects checks on those changes'],
  ['Production run', 'In production', 'Still updated for production-driven changes — critical because this DFMEA seeds the next project', 'Validation reflects checks on those changes']];
  const grid = el('div', { class: 'pd', style: 'grid-template-columns:1fr 1.2fr 1.2fr' });
  const chips = St.map((s, i) => el('button', { class: 'chip', onclick: () => { chips.forEach(c => c.classList.remove('on')); chips[i].classList.add('on'); grid.replaceChildren(...[['State of the design', s[1], 'var(--mute)'], ['What the DFMEA does', s[2], 'var(--amber)'], ['→ What the validation plan does', s[3], 'var(--teal)']].map(([h, t, col]) => el('div', { class: 'bx', style: 'border-top:3px solid ' + col }, el('h5', {}, h), t))); } }, (i + 1) + ' · ' + s[0]));
  r.append(el('div', { class: 'chips' }, chips), grid); chips[0].click();
};
W.cost = r => {
  head(r, 'What keeping a DFMEA coupled to the design costs', 'Meetings per year × hours × people × years.');
  const st = el('div', { class: 'stats' }); let m, h, p, y, x;
  const up = () => { const core = m.v * h.v * p.v * y.v, extra = m.v * h.v * x.v * y.v; setStats(st, [[num(Math.round(core)), 'person-hours, core team'], [num(Math.round(core + extra)), 'person-hours including specialists called in', 'r'], [num(Math.round(m.v * y.v)), 'meetings over the program', 't'], [(core / (y.v * 1800 * p.v) * 100).toFixed(1) + '%', 'of each core member\'s working time (at 1,800 h a year)', 't']]); };
  m = slider('Meetings per year', 6, 52, 1, 26, v => String(v), up); h = slider('Hours per meeting', 1, 8, 0.5, 4, v => v + ' h', up); p = slider('Permanent members', 3, 15, 1, 8, v => String(v), up); y = slider('Program length', 0.5, 3, 0.5, 2, v => v + ' years', up); x = slider('Specialists called in, average per meeting', 0, 10, 1, 0, v => String(v), up);
  const set = (...v) => () => { [m, h, p, y, x].forEach((s, i) => s.set(v[i])); up(); };
  const pb = presetBar([['Porter\'s program: 26 × 4 × 8 × 2', set(26, 4, 8, 2, 0)], ['With 7 specialists at each meeting', set(26, 4, 8, 2, 7)], ['Tighter scope, smaller core team', set(26, 3, 5, 2, 2)]]);
  r.append(pb, m.el, h.el, p.el, y.el, x.el, st); pb.pick(0);
};
W.patterns = r => {
  head(r, 'Coupled or decoupled — four ways a DFMEA can track a design', 'Schematic. The gap between the two curves is design that was decided without failure-mode analysis.');
  const c = el('div', {}), st = el('div', { class: 'stats' }), out = el('div', { class: 'out' });
  const ch = lineChart(c, { xlab: 'Program month', ylab: 'Share complete', h: 270, yfmt: v => (100 * v).toFixed(0) + '%' });
  const d = t => Math.min(1, t / 20), lin = (t, a, b, ya, yb) => ya + (yb - ya) * Math.min(1, Math.max(0, (t - a) / (b - a)));
  const K = [['Kept coupled', t => d(t) * 0.97, 'The DFMEA moves with the design for the whole program. This is what the 1,664 hours buy.'],
  ['Photocopy and forget', t => 0.12, 'Copied from a previous project, so the document looks complete on day one and passes audit — but almost none of it is about this design. Its new interfaces, materials and duty cycle are invisible to it.'],
  ['Strong start and revival', t => t <= 3 ? d(t) * 0.97 : t < 21 ? d(3) * 0.97 : lin(t, 21, 23.5, d(3) * 0.97, 0.92), 'A real concept-stage DFMEA, then months of design change with no failure-mode analysis, then a reconstruction at the end. The test plan derived in month one is executed against a design that changed under it.'],
  ['End game scramble', t => lin(t, 21, 24, 0, 0.92), 'Nothing until the quality submission is due, then eighteen months of design history written up in weeks. A record, not an instrument: it never influenced the design or the test plan.']];
  const show = i => () => {
    const T = []; for (let t = 0; t <= 24.001; t += 0.25) T.push(t);
    let blind = 0; for (let j = 1; j < T.length; j++) if (K[i][1](T[j]) < d(T[j]) - 0.04) blind += d(T[j]) - d(T[j - 1]);
    ch.draw({ x: [0, 24], y: [0, 1.05], series: [{ name: 'Design decided', color: 'var(--rose)', pts: T.map(t => [t, d(t)]), fill: true }, { name: 'DFMEA analysis of this design', color: 'var(--teal)', pts: T.map(t => [t, K[i][1](t)]), fill: true, width: 3 }], vlines: [{ x: 20, label: 'design freeze', color: 'var(--mute)' }] });
    setStats(st, [[(100 * blind).toFixed(0) + '%', 'of design decisions made without failure-mode analysis', blind > 0.05 ? 'r' : 't'], [i === 0 ? 'Yes' : i === 2 ? 'Outline only' : 'No', 'DFMEA could shape the validation plan while it was being written', i === 0 ? 't' : 'r'], ['Yes', 'a document exists and passes audit at submission']]);
    out.innerHTML = `<b>${K[i][0]}.</b> ${K[i][2]}`;
  };
  const pb = presetBar(K.map((k, i) => [k[0], show(i)]), 'Pattern:');
  r.append(pb, c, st, out); pb.pick(0);
};
W.pumptl = r => {
  head(r, 'Infusion-pump program — what the DFMEA held, and what it added to the test plan', 'Tap a stage.');
  const T = [['Initiation', 'months 0–2', 'Nine function-level failure modes across four functions; no part numbers. Six repeating mechanisms listed: mechanical wear, thermal excursion, fluid ingress, electrical transient, software fault, user error.', ['Delivery-accuracy test under the full duty cycle', 'Free-flow protection test', 'Alarm-response verification: false negatives and false positives', 'Settings-entry robustness test', 'Fluid-path integrity test'], 5],
  ['Design iteration', 'months 3–10', 'Function-level modes acquire causes: tubing-set creep, motor step loss under back-pressure, stepper driver fault, downstream occlusion. Every duty-cycle assumption is registered as a line item.', ['Tubing-set creep durability test at the peristaltic interface', 'Delivered-volume verification independent of occlusion sensing (design action)'], 6],
  ['Design validation', 'months 11–14', 'Mostly closures. The audit asks: does the plan check every key assumption in the DFMEA? Two gaps appear.', ['Back-pressure sweep (assumption had a line item but no test)', 'False-positive rate criterion for nuisance alarms'], 8],
  ['Production', 'month 15 onward', 'Minor updates as production problems are corrected: a tubing-set supplier change, a firmware revision. Findings and field returns go into the generic infusion-pump FMEA.', ['A validation check for each production-driven change', 'Next program\'s month-one table starts with this program\'s month-eight lessons'], 8]];
  const out = el('div', { class: 'out' }), list = el('div', { class: 'chips' }), st = el('div', { class: 'stats' });
  const cards = T.map((t, i) => el('div', { class: 'card', onclick: () => { cards.forEach(c => c.classList.remove('on')); cards[i].classList.add('on'); out.innerHTML = `<b>${t[0]} (${t[1]}) — the DFMEA:</b> ${t[2]}`; list.replaceChildren(...t[3].map(x => el('span', { class: 'chip ok', style: 'cursor:default' }, '+ ' + x))); setStats(st, [[String(t[4]), 'named tests and criteria in the validation plan so far', 't'], [i === 0 ? '0' : 'many', 'part numbers in the DFMEA at this stage'], ['Highest', 'severity of over-infusion, free flow and failure to alarm — fixed since month one', 'r']]); } }, el('div', { class: 'n' }, t[1]), el('h4', {}, t[0])));
  r.append(el('div', { class: 'cards' }, cards), out, el('div', { class: 'wh' }, 'Added to the validation plan at this stage:'), list, st); cards[0].click();
};
