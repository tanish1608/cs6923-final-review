(function () {
/* ---------- shift invariance ---------- */
const shift = (() => {
  let s = T(200, 40, 'scores z', { c: 'tb' }) + T(650, 40, 'probabilities p = softmax(z)', { c: 'tb' });
  s += LN(60, 270, 340, 270, { c: 'axis' }) + LN(510, 270, 790, 270, { c: 'axis' });
  const sc = [2, 1, 0], sh = [7, 6, 5], pr = [0.665, 0.245, 0.090];
  [110, 200, 290].forEach((x, i) => {
    s += RECT(x - 26, 270 - sh[i] * 30, 52, sh[i] * 30, { id: 'sh' + i, c: 'fx', rx: 3, st: 'fill:#FBE9E8;stroke:#D9534F;stroke-width:2;stroke-dasharray:5 4' });
    s += RECT(x - 26, 270 - Math.max(sc[i] * 30, 2), 52, Math.max(sc[i] * 30, 2), { id: 'sc' + i, rx: 3, st: 'fill:#4F55C4;stroke:none' });
    s += T(x, 262 - sc[i] * 30, sc[i], { id: 'scv' + i, c: 'tb' });
    s += T(x, 262 - sh[i] * 30, sh[i], { id: 'shv' + i, c: 'tb cB fx' });
    s += T(x, 292, 'class ' + (i + 1), { c: 'tm' });
  });
  [560, 650, 740].forEach((x, i) => {
    s += RECT(x - 26, 270 - pr[i] * 300, 52, pr[i] * 300, { id: 'p' + i, rx: 3, st: 'fill:#0F8F7E;stroke:none' });
    s += T(x, 262 - pr[i] * 300, pr[i].toFixed(3), { c: 'tb cT' }) + T(x, 292, 'class ' + (i + 1), { c: 'tm' });
  });
  s += LN(370, 170, 480, 170, { m: 'arr' }) + T(425, 160, 'softmax', { c: 'ts' });
  s += T(425, 210, 'same p', { id: 'same', c: 'tb cB fx' });
  return s;
})();

/* ---------- softmax classifier diagram ---------- */
const smnet = (() => {
  const Ys = [80, 180, 280];
  let s = '';
  s += RECT(14, 140, 92, 80, { id: 'inp', c: 'node', rx: 10 }) + T(60, 176, 'input x', { c: 'tb' }) + T(60, 198, '(e.g. an image)', { c: 'tm' });
  s += LN(108, 180, 136, 180, { m: 'arr' });
  let g = RECT(140, 60, 130, 240, { id: 'netb', c: 'node', rx: 12 });
  [175, 235].forEach(x => [110, 160, 210, 260].forEach(y => g += CIR(x, y, 9, { st: 'fill:#F2F3F8;stroke:#B9BCCB' })));
  [110, 160, 210, 260].forEach(a => [110, 160, 210, 260].forEach(b => g += LN(184, a, 226, b, { st: 'stroke:#E4E5EC;stroke-width:1' })));
  s += g + T(205, 50, 'hidden layers', { c: 'tm' });
  Ys.forEach((y, i) => {
    const k = i + 1;
    s += LN(272, 180 + (y - 180) * 0.3, 308, y, { m: 'arr' });
    s += CIR(340, y, 28, { id: 'z' + k, c: 'node' }) + T(340, y + 5, ['0.693', '0', '0'][i], { id: 'zv' + k, c: 'tb' }) + T(340, y - 36, 'score z' + '₁₂₃'[i], { c: 'ts' });
    s += T(340, y + 47, '', { id: 'gz' + k, c: 'h tb cB' });
    s += LN(370, y, 406, y, { m: 'arr' }) + LN(494, y, 538, y, { m: 'arr' });
    s += CIR(570, y, 28, { id: 'p' + k, c: 'node' }) + T(570, y + 5, 'p' + '₁₂₃'[i], { id: 'pv' + k, c: 'tb' }) + T(570, y - 36, 'class ' + k, { c: 'ts' });
    s += G('yb' + k, LN(600, y, 640, y, { st: 'stroke:#B9BCCB;stroke-dasharray:4 4' }) + RECT(642, y - 20, 56, 40, { rx: 8, st: 'fill:#FCF1DC;stroke:#C27C0E' }) + T(670, y + 6, ['1', '0', '0'][i], { c: 'tb cM' }) + T(670, y - 28, 'y' + '₁₂₃'[i], { c: 'ts cM' }) + LN(700, y, 786, 180 + (y - 180) * 0.25, { m: 'arr' }), 'fx');
  });
  s += RECT(410, 50, 82, 260, { id: 'smx', rx: 12, st: 'fill:#ECEDFB;stroke:#4F55C4;stroke-width:2' }) + T(451, 176, 'soft', { c: 'tb cA' }) + T(451, 196, 'max', { c: 'tb cA' });
  s += G('lossg', CIR(822, 180, 34, { id: 'Ln', st: 'fill:#fff;stroke:#D9534F;stroke-width:2.5' }) + T(822, 186, 'L', { c: 'tb cB', st: 'font-size:20px' }) + T(822, 238, 'L = 0.693', { id: 'Lv', c: 'tb cB' }) + T(822, 132, 'cross-entropy', { c: 'ts cB' }), 'fx');
  s += G('back', PATH('M 857 180 L 884 180 L 884 352 L 260 352 L 260 300', { st: 'stroke:#D9534F;stroke-width:2.5;stroke-dasharray:7 5', m: 'arrR' }) + T(560, 344, 'gradient flows back: ∂L/∂z = p − y, then on into the network', { c: 'h tb cB' }), 'fx');
  return s;
})();

/* ---------- ln K classifier diagram ---------- */
const lnkd = (() => {
  let s = '';
  s += RECT(14, 140, 86, 80, { c: 'node', rx: 10 }) + T(57, 176, 'input x', { c: 'tb' }) + T(57, 198, '(an image)', { c: 'tm' });
  s += LN(102, 180, 126, 180, { m: 'arr' });
  let g = RECT(130, 60, 120, 240, { id: 'netb', c: 'node', rx: 12 });
  [160, 220].forEach(x => [110, 160, 210, 260].forEach(y => g += CIR(x, y, 8, { st: 'fill:#F2F3F8;stroke:#B9BCCB' })));
  [110, 160, 210, 260].forEach(a => [110, 160, 210, 260].forEach(b => g += LN(168, a, 212, b, { st: 'stroke:#E4E5EC;stroke-width:1' })));
  s += g + T(190, 50, 'network (step 0: random weights)', { c: 'tm' }) + T(190, 322, '', { id: 'netw', c: 'tb cB' });
  s += LN(252, 180, 284, 180, { m: 'arr' });
  s += T(320, 40, 'scores z', { c: 'ts' }) + T(560, 40, 'probabilities p', { c: 'ts' });
  s += RECT(380, 50, 70, 260, { rx: 12, st: 'fill:#ECEDFB;stroke:#4F55C4;stroke-width:2' }) + T(415, 176, 'soft', { c: 'tb cA' }) + T(415, 196, 'max', { c: 'tb cA' });
  s += LN(352, 180, 376, 180, { m: 'arr' }) + LN(452, 180, 476, 180, { m: 'arr' });
  // 3-class group
  let a = '';
  [110, 180, 250].forEach((y, i) => {
    a += RECT(290, y - 25, 60, 50, { rx: 4, st: 'fill:#fff;stroke:#B9BCCB' }) + T(320, y + 5, '0', { c: 'tb' });
    a += RECT(480, y - 17, 0.3333 * 250, 34, { rx: 3, st: 'fill:#4F55C4;stroke:none' }) + T(480 + 0.3333 * 250 + 8, y + 5, '1/3 = 0.333', { c: 'ts', a: 'start' });
    if (i === 0) a += T(660, y + 5, '← true class', { c: 'tb cM', a: 'start' });
  });
  s += G('g3', a, 'fx');
  // 10-class group: cells + uniform bars + sure-wrong bars
  const yc = k => 63 + 26 * k, TRUE = 2, WRONG = 6;
  let c = '';
  for (let k = 0; k < 10; k++) { c += RECT(290, yc(k) - 13, 60, 26, { rx: 0, st: 'fill:#fff;stroke:#B9BCCB' }) + T(320, yc(k) + 5, '0', { id: 'sc' + k, c: 'ts' }); }
  c += T(600, yc(TRUE) + 5, '← true class', { c: 'tb cM', a: 'start' });
  s += G('g10', c, 'fx');
  let u = '';
  for (let k = 0; k < 10; k++) u += RECT(480, yc(k) - 9, 25, 18, { rx: 2, st: 'fill:#0F8F7E;stroke:none' }) + T(512, yc(k) + 5, '0.1', { c: 'ts', a: 'start' });
  s += G('uni', u, 'fx');
  let w = '';
  for (let k = 0; k < 10; k++) {
    const p = k === WRONG ? 0.9995 : 0.0000554;
    w += RECT(480, yc(k) - 9, Math.max(p * 250, 2), 18, { rx: 2, st: 'fill:' + (k === WRONG ? '#D9534F' : '#C27C0E') + ';stroke:none' });
    w += T(486 + Math.max(p * 250, 2), yc(k) + 5, k === WRONG ? '0.9995' : (k === TRUE ? '0.000055' : ''), { c: k === TRUE ? 'tb cM' : 'ts', a: 'start' });
  }
  s += G('sure', w, 'fx');
  s += LN(740, 180, 784, 180, { m: 'arr' });
  s += CIR(822, 180, 34, { id: 'Ln', st: 'fill:#fff;stroke:#D9534F;stroke-width:2.5' }) + T(822, 186, 'L', { c: 'tb cB', st: 'font-size:20px' }) + T(822, 238, '', { id: 'Lv', c: 'tb cB' }) + T(822, 258, '', { id: 'Lv2', c: 'ts' }) + T(822, 132, '−ln p(true)', { c: 'ts cB' });
  return s;
})();

/* ---------- ln K ---------- */
const lnk = (() => {
  const X = v => 80 + v * 76;
  let s = LN(70, 160, 850, 160, { c: 'axis' });
  for (let v = 0; v <= 10; v += 2) s += LN(X(v), 155, X(v), 165, { c: 'axis' }) + T(X(v), 186, v, { c: 'tm' });
  s += T(460, 215, 'loss at step 0', { c: 'tm' });
  s += RECT(X(2.0), 120, X(2.6) - X(2.0), 80, { id: 'ok', c: 'fx', rx: 0, st: 'fill:#E3F4F1;stroke:none' });
  s += CIR(X(1.099), 160, 8, { id: 'k3', c: 'fx', st: 'fill:#4F55C4' }) + T(X(1.099), 110, 'ln 3 = 1.099', { id: 'k3t', c: 'tb cA fx' }) + T(X(1.099), 90, '3 classes, knows nothing', { id: 'k3s', c: 'tm fx' });
  s += CIR(X(2.303), 160, 8, { id: 'k10', c: 'fx', st: 'fill:#0F8F7E' }) + T(X(2.303) + 18, 250, 'ln 10 = 2.303', { id: 'k10t', c: 'tb cT fx', a: 'start' }) + T(X(2.303) + 18, 270, 'healthy start, 10 classes', { id: 'k10s', c: 'tm fx', a: 'start' });
  s += CIR(X(9.8), 160, 8, { id: 'k98', c: 'fx', st: 'fill:#D9534F' }) + T(X(9.8), 110, '9.8: sure and wrong', { id: 'k98t', c: 'tb cB fx', a: 'end' }) + T(X(9.8), 90, 'p(true) = e⁻⁹·⁸ ≈ 0.00006', { id: 'k98s', c: 'tm fx', a: 'end' });
  return s;
})();

/* ---------- attention pipeline diagram ---------- */
function attnDiag() {
  const Ys = [165, 240, 315], C = [236, 316, 396, 488, 620], W = [64, 64, 64, 96, 120];
  let s = '';
  s += RECT(30, 22, 150, 50, { id: 'qb', rx: 10, st: 'fill:#E3F4F1;stroke:#0F8F7E;stroke-width:2' }) + T(105, 53, 'query of cats: q', { id: 'qt', c: 'tb cT' });
  s += PATH('M 182 47 L 236 47 L 236 106', { m: 'arr', st: 'stroke:#0F8F7E;stroke-width:2' }) + T(250, 42, '', { id: 'tlab', c: 'tb cT', a: 'start' });
  ['q·k (given)', '÷ √d', 'e^(·)', 'weight α', 'α × value'].forEach((h, i) => s += T(C[i], 128, h, { c: 'tm' }));
  ['dogs', 'chase', 'cats'].forEach((w, j) => {
    const y = Ys[j];
    s += RECT(30, y - 28, 150, 56, { id: 'wb' + j, c: 'node', rx: 10 }) + T(72, y - 3, w, { c: 'tb' }) + T(72, y + 17, 'key k' + '₁₂₃'[j], { c: 'tm' }) + T(146, y + 6, ['(4, 0)', '(0, 4)', '(4, 4)'][j], { c: 'ts cA' }) + T(146, y - 13, 'value', { c: 'tm', st: 'font-size:11px' });
    s += LN(182, y, C[0] - W[0] / 2 - 3, y, { m: 'arr' });
    for (let i = 0; i < 5; i++) {
      s += RECT(C[i] - W[i] / 2, y - 20, W[i], 40, { id: `c${i}${j}`, c: 'cell', rx: 6 }) + T(C[i], y + 5, i === 0 ? ['0', '0', '2.772'][j] : '', { id: `t${i}${j}`, c: 'ts' });
      if (i < 4) s += LN(C[i] + W[i] / 2 + 1, y, C[i + 1] - W[i + 1] / 2 - 3, y, { m: 'arr' });
    }
    s += LN(C[4] + W[4] / 2 + 1, y, 712, 240 + (y - 240) * 0.3, { m: 'arr' });
  });
  s += CIR(737, 240, 24, { id: 'sig', c: 'node' }) + T(737, 247, 'Σ', { c: 'tb', st: 'font-size:20px' }) + LN(762, 240, 776, 240, { m: 'arr' });
  s += RECT(780, 205, 112, 70, { id: 'ob', rx: 10, st: 'fill:#fff;stroke:#1B1F3B;stroke-width:2' }) + T(836, 229, 'output', { id: 'ol', c: 'ts' }) + T(836, 256, '?', { id: 'out', c: 'tb' });
  s += T(450, 362, '', { id: 'note', c: 'tb cB' });
  return s;
}
const attn = attnDiag(), temp = attnDiag();

const curves = (() => {
  let s = '';
  [[70, 'what we see: 50 epochs'], [500, 'for contrast: overfitting']].forEach(([x0, lab]) => {
    s += LN(x0, 270, x0 + 340, 270, { c: 'axis' }) + LN(x0, 270, x0, 50, { c: 'axis' }) + T(x0 + 170, 30, lab, { c: 'tb' }) + T(x0 + 170, 295, 'epoch', { c: 'tm' }) + T(x0 - 10, 145, 'loss', { c: 'tm', a: 'end' });
  });
  s += PATH('M70,110 C110,134 140,139 410,141', { id: 'utr', st: 'stroke:#0F8F7E;stroke-width:3' }) + PATH('M70,106 C110,128 140,132 410,133', { id: 'uva', st: 'stroke:#D9534F;stroke-width:3' });
  s += T(400, 120, 'validation ≈ 1.9', { c: 'ts cB', a: 'end' }) + T(400, 162, 'training ≈ 1.9', { c: 'ts cT', a: 'end' });
  s += RECT(72, 128, 336, 20, { id: 'gapU', c: 'fx', rx: 4, st: 'fill:none;stroke:#C27C0E;stroke-width:2;stroke-dasharray:5 4' });
  s += G('over', PATH('M500,110 C560,180 650,232 840,255', { st: 'stroke:#0F8F7E;stroke-width:3' }) + PATH('M500,106 C560,170 600,190 640,186 S760,160 840,128', { st: 'stroke:#D9534F;stroke-width:3' }) +
    T(830, 120, 'validation rises', { c: 'ts cB', a: 'end' }) + T(830, 245, 'training keeps falling', { c: 'ts cT', a: 'end' }) + LN(640, 60, 640, 268, { st: 'stroke:#C27C0E;stroke-dasharray:5 4;stroke-width:2' }) + T(646, 75, 'stop here', { c: 'ts cM', a: 'start' }), 'fx');
  return s;
})();

SECTIONS.push({ title: 'Softmax, attention and training curves', lessons: [
{ title: 'Add 5 to every score: nothing changes', ref: '20–21', w: 900, h: 310, svg: shift, steps: [
  { t: 'What softmax computes', b: R`<p>Softmax turns a vector of real-valued scores into a probability distribution:</p>
<div class="eq">$$p_k=\frac{e^{z_k}}{\sum_j e^{z_j}}.$$</div>
<p>For $z=(2,1,0)$: $e^{z}=(7.389,\,2.718,\,1)$, which sums to $11.107$, so</p>
<div class="eq">$$p=\Big(\tfrac{7.389}{11.107},\,\tfrac{2.718}{11.107},\,\tfrac{1}{11.107}\Big)=(0.665,\,0.245,\,0.090).$$</div>
<p>The exponential makes everything positive. Dividing by the sum makes the entries add up to 1.</p>` },
  { t: 'Add 5 to every score: compute it', show: ['sh0', 'sh1', 'sh2', 'shv0', 'shv1', 'shv2', 'same'], on: { same: 'r' }, b: R`<p>The question: if every score goes up by 5, what happens to the probabilities? Don't guess. Run softmax on both and compare.</p>
<table class="tbl"><tr><th></th><th>class 1</th><th>class 2</th><th>class 3</th><th>sum</th></tr>
<tr><td><b>before</b>: scores $z$</td><td>2</td><td>1</td><td>0</td><td></td></tr>
<tr><td>$e^{z}$</td><td>$e^2=7.389$</td><td>$e^1=2.718$</td><td>$e^0=1.000$</td><td>11.107</td></tr>
<tr><td>$p=e^{z}/\text{sum}$</td><td>$7.389/11.107=\mathbf{0.665}$</td><td>$2.718/11.107=\mathbf{0.245}$</td><td>$1.000/11.107=\mathbf{0.090}$</td><td>1</td></tr>
<tr class="sep"><td><b>after</b>: scores $z+5$</td><td>7</td><td>6</td><td>5</td><td></td></tr>
<tr><td>$e^{z+5}$</td><td>$e^7=1096.6$</td><td>$e^6=403.4$</td><td>$e^5=148.4$</td><td>1648.5</td></tr>
<tr><td>$p=e^{z+5}/\text{sum}$</td><td>$1096.6/1648.5=\mathbf{0.665}$</td><td>$403.4/1648.5=\mathbf{0.245}$</td><td>$148.4/1648.5=\mathbf{0.090}$</td><td>1</td></tr></table>
<p>The exponentials got enormous (7.4 became 1096.6), but the probabilities are exactly the same: <b>(0.665, 0.245, 0.090)</b> both times.</p>
<div class="note ans"><b>Vote answer (b): no change.</b></div>` },
  { t: 'Why the numbers came out the same', show: ['sh0', 'sh1', 'sh2', 'shv0', 'shv1', 'shv2', 'same'], b: R`<p>Compare the two $e^z$ rows. Every entry got multiplied by the <em>same</em> number, $e^5\approx148.4$:</p>
<div class="eq">$$7.389\times148.4=1096.6,\qquad 2.718\times148.4=403.4,\qquad 1\times148.4=148.4.$$</div>
<p>So the sum got multiplied by 148.4 too: $11.107\times148.4=1648.5$. Each probability is (entry) ÷ (sum), and both went up 148.4 times, so the 148.4 cancels:</p>
<div class="eq">$$p_1=\frac{1096.6}{1648.5}=\frac{148.4\times7.389}{148.4\times11.107}=\frac{7.389}{11.107}=0.665.$$</div>
<p>In symbols this is the rule $e^{a+b}=e^a e^b$:</p>
<div class="eq">$$\frac{e^{z_k+5}}{\sum_j e^{z_j+5}}=\frac{e^{5}\,e^{z_k}}{e^{5}\sum_j e^{z_j}}=\frac{e^{z_k}}{\sum_j e^{z_j}}.$$</div>
<p>Adding 5 to the scores <b>multiplies</b> every exponential by $e^5$, and a common multiplier on the top and bottom of a fraction cancels.</p>` },
  { t: 'Softmax only sees the gaps', show: ['sh0', 'sh1', 'sh2', 'shv0', 'shv1', 'shv2', 'same'], b: R`<p>Take the ratio of two probabilities. The denominators cancel:</p>
<div class="eq">$$\frac{p_1}{p_2}=\frac{e^{z_1}}{e^{z_2}}=e^{z_1-z_2}=e^{2-1}=e\approx2.72.$$</div>
<p>Only the <em>difference</em> of scores matters. Before and after the shift, class 1 is 2.7 times as likely as class 2.</p>
<div class="note"><b>Watch out.</b> Option (a), "all probabilities go up", is impossible: they always sum to 1, so they can't all increase.</div>` },
  { t: 'Two useful consequences', show: ['sh0', 'sh1', 'sh2', 'shv0', 'shv1', 'shv2', 'same'], b: R`<p><b>Numerical stability.</b> Every library computes softmax as $\mathrm{softmax}(z-\max_j z_j)$. By the identity we just proved, that's the same answer, and it prevents $e^{z}$ from overflowing when scores are large.</p>
<p><b>Sigmoid is two-class softmax.</b> With scores $(z,0)$:</p>
<div class="eq">$$\frac{e^{z}}{e^{z}+e^{0}}=\frac{1}{1+e^{-z}}=\sigma(z).$$</div>
<p>So everything from Section 1's sigmoid output is the $K=2$ case of this.</p>` },
]},
{ title: 'Softmax, its loss and its gradient', ref: '22–23', w: 900, h: 362, svg: smnet, steps: [
  { t: '(a) Softmax: scores → probabilities', on: { z1: 'i', z2: 'i', z3: 'i', smx: 'i', p1: 'a', p2: 'a', p3: 'a' }, txt: { pv1: '0.5', pv2: '0.25', pv3: '0.25' }, led: [['scores $z$', '(0.693, 0, 0)'], ['$p$', '(0.5, 0.25, 0.25)']], b: R`<p><b>What we're working with</b> (diagram): a classifier with 3 classes. The network turns an input into one raw <b>score</b> per class, $z=(0.693,\,0,\,0)$. Softmax turns the scores into probabilities $p$, the loss compares $p$ with the true label, and the gradient flows back to the scores. The true class is 1.</p>
<p>Softmax exponentiates each score, then divides by the total:</p>
<div class="eq">$$p_k=\frac{e^{z_k}}{\sum_j e^{z_j}}$$</div>
<p><b>Exponentiate.</b> $0.693=\ln 2$, so $e^{0.693}=2$:</p>
<div class="eq">$$e^{z_1}=e^{0.693}=2,\qquad e^{z_2}=e^{0}=1,\qquad e^{z_3}=e^{0}=1$$</div>
<p><b>Add them up.</b></p>
<div class="eq">$$\sum_j e^{z_j}=2+1+1=4$$</div>
<p><b>Divide.</b></p>
<div class="eq">$$p_1=\frac24=0.5,\qquad p_2=\frac14=0.25,\qquad p_3=\frac14=0.25$$</div>
<p>Check: $0.5+0.25+0.25=1$.</p>` },
  { t: '(b) Cross-entropy loss', show: ['yb1', 'yb2', 'yb3', 'lossg'], on: { Ln: 'r' }, led: [['label $y$', '(1, 0, 0)'], ['$L$', 'ln 2 = 0.693']], b: R`<p><b>First, write the label as a vector.</b> The question says "the true class is 1". To use that in a formula, we turn it into a vector with one entry per class: <b>1</b> for the true class, <b>0</b> for every other class. That's called <b>one-hot</b> encoding (exactly one entry is "on").</p>
<table class="tbl"><tr><th></th><th>class 1</th><th>class 2</th><th>class 3</th></tr>
<tr><td>is it the true class?</td><td>yes</td><td>no</td><td>no</td></tr>
<tr><td>$y_k$</td><td><b>1</b></td><td><b>0</b></td><td><b>0</b></td></tr></table>
<div class="eq">$$y=(1,\,0,\,0)$$</div>
<p>If the true class had been 3, it would be $y=(0,0,1)$. You can read it as "the correct probabilities": a perfect model would put 100% on class 1 and 0% on the others.</p>
<p><b>Now the loss.</b> Cross-entropy is</p>
<div class="eq">$$L=-\sum_k y_k\ln p_k$$</div>
<p>Plug in. The zeros in $y$ wipe out every term except the true class:</p>
<div class="eq">$$L=-\big(1\cdot\ln 0.5+0\cdot\ln 0.25+0\cdot\ln 0.25\big)=-\ln 0.5$$</div>
<p>Simplify, using $\ln\tfrac12=\ln1-\ln2=-\ln2$:</p>
<div class="eq">$$L=-(-\ln2)=\ln 2\approx0.693$$</div>
<p>A perfect prediction ($p_1=1$) would give $-\ln1=0$.</p>` },
  { t: '(c) Gradient of the loss', show: ['back'], txt: { gz1: '∂ = −0.5', gz2: '∂ = 0.25', gz3: '∂ = 0.25' }, on: { z1: 'r', z2: 'r', z3: 'r' }, led: [['$\\nabla_z L$', '(−0.5, 0.25, 0.25)']], b: R`<p>For softmax with cross-entropy, the gradient with respect to each score is predicted probability minus label:</p>
<div class="eq">$$\frac{\partial L}{\partial z_k}=p_k-y_k$$</div>
<p>(Why: $L=-z_1+\ln\sum_j e^{z_j}$. The derivative of the log term is $p_k$, and $-z_1$ adds $-1$ for the true class only.)</p>
<p><b>Compute each entry.</b></p>
<div class="eq">$$\begin{aligned}\frac{\partial L}{\partial z_1}&=p_1-y_1=0.5-1=-0.5\\ \frac{\partial L}{\partial z_2}&=p_2-y_2=0.25-0=0.25\\ \frac{\partial L}{\partial z_3}&=p_3-y_3=0.25-0=0.25\end{aligned}$$</div>
<p>So $\nabla_zL=(-0.5,\,0.25,\,0.25)$. Check: the entries sum to 0. Only the true class is negative. Same shape as $u-y$ in Section 1.</p>` },
  { t: '(d) What one gradient step does', txt: { zv1: '1.193', zv2: '−0.25', zv3: '−0.25', pv1: '0.679', pv2: '0.160', pv3: '0.160', Lv: 'L = 0.387', gz1: '', gz2: '', gz3: '' }, hide: ['back'], on: { z1: 'g', z2: 'g', z3: 'g', p1: 'g' }, led: [['after a step (η = 1)', 'p₁ 0.5 → 0.68, L → 0.39']], b: R`<p>The update is $z\leftarrow z-\eta\,\nabla_zL$. Subtracting $-0.5$ <b>raises</b> $z_1$; subtracting $+0.25$ <b>lowers</b> $z_2$ and $z_3$.</p>
<p>With $\eta=1$ (an illustration, not part of the question):</p>
<div class="eq">$$z=(0.693+0.5,\;-0.25,\;-0.25)=(1.193,\,-0.25,\,-0.25)$$</div>
<div class="eq">$$p_1=\frac{e^{1.193}}{e^{1.193}+2e^{-0.25}}=\frac{3.297}{3.297+1.558}=0.679,\qquad L=-\ln0.679=0.387$$</div>
<p>The true class rises from 50% to 68%, and the loss drops from 0.693 to 0.387.</p>` },
]},
{ title: 'Where a run should start: loss ≈ ln K', ref: '23–25', w: 900, h: 340, svg: lnkd, steps: [
  { t: '(ii) A model that knows nothing: 3 classes', fm: [['softmax', R`p_k=\frac{e^{z_k}}{\sum_j e^{z_j}}`], ['equal scores', R`e^{0}=1\;\Rightarrow\;p_k=\tfrac1K`], ['cross-entropy loss', R`L=-\ln p_{\text{true}}`], ['log of a reciprocal', R`-\ln\tfrac1K=\ln K`]], show: ['g3'], txt: { Lv: 'L = ln 3 = 1.099' }, led: [['3 classes', 'ln 3 = 1.099']], b: R`<p><b>Question (ii):</b> a model that knows nothing gives every class the same probability. What is its loss with 3 classes? With 10?</p>
<p>"Knows nothing" means every score is the same (say all 0), so softmax splits the probability evenly:</p>
<div class="eq">$$p_k=\frac{e^{0}}{e^0+e^0+e^0}=\frac{1}{3}\qquad\text{for every class, including the true one}$$</div>
<p>The loss only looks at the true class's probability:</p>
<div class="eq">$$L=-\ln p_{\text{true}}=-\ln\frac13=\ln 3\approx1.099$$</div>
<p>(Using $-\ln\frac1K=\ln K$, the same trick as $-\ln\frac12=\ln2$.)</p>` },
  { t: '(ii) Same thing with 10 classes', fm: [['cross-entropy loss', R`L=-\ln p_{\text{true}}`], ['log of a reciprocal', R`-\ln\tfrac1K=\ln K`], ['so with 10 classes', R`L=-\ln\tfrac1{10}=\ln 10`]], hide: ['g3'], show: ['g10', 'uni'], txt: { Lv: 'L = ln 10 = 2.303' }, led: [['10 classes', 'ln 10 = 2.303']], b: R`<p>Now 10 equal scores, so each class gets one tenth:</p>
<div class="eq">$$p_k=\frac{1}{10}=0.1\qquad\Longrightarrow\qquad L=-\ln\frac1{10}=\ln10\approx2.303$$</div>
<p>In general, with $K$ classes:</p>
<div class="eq">$$L_{\text{knows nothing}}=-\ln\frac1K=\ln K$$</div>
<p>This is where a <b>healthy</b> run starts, before any training: a 10-class model should print about 2.3 at step 0.</p>` },
  { t: '(iii) Step-0 loss of 9.8: what is the model doing?', fm: [
  ['1. cross-entropy loss', R`L=-\ln p_{\text{true}}`],
  ['2. undo the loss (exponentiate both sides)', R`p_{\text{true}}=e^{-L}=e^{-9.8}`],
  ['3. softmax', R`p_k=\frac{e^{z_k}}{\sum_j e^{z_j}}`],
  ['4. the sum here: one score 9.8, nine scores 0', R`\sum_j e^{z_j}=e^{9.8}+9\cdot e^{0}`],
  ['5. values (calculator)', R`e^{0}=1,\quad e^{9.8}\approx18{,}034`],
  ['6. log of a reciprocal', R`-\ln\tfrac{1}{18{,}043}=\ln 18{,}043`]], hide: ['uni'], show: ['sure'], txt: { sc6: '9.8', Lv: 'L = 9.8', Lv2: 'healthy start: 2.3' }, on: { Ln: 'r' }, led: [['$p_{\\text{true}}$ at L = 9.8', '≈ 0.000055']], b: R`<p><b>Question (iii):</b> a 10-class network prints a loss of 9.8 at step 0. Healthy?</p>
<p><b>Undo the loss</b> to get the probability on the true class:</p>
<div class="eq">$$-\ln p_{\text{true}}=9.8\;\Longrightarrow\;p_{\text{true}}=e^{-9.8}\approx5.5\times10^{-5}$$</div>
<p>A clueless model would give 0.1. This one gives about 1,800 times less. So where did the probability go? An example that produces exactly this loss: one wrong class has score 9.8, the rest have 0 (the diagram):</p>
<div class="eq">$$\text{sum}=e^{9.8}+9\cdot e^0=18{,}034+9=18{,}043$$</div>
<div class="eq">$$p_{\text{wrong}}=\frac{18{,}034}{18{,}043}=0.9995,\qquad p_{\text{true}}=\frac{1}{18{,}043}=0.000055,\qquad L=\ln 18{,}043=9.8$$</div>
<div class="note ans"><b>Vote answer (b): sure of its answers, and wrong.</b> Not (a): a healthy start is ≈ 2.3. Not (c): spreading evenly gives exactly 2.30, not 9.8.</div>` },
  { t: '(iii) One likely cause', on: { netb: 'r', Ln: 'r' }, txt: { netw: 'weights too large', sc6: '9.8', Lv: 'L = 9.8', Lv2: 'healthy start: 2.3' }, b: R`<p><b>Initial weights that are too large.</b> Big weights produce big scores, and softmax turns a big gap between scores into almost all the probability on one class. At random initialization that class is basically random, so it's usually wrong. Fix: smaller initialization (e.g. He init from Section 1).</p>
<p><b>Lab 3 cause:</b> a bug in the loss, such as applying a softmax before <code>F.cross_entropy</code>, which expects raw scores.</p>
<div class="note why"><b>Takeaway:</b> compare the first printed loss with $\ln K$ before you train for an hour.</div>` },
]},
{ title: 'Attention with numbers: scale, softmax, average', ref: '26–27', w: 900, h: 372, svg: attn, steps: [
  { t: 'Step 1: scale the scores by √d', on: { c00: 'i', c01: 'i', c02: 'i', c10: 'a', c11: 'a', c12: 'a' }, txt: { t10: '0', t11: '0', t12: '1.386' }, led: [['scaled scores', '(0, 0, 1.386)']],
    fm: [['attention weights', R`\alpha_j=\mathrm{softmax}\Big(\frac{q\cdot k_j}{\sqrt d}\Big)`], ['output', R`\text{out}=\sum_j\alpha_j\,v_j`], ['here', R`d=4,\;\sqrt4=2`]], b: R`<p><b>What we're working with</b> (diagram): three words, dogs, chase, cats, each with a key and a value. We compute the output for <b>cats</b>. Its query $q$ is compared with every key; the question gives those dot products: $q\cdot k=(0,\,0,\,2.772)$, with $d=4$.</p>
<p>First divide every score by $\sqrt d=\sqrt4=2$:</p>
<div class="eq">$$\frac{0}{2}=0,\qquad\frac{0}{2}=0,\qquad\frac{2.772}{2}=1.386$$</div>
<p>Why: dot products grow with $d$; without the scaling softmax turns into a hard max.</p>` },
  { t: 'Step 2: softmax turns scores into weights', on: { c20: 'a', c21: 'a', c22: 'a', c30: 'a', c31: 'a', c32: 'a' }, txt: { t10: '0', t11: '0', t12: '1.386', t20: '1', t21: '1', t22: '4', t30: '1/6 = 0.167', t31: '1/6 = 0.167', t32: '4/6 = 0.667' }, led: [['weights $\\alpha$', '(1/6, 1/6, 4/6)']],
    fm: [['softmax', R`\alpha_j=\frac{e^{s_j}}{\sum_i e^{s_i}}`], ['given on the slide', R`e^{0}=1,\quad e^{1.386}=4`]], b: R`<p><b>Exponentiate</b> each scaled score:</p>
<div class="eq">$$e^{0}=1,\qquad e^{0}=1,\qquad e^{1.386}=4$$</div>
<p><b>Add them up</b> and <b>divide</b>:</p>
<div class="eq">$$1+1+4=6\qquad\Longrightarrow\qquad\alpha=\Big(\frac16,\;\frac16,\;\frac46\Big)=(0.167,\;0.167,\;0.667)$$</div>
<p>The weights add up to 1. Cats pays two-thirds of its attention to itself.</p>` },
  { t: 'Step 3: weighted average of the values', on: { c40: 'a', c41: 'a', c42: 'a', sig: 'a', ob: 'a' }, txt: { t10: '0', t11: '0', t12: '1.386', t20: '1', t21: '1', t22: '4', t30: '1/6 = 0.167', t31: '1/6 = 0.167', t32: '4/6 = 0.667', t40: '⅙(4, 0)', t41: '⅙(0, 4)', t42: '⁴⁄₆(4, 4)', out: '(3.33, 3.33)' }, led: [['output for cats', '(3.33, 3.33)']],
    fm: [['output', R`\text{out}=\alpha_1v_1+\alpha_2v_2+\alpha_3v_3`], ['one coordinate at a time', R`x=\sum_j\alpha_j\,x_j,\quad y=\sum_j\alpha_j\,y_j`]], b: R`<p>Multiply each <b>value</b> by its weight and add:</p>
<div class="eq">$$\text{out}=\tfrac16(4,0)+\tfrac16(0,4)+\tfrac46(4,4)$$</div>
<p>One coordinate at a time:</p>
<div class="eq">$$\begin{aligned}x&=\tfrac16(4)+\tfrac16(0)+\tfrac46(4)=\tfrac{4+0+16}{6}=\tfrac{20}{6}=3.33\\ y&=\tfrac16(0)+\tfrac16(4)+\tfrac46(4)=\tfrac{0+4+16}{6}=\tfrac{20}{6}=3.33\end{aligned}$$</div>
<p>Output for cats: $(3.33,\,3.33)$, closest to its own value $(4,4)$, the one with the biggest weight.</p>` },
  { t: 'The slip: forgetting √d', on: { c10: 'r', c11: 'r', c12: 'r', ob: 'r' }, txt: { t10: 'skipped', t11: 'skipped', t12: 'skipped', t20: '1', t21: '1', t22: '16', t30: '1/18', t31: '1/18', t32: '16/18', t40: '¹⁄₁₈(4, 0)', t41: '¹⁄₁₈(0, 4)', t42: '¹⁶⁄₁₈(4, 4)', out: '(3.78, 3.78)', note: 'wrong: √d skipped' },
    fm: [['raw score, unscaled', R`e^{2.772}=e^{2\times1.386}=4^2=16`]], b: R`<p>Skip the division and exponentiate the raw scores:</p>
<div class="eq">$$e^{0}=1,\quad e^{0}=1,\quad e^{2.772}=16\qquad\Longrightarrow\qquad\text{sum}=18,\quad\alpha=\Big(\tfrac1{18},\tfrac1{18},\tfrac{16}{18}\Big)$$</div>
<div class="eq">$$x=\tfrac{4+0+64}{18}=\tfrac{68}{18}=3.78,\qquad y=\tfrac{0+4+64}{18}=3.78$$</div>
<div class="note"><b>Watch out</b> for this one, and for averaging the <em>keys</em> instead of the values.</div>` },
]},
{ title: 'Turn the query up or down, and add the mask', ref: '28–29', w: 900, h: 372, svg: temp, steps: [
  { t: 't → ∞: a hard lookup', show: ['tlab'], on: { c32: 'a', c42: 'a', ob: 'a' }, txt: { qt: 'query of cats × t', tlab: 'every score × t', t00: '0', t01: '0', t02: '2.772 t', t10: '0', t11: '0', t12: '1.386 t', t20: '1', t21: '1', t22: '4ᵗ', t30: '→ 0', t31: '→ 0', t32: '→ 1', t40: '0', t41: '0', t42: '1·(4, 4)', out: '→ (4, 4)' }, led: [['t → ∞', 'output → (4, 4)']],
    fm: [['scaled scores', R`t\cdot(0,\,0,\,1.386)`], ['softmax weight on cats', R`\alpha_3=\frac{e^{1.386t}}{1+1+e^{1.386t}}=\frac{4^t}{2+4^t}`]], b: R`<p><b>Vote (slide 28):</b> multiply the query of cats by $t$, so every score is multiplied by $t$. As $t\to\infty$, the output becomes (a) the average of the values, (b) $v_3=(4,4)$, or (c) $(0,0)$?</p>
<p>The weight on cats is $\dfrac{4^t}{2+4^t}$. Watch it grow:</p>
<div class="eq">$$t=1:\;\tfrac{4}{6}=0.667\qquad t=2:\;\tfrac{16}{18}=0.889\qquad t=5:\;\tfrac{1024}{1026}=0.998$$</div>
<p>So $\alpha\to(0,0,1)$ and the output $\to1\cdot v_3=(4,4)$. The largest score takes all the weight: attention becomes a lookup.</p>
<div class="note ans"><b>Vote answer (b).</b></div>` },
  { t: 't → 0: a plain average', show: ['tlab'], on: { c30: 'a', c31: 'a', c32: 'a', ob: 'a' }, txt: { qt: 'query of cats × t', tlab: 'every score × t', t00: '0', t01: '0', t02: '→ 0', t10: '0', t11: '0', t12: '→ 0', t20: '1', t21: '1', t22: '1', t30: '1/3', t31: '1/3', t32: '1/3', t40: '⅓(4, 0)', t41: '⅓(0, 4)', t42: '⅓(4, 4)', out: '(2.67, 2.67)' }, led: [['t → 0', 'output → (2.67, 2.67)']],
    fm: [['all scores → 0', R`e^{0}=1\;\Rightarrow\;\alpha_j=\tfrac{1}{1+1+1}=\tfrac13`]], b: R`<p>Every score $\times\,t\to0$, so $e^{0}=1$ for all three words:</p>
<div class="eq">$$\alpha=\Big(\tfrac13,\,\tfrac13,\,\tfrac13\Big)$$</div>
<div class="eq">$$x=\tfrac{4+0+4}{3}=\tfrac83=2.67,\qquad y=\tfrac{0+4+4}{3}=\tfrac83=2.67$$</div>
<p>Equal weights give the plain average of the values. (Temperature in sampling is the same knob.)</p>` },
  { t: 'Causal mask: the output for dogs', hide: ['tlab'], on: { qb: 'i', c01: 'r', c02: 'r', c30: 'a', ob: 'a' }, txt: { qt: 'query of dogs', t00: 's₁', t01: '−∞', t02: '−∞', note: 'mask: later words get −∞ before the softmax', t10: 's₁/2', t11: '−∞', t12: '−∞', t20: 'e^(s₁/2)', t21: '0', t22: '0', t30: '1', t31: '0', t32: '0', t40: '1·(4, 0)', t41: '(0, 0)', t42: '(0, 0)', out: '(4, 0)' }, led: [['mask, dogs', 'output = (4, 0)']],
    fm: [['the mask, added before softmax', R`s_j=-\infty\text{ for every later word }j`], ['', R`e^{-\infty}=0`], ['softmax', R`\alpha_1=\frac{e^{s_1}}{e^{s_1}+0+0}=1`]], b: R`<p>Now the query is <b>dogs</b>, the first word. A language model's causal mask sets the scores of every <em>later</em> word (chase, cats) to $-\infty$ before the softmax:</p>
<div class="eq">$$e^{-\infty}=0\qquad\Longrightarrow\qquad\alpha=\frac{(e^{s_1},\;0,\;0)}{e^{s_1}+0+0}=(1,\,0,\,0)$$</div>
<div class="eq">$$\text{out}=1\cdot(4,0)+0\cdot(0,4)+0\cdot(4,4)=(4,\,0)=v_1\text{, exactly}$$</div>
<p>Whatever dogs' own score $s_1$ is, it doesn't matter: it's the only weight left.</p>` },
  { t: 'Why (c) (0, 0) is never possible', on: { ob: 'r' }, txt: { qt: 'query of cats', out: '(0, 0)?', note: 'never: weights are ≥ 0 and add up to 1' }, b: R`<p>Every weight is positive or 0, and they always add up to 1. So the output is always an <b>average of the values</b>: its x and y each lie between the smallest and largest value coordinates, and it sits inside the triangle with corners $(4,0)$, $(0,4)$, $(4,4)$.</p>
<p>$(0,0)$ is outside that triangle. The closest any output can get is $x+y\ge4$, but $0+0=0$. So (c) is impossible.</p>` },
]},
{ title: 'Two curves: high and close means underfitting', ref: '30–31', w: 900, h: 310, svg: curves, steps: [
  { t: 'Read the training curve first', on: { utr: 'a' }, show: ['gapU'], b: R`<p>After 50 epochs, training and validation loss are both about 1.9, close together. The <b>training</b> loss is high: the model can't even fit its own training data. That's <b>underfitting</b> (high bias).</p>
<p>What helps: a bigger network, longer training, a better learning rate, less regularization.</p>
<div class="note ans"><b>Vote answer (b).</b> Dropout is a regularizer, so it makes underfitting worse.</div>` },
  { t: 'For contrast: overfitting', show: ['gapU', 'over'], b: R`<p>Training loss keeps falling while validation loss turns up. That widening gap is overfitting (high variance).</p>
<p>Fixes: early stopping (the dashed line), weight decay, dropout, more data. Choose the stopping epoch on validation data, never the test set.</p>` },
]},
]});
})();
