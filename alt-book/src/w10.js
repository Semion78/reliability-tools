/* Chapter 10 interactive elements */
W.levels = r => {
  head(r, 'Mode, effect or cause? It depends on whose worksheet is open', 'Three levels of the spacer example. Choose the element being analysed.');
  const L = [['Drive adaptation assembly', 'Scuffing of gears — automobile does not drive'], ['Pre-assembly of spacer (1.3)', 'Part falsely inserted — friction torque > 10 Nm'], ['Assembly operation [man]', 'Wrong disk chosen']];
  const box = el('div', { style: 'display:grid;gap:8px' }), out = el('div', { class: 'out' });
  const show = k => () => {
    box.replaceChildren(...L.map((l, i) => { const role = i === k ? 'Failure mode' : i < k ? 'Effect' : 'Cause', col = i === k ? 'var(--amber)' : i < k ? 'var(--rose)' : 'var(--teal)'; return el('div', { class: 'card' + (i === k ? ' on' : ''), style: `cursor:default;margin-left:${i * 22}px;border-left:5px solid ${col};opacity:${Math.abs(i - k) > 1 ? .45 : 1}` }, el('div', { class: 'n', style: 'color:' + col }, (Math.abs(i - k) > 1 ? 'Two levels away — ' : '') + role + (i === k ? ' — this element\'s own failure function' : i < k ? ' — failure function of a superordinate element' : ' — failure function of a subordinate or interface element')), el('h4', {}, l[1]), el('div', { style: 'color:var(--mute)' }, l[0])); }));
    out.innerHTML = k === 1 ? 'The worksheet in this chapter: the friction-torque failure is the <b>mode</b>, gear scuffing is its <b>effect</b>, and the assembly error is its <b>cause</b>.' : k === 0 ? 'On the parent\'s sheet, the same friction-torque failure has moved one column to the right: it is now a <b>cause</b> of the assembly\'s own failure mode.' : 'On the child\'s sheet, the same friction-torque failure has moved one column to the left: it is now the <b>effect</b> of the assembly error.';
  };
  const pb = presetBar([['Sheet for the drive adaptation assembly', show(0)], ['Sheet for the spacer pre-assembly', show(1)], ['Sheet for the assembly operation', show(2)]], 'Open:');
  r.append(pb, box, out); pb.pick(1);
};
W.approaches = r => {
  head(r, 'Functional and hardware FMEA — the same tree from opposite ends', 'Switch between two points in the infusion-pump program.');
  const grid = el('div', { class: 'pd', style: 'grid-template-columns:1fr 1fr' }), out = el('div', { class: 'out' });
  const show = late => () => {
    const col = (h, sub, items, c) => el('div', { class: 'bx', style: 'border-top:3px solid ' + c }, el('h5', {}, h), el('div', { style: 'color:var(--mute);font-size:.85em;margin-bottom:6px' }, sub), el('div', { class: 'chips' }, items.map(([t, cls]) => el('span', { class: 'chip ' + cls, style: 'cursor:default' }, t))));
    grid.replaceChildren(
      col('Functional approach — top-down', 'Starts from the system\'s outputs. Used when hardware is not yet defined.', [['"No feedback"', ''], ['"Memory lost"', ''], ['Pump: delivers less than prescribed', late ? 'on' : 'ok'], ['Pump: fails to alarm on a true fault', late ? 'on' : 'ok']], 'var(--amber)'),
      col('Hardware approach — bottom-up', 'Starts from items identified on drawings and schematics.', [['Resistor open circuit', ''], ['Bearing seizes', ''], ['Pump: tubing-set creep', late ? 'ok' : 'off'], ['Pump: stepper step loss', late ? 'ok' : 'off'], ['Pump: driver fault', late ? 'ok' : 'off']], 'var(--teal)'));
    out.innerHTML = late ? '<b>Month eight.</b> The drawings exist, so hardware causes are attached. The month-one functional modes (amber) are now the <b>effects</b> column of the hardware analysis — and they carry their severity down to every cause.' : '<b>Month one.</b> No hardware to analyse, so the DFMEA is functional: only the left column can be filled. It is enough to rank severity and outline the test plan.';
  };
  const pb = presetBar([['Month 1 — concept', show(false)], ['Month 8 — design iteration', show(true)]], 'Program:');
  r.append(pb, grid, out); pb.pick(0);
};
W.methods = r => {
  head(r, 'Six ways to find failure modes — and what stays unseen', 'Switch methods on and off. The lower panel applies the function-negation rules to one function.');
  const M = [['Damage statistics', 'modes that have already failed on predecessors and comparable products', 'what is new in the design'], ['Team experience', 'modes the people in the room have personally seen', 'what the team has never seen'], ['Checklists and libraries', 'generic component modes nobody happened to remember', 'what the checklist author never saw'], ['Creativity methods', 'unexpected modes in particularly dangerous cases (brainstorming, 6-3-5, Delphi)', 'structure — coverage is not systematic'], ['Systematic function analysis', 'every negated function, under every operating condition', 'anything missing from the function list'], ['Mechanism-first sweep', 'common-cause modes where one mechanism degrades several elements at once', 'modes with no shared mechanism']];
  const on = [true, true, false, false, false, false], found = el('div', { class: 'chips' }), out = el('div', { class: 'out' }), cards = [];
  const up = () => {
    cards.forEach((c, i) => c.classList.toggle('on', on[i]));
    found.replaceChildren(...M.map((m, i) => el('span', { class: 'chip ' + (on[i] ? 'ok' : 'bad'), style: 'cursor:default' }, (on[i] ? 'Found: ' : 'Not searched: ') + m[1])));
    const n = on.filter(Boolean).length;
    out.innerHTML = n === 6 ? 'All six in use. Each still has a blind spot, but the blind spots do not overlap much — the argument for using all of them on the elements that matter.' : on[0] && on[1] && n === 2 ? '<b class="warn">The usual default.</b> Both methods rely on memory, and both systematically miss whatever is new in this design, because neither has seen it.' : n === 0 ? 'No search at all.' : `In use: ${n} of 6. Remaining blind spots of the methods in use: ${M.filter((_, i) => on[i]).map(m => m[2]).join('; ')}.`;
  };
  M.forEach((m, i) => cards.push(el('div', { class: 'card', onclick: () => { on[i] = !on[i]; pb.clear(); up(); } }, el('div', { class: 'n' }, i < 5 ? 'Bertsche ' + (i + 1) : 'Porter'), el('h4', {}, m[0]))));
  const pb = presetBar([['First two only', () => { on.fill(false); on[0] = on[1] = true; up(); }], ['Add checklists and function analysis', () => { on.fill(true); on[3] = on[5] = false; up(); }], ['All six', () => { on.fill(true); up(); }]]);
  const FF = [['Not fulfilled', 'Axial play is not adjusted at all', ''], ['Partly fulfilled', 'Axial play adjusted, but outside tolerance', ''], ['Wrong magnitude — too tight', 'Friction torque > 10 Nm', 'on the worksheet, S = 8'], ['Wrong magnitude — too loose', 'Friction torque < 5 Nm', 'on the worksheet, S = 6'], ['Wrong time', 'Setting drifts after assembly', ''], ['Under an operating condition', 'Correct at room temperature, wrong at cold start or under vibration', '']];
  r.append(pb, el('div', { class: 'cards', style: 'grid-template-columns:repeat(auto-fit,minmax(150px,1fr))' }, cards), found, out,
    el('div', { class: 'wt', style: 'margin-top:14px' }, 'Function → failure functions: "adjust axial play"'), el('div', { class: 'wh' }, 'Bertsche\'s rules: negate the function; expect several failure functions per function; consider every operating condition. The two marked rows are the modes on the spacer worksheet; the others show the rule applied.'),
    el('div', { class: 'cards' }, FF.map(f => el('div', { class: 'card' + (f[2] ? ' on' : ''), style: 'cursor:default' }, el('div', { class: 'n' }, f[0]), f[1], f[2] ? el('div', { style: 'color:var(--amber);margin-top:4px' }, f[2]) : null))));
  pb.pick(0);
};
W.worksheet = r => {
  head(r, 'The spacer worksheet, live — severity 8 mode (friction torque > 10 Nm)', 'Change occurrence and detection. Severity is locked: it belongs to the effect, and no control can change it. O and D values are this book\'s illustration.');
  const C = ['Wrong disk chosen [man]', 'Wrong disk inserted [man]', '2 discs in 1 bevel gear [man]', 'Ball disc falsely inserted [man]'], PA = ['Colour-coded, kitted disk classes; work instruction', 'Kitting; pockets that reject adjacent classes', 'One disk per kit position; pocket depth prevents stacking', 'Asymmetric ball disc cannot seat inverted'];
  let O = [], D = [], note = '';
  const tw = el('div', { class: 'tw' }), bars = el('div', {}), out = el('div', { class: 'out' });
  const sel = (arr, i) => el('select', { onchange: e => { arr[i] = +e.target.value; pb.clear(); note = 'Your own ratings.'; up(); } }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => el('option', Object.assign({ value: v }, v === arr[i] ? { selected: '' } : {}), v)));
  const up = () => {
    const rpn = C.map((_, i) => 8 * O[i] * D[i]);
    tw.replaceChildren(el('table', { class: 'hoq' }, el('tr', {}, ['Cause', 'Preventive action', 'S', 'O', 'D', 'RPN'].map(h => el('th', {}, h))), C.map((c, i) => el('tr', {}, el('td', {}, c), el('td', { style: 'text-align:left' }, PA[i]), el('td', { title: 'Severity belongs to the effect' }, '8 🔒'), el('td', {}, sel(O, i)), el('td', {}, sel(D, i)), el('td', { style: 'font-weight:700;color:var(--amber)' }, rpn[i])))));
    barChart(bars, C.map((c, i) => ({ label: c, value: rpn[i], color: O[i] > 8 || D[i] > 8 ? 'var(--rose)' : 'var(--teal)', text: `8 × ${O[i]} × ${D[i]} = ${rpn[i]}` })), { max: Math.max(400, ...rpn) });
    out.innerHTML = note + ' <span style="color:var(--mute)">Only a concept change — a design in which a wrongly inserted disk cannot produce excess friction — would lower S.</span>';
  };
  const set = (o, d, t) => () => { O = o.slice(); D = d.slice(); note = t; up(); };
  const pb = presetBar([['Chapter completion', set([4, 3, 2, 2], [2, 2, 2, 2], '<b>As in the chapter:</b> 64, 48, 32, 32. One end-of-line friction-torque measurement gives D = 2 for every cause, because the failure mode was written as a measurable quantity.')], ['No end-of-line torque check', set([4, 3, 2, 2], [8, 8, 8, 8], '<b>Detection removed (illustrative D = 8):</b> every RPN quadruples at once. One measurement was carrying all four rows — the kind of strong detection action Chapter 11 warns against leaning on.')], ['No kitting or error-proofing', set([8, 7, 5, 6], [2, 2, 2, 2], '<b>Prevention removed (illustrative O values):</b> occurrence rises cause by cause, because each preventive action addressed a different kind of error.')]]);
  r.append(pb, tw, bars, out); pb.pick(0);
};
