/* Chapter 7 interactive elements */
const RUNG = ['', 'var(--teal)', 'var(--blue)', 'var(--amber)', 'var(--rose)', 'var(--rose)'];
W.ladder = r => {
  head(r, 'The escalation ladder — five substitutes for missing data', 'Most trustworthy at the top. Tap a rung.');
  const L = [['Analogous product data', 'Field, warranty or test data from the nearest existing product, weighted by how similar it really is (the knowledge factor ρ).', 'Bertsche: with prior knowledge from earlier models, a B10 = 20,000 h requirement was verified with 5 test units instead of 10.', 'Competitor smartwatch teardown: high transferability for battery and sensor, low for the band interface.'],
  ['Literature and standard spectra', 'What standards and the literature know about the class of loading: standardized eight-stage spectra, rule-type spectra, ISO 16750 classes.', 'Cranes are the textbook rule-type case; ISO 16750 compiles loads from other vehicle concepts.', 'Published body-worn consumer-electronics classes for thermal, humidity and drop — with the skin-contact gap flagged.'],
  ['Physics-based estimation', 'Derive the duty cycle from the usage mechanism, with every assumption visible.', 'ISO 16750-1 annex: two cold starts a day × ten years = 7,300 cycles at ΔT = 70 K.', 'One charge a day → about 1,100 attach/detach cycles; several thousand flex events a day.'],
  ['Structured expert elicitation', 'Independent estimates with rationale, shared anonymously, iterated (Delphi). The output is a range with a stated basis.', 'Four perspectives: design, application, service, manufacturing.', 'Harsh-use fraction: 10–45% in round one, 20–35% after round two.'],
  ['Conservative bound, carried as a risk', 'Take the conservative end of the range and record that you did. A placeholder with a risk attached, not a duty-cycle value.', 'Lives in the DFMEA as "duty-cycle assumption X is non-conservative".', '35% harsh use adopted, with a DFMEA line and a 90-day telemetry action.']];
  const out = el('div', { class: 'out' });
  const rungs = L.map((x, i) => el('div', { class: 'card', style: `border-left:5px solid ${RUNG[i + 1]};margin-left:${i * 14}px`, onclick: () => { rungs.forEach(c => c.classList.remove('on')); rungs[i].classList.add('on'); out.innerHTML = `<b>Rung ${i + 1} — ${x[0]}.</b> ${x[1]}<br><span class="good">Chapter example:</span> ${x[2]}<br><span style="color:var(--amber)">Wearable:</span> ${x[3]}`; } }, el('span', { class: 'n' }, 'Rung ' + (i + 1) + ' '), x[0]));
  r.append(el('div', { style: 'display:grid;gap:6px' }, rungs), out, stats([['10 → 5', 'test units needed once an analogous product\'s history is honestly weighted'], ['ρ = 0', 'knowledge factor meaning no transferability at all', 't']])); rungs[0].click();
};
W.physics = r => {
  head(r, 'A duty cycle from a physical argument', 'Events per day × days per year × years of life.');
  const st = el('div', { class: 'stats' }), out = el('div', { class: 'out' }); let e, y, note = '';
  const up = () => { const n = e.v * 365 * y.v; setStats(st, [[num(Math.round(n)), 'cycles over the life'], [num(Math.round(e.v * 365)), 'cycles per year', 't'], [e.v + ' / day', 'the assumption that has to be written down', 'r']]); out.innerHTML = note; };
  e = slider('Events per day', 0.5, 6, 0.5, 2, v => String(v), () => { note = 'Your own values.'; up(); }); y = slider('Years of life', 1, 15, 1, 10, v => v + ' years', () => { note = 'Your own values.'; up(); });
  const set = (a, b, t) => () => { e.set(a); y.set(b); note = t; up(); };
  const pb = presetBar([['Engine compartment: 2 cold starts a day, 10 years', set(2, 10, '<b>7,300 temperature cycles at ΔT = 70 K.</b> The many small temperature rises are deliberately disregarded, and the standard works out why that is justified.')], ['Wearable: 1 charge a day, 3 years', set(1, 3, '<b>About 1,100 charge cycles</b> — and, because the band comes off to charge, about 1,100 attach/detach and seal thermal cycles in version 0.')], ['Top-up segment: 3 charges a day, 3 years', set(3, 3, 'What the pilot telemetry found for about a fifth of users: <b>three times the cycle count</b>, shallower cycles — a different duty cycle, not a scaled one.')]]);
  r.append(pb, e.el, y.el, st, out); pb.pick(0);
};
W.iso = r => {
  head(r, 'ISO 16750-1 classification by mounting location', 'Tap a group to see the positions the standard distinguishes.');
  const G = [['Engine compartment', ['Body', 'Frame', 'Flexible plenum chamber (not rigidly attached)', 'On or in the engine', 'On or in the transmission or retarder']], ['Passenger compartment', ['Without special requirements', 'Exposed to direct solar radiation', 'Exposed to radiated heat']], ['Luggage / load compartment', ['Its own single class']], ['Exterior and cavities', ['Body', 'Frame', 'Underbody and wheel housing — sprung masses', 'Underbody and wheel housing — unsprung masses', 'Doors', 'Engine-compartment cover', 'Luggage and trunk lids', 'Cavities open to exterior or interior', 'Special compartments, e.g. battery box']]];
  const out = el('div', { class: 'out' }), chips = el('div', { class: 'chips' });
  const cards = G.map((g, i) => el('div', { class: 'card', onclick: () => { cards.forEach(c => c.classList.remove('on')); cards[i].classList.add('on'); chips.replaceChildren(...g[1].map(p => el('span', { class: 'chip ok', style: 'cursor:default' }, p))); out.innerHTML = `<b>${g[0]}:</b> ${g[1].length} position${g[1].length > 1 ? 's' : ''}. Each maps to a code-letter combination across <b>electrical, mechanical, thermal, climatic and chemical</b> loads. Code letter <b>Z</b> marks a level defined separately when the standard combinations do not fit — keep the test method, override the level.`; } }, el('div', { class: 'n' }, '§4.' + (i + 1)), el('h4', {}, g[0])));
  r.append(el('div', { class: 'cards' }, cards), chips, out); cards[0].click();
};
W.delphi = r => {
  head(r, 'Harsh-use fraction — how the estimate narrowed', 'Share of users who will subject the wearable to swimming, showering, manual labor or sports.');
  const svg = S('svg', { viewBox: '0 0 640 190', style: 'width:100%;display:block' }), X = v => 150 + v * 9.4;
  [0, 10, 20, 30, 40, 50].forEach(v => svg.append(S('line', { x1: X(v), x2: X(v), y1: 14, y2: 160, class: 'grid' }), S('text', { x: X(v), y: 178, 'text-anchor': 'middle', class: 'tick' }, v + '%')));
  [['Round 1, independent', 10, 45, 'var(--mute)'], ['Round 2, after sharing', 20, 35, 'var(--teal)']].forEach(([l, a, b, col], i) => svg.append(S('text', { x: 6, y: 42 + i * 38, class: 'tick', style: 'font-size:12px' }, l), S('rect', { x: X(a), y: 28 + i * 38, width: X(b) - X(a), height: 20, rx: 6, fill: col, opacity: .75 }), S('text', { x: X(b) + 6, y: 43 + i * 38, class: 'tick' }, a + '–' + b + '%')));
  [['Version 0 bound', 35, 'var(--rose)', 112], ['Measured, 90 days', 28, 'var(--amber)', 146]].forEach(([l, v, col, yy]) => svg.append(S('text', { x: 6, y: yy + 4, class: 'tick', style: 'font-size:12px' }, l), S('line', { x1: X(v), x2: X(v), y1: 20, y2: yy + 8, stroke: col, 'stroke-width': 2, 'stroke-dasharray': '4 3' }), S('circle', { cx: X(v), cy: yy, r: 7, fill: col }), S('text', { x: X(v) + 12, y: yy + 4, class: 'bandl', fill: col }, v + '%')));
  r.append(svg, stats([['25 points', 'narrowing of the range between rounds (35 → 15 wide)', 't'], ['7 points', 'cost of the conservatism: bound 35% versus measured 28%'], ['inside', 'the measured value fell within the round-two range', 't']]));
};
W.register = r => {
  head(r, 'The assumption register — version 0 and after 90 days of pilot telemetry', 'Switch versions. Colour shows provenance; nothing in the register is allowed to lose its origin.');
  const R = [['Battery charge cycles, 3-yr life', '~1,100 (1/day)', 1, 'Moderate; central', 'Open — charge-frequency risk', 'Two-segment population: nightly, plus ~1/5 of users topping up 2–3× daily (segments from telemetry)', 1, 'Occurrence rating raised; action now "characterize shallow-cycle aging"'],
  ['Band attach/detach cycles', '~1,100', 3, 'Moderate; central', 'Open (shared)', 'Re-derived from telemetry: lower for the top-up segment, plus removal for sleep', 'M', 'Provenance Rung 3 → measured'],
  ['Band flex events per day', 'Several thousand', 3, 'Low; unknown direction', 'Open — flex-count risk', 'Order of magnitude confirmed; now a measured distribution', 'M', 'Closed'],
  ['Seal thermal cycles', '~1,100 removals + daily ambient', 3, 'Moderate', 'Open (shared)', 'Re-derived from telemetry with the attach/detach row', 'M', 'Provenance Rung 3 → measured'],
  ['Harsh-use user fraction', '35%', 5, 'Low; deliberately conservative', 'Open — harsh-use risk', '28% (inside the elicited 20–35% range)', 'M', 'Occurrence reduced; closed with data reference'],
  ['Environmental classes', 'Published body-worn CE classes', 2, 'Moderate; gap on skin-contact thermal', 'Open — skin-contact gap', 'Unchanged', 2, 'Still open — targeted skin-contact thermal characterization planned']];
  const tw = el('div', { class: 'tw' }), st = el('div', { class: 'stats' }); let v = 0;
  const tag = p => p === 'M' ? el('span', { class: 'chip ok', style: 'cursor:default' }, 'Measured') : el('span', { class: 'chip', style: `cursor:default;border-color:${RUNG[p]};color:${RUNG[p]}` }, 'Rung ' + p + (p === 5 ? ' (from 4)' : ''));
  const up = () => {
    tw.replaceChildren(el('table', {}, el('tr', {}, ['Duty-cycle input', 'Value', 'Provenance', v ? 'What changed in the DFMEA' : 'Confidence · DFMEA item'].map(h => el('th', {}, h))), R.map(x => el('tr', {}, el('td', {}, x[0]), el('td', {}, v ? x[5] : x[1]), el('td', {}, tag(v ? x[6] : x[2])), el('td', {}, v ? x[7] : x[3] + ' · ' + x[4])))));
    const m = R.filter(x => (v ? x[6] : x[2]) === 'M').length;
    setStats(st, [[m + ' of 6', 'rows backed by measurement', m ? 't' : 'r'], [v ? '2' : '0', 'DFMEA items closed with a data reference (flex count, harsh use)', v ? 't' : 'r'], ['0', 'rows whose origin is unknown', 't']]);
  };
  const pb = presetBar([['Version 0 — built from the ladder', () => { v = 0; up(); }], ['After 90 days of telemetry', () => { v = 1; up(); }]], 'Register:');
  r.append(pb, tw, st); pb.pick(0);
};
