(function () {
const X1 = [110, 110], X2 = [110, 270], H1 = [410, 110], H2 = [410, 270], U = [690, 190], LL = [835, 190], r = 30;
const E = { e11: [X1, H1], e21: [X2, H1], e12: [X1, H2], e22: [X2, H2], o1: [H1, U], o2: [H2, U] };
const LP = { e11: [245, 103], e21: [196, 228], e12: [196, 160], e22: [245, 263], o1: [540, 138], o2: [540, 262] };
const W = { e11: '1', e21: '1', e12: '−1', e22: '1', o1: '1', o2: '−1' };
const GR = { e11: '1', e21: '0.5', e12: '0', e22: '0', o1: '1', o2: '0' };
const NW = { e11: '0.9', e21: '0.95', e12: '−1', e22: '1', o1: '0.9', o2: '−1' };
function net() {
  let s = '';
  for (const k in E) s += EDGE(k, E[k][0], E[k][1], r);
  s += EDGE('uL', U, LL, r);
  for (const k in LP) {
    s += T(LP[k][0], LP[k][1], 'w = ' + W[k], { id: 'lw-' + k, c: 'h ts' });
    s += T(LP[k][0], LP[k][1], '∂ = ' + GR[k], { id: 'lg-' + k, c: 'h tb cB fx' });
    s += T(LP[k][0], LP[k][1], 'new ' + NW[k], { id: 'ln-' + k, c: 'h tb fx', st: 'fill:#2E8B3E' });
  }
  [['x1', X1, 'x₁'], ['x2', X2, 'x₂'], ['h1', H1, 'h₁'], ['h2', H2, 'h₂'], ['u', U, 'u'], ['L', LL, 'L']].forEach(([id, p, n]) => {
    s += CIR(p[0], p[1], r, { id: 'n-' + id, c: 'node' }) + T(p[0], p[1] + 6, n, { c: 'tb' });
  });
  s += T(72, 115, 'x₁ = 2', { id: 'v-x1', a: 'end', c: 'tb' }) + T(72, 275, 'x₂ = 1', { id: 'v-x2', a: 'end', c: 'tb' });
  s += T(410, 168, '', { id: 'v-h1', c: 'h' }) + T(410, 328, '', { id: 'v-h2', c: 'h' });
  s += T(690, 246, '', { id: 'v-u', c: 'h' }) + T(690, 268, '', { id: 'v-u2', c: 'h' });
  s += T(835, 246, '', { id: 'v-L', c: 'h' }) + T(835, 268, '', { id: 'v-L2', c: 'h tm' });
  s += T(448, 84, 'b = −1', { id: 'b-h1', a: 'start', c: 'tm' }) + T(448, 306, 'b = 0', { id: 'b-h2', a: 'start', c: 'tm' }) + T(690, 148, 'b = −2', { id: 'b-u', c: 'tm' });
  s += T(690, 124, '', { id: 'd-u', c: 'h tb cB' }) + T(410, 66, '', { id: 'd-h1', c: 'h tb cB' }) + T(410, 228, '', { id: 'd-h2', c: 'h tb cB' });
  s += T(835, 140, 'y = 0', { id: 'y', c: 'tm' });
  return s;
}
const hideW = ks => ks.map(k => 'lw-' + k);
const gr = ks => ks.map(k => 'lg-' + k);
const nw = ks => ks.map(k => 'ln-' + k);

/* ---------- lesson: piecewise linear ---------- */
const pl = (() => {
  let s = '';
  // left: ReLU
  s += LN(50, 260, 370, 260, { c: 'axis' }) + LN(210, 290, 210, 70, { c: 'axis' }) + T(210, 52, 'ReLU(t) = max(0, t)', { c: 'tb' });
  s += LN(60, 260, 210, 260, { id: 'relu0', st: 'stroke-width:4;stroke:#8E92A6' }) + LN(210, 260, 350, 120, { id: 'relu1', st: 'stroke-width:4;stroke:#8E92A6' });
  s += T(120, 248, 'off: output 0', { id: 'rl0', c: 'ts fx', st: 'fill:#4F55C4' }) + T(300, 210, 'on: output t', { id: 'rl1', c: 'ts fx', a: 'end', st: 'fill:#0F8F7E' });
  s += T(368, 278, 't', { c: 'tm' });
  // right: tent
  const X = t => 680 + t * 50, Y = v => 260 - v * 50;
  [['reg0', -3.5, -2, 'no unit on'], ['reg1', -2, 0, 'unit 1 on'], ['reg2', 0, 2, 'units 1, 2 on'], ['reg3', 2, 3.5, 'all 3 on']].forEach(([id, a, b, lab], i) => {
    s += RECT(X(a), 70, X(b) - X(a), 200, { id, c: 'fx', rx: 0, st: 'fill:' + ['#ECEDFB', '#E3F4F1', '#FCF1DC', '#FBE9E8'][i] + ';stroke:none' });
    s += T((X(a) + X(b)) / 2, 88, lab, { id: id + 't', c: 'ts fx' });
  });
  s += LN(500, 260, 865, 260, { c: 'axis' }) + LN(680, 290, 680, 100, { c: 'axis' });
  const pts = [[-3.5, 0], [-2, 0], [0, 2], [2, 0], [3.5, 0]];
  for (let i = 0; i < 4; i++) s += LN(X(pts[i][0]), Y(pts[i][1]), X(pts[i + 1][0]), Y(pts[i + 1][1]), { id: 'seg' + i, st: 'stroke-width:4;stroke:#1B1F3B' });
  [-2, 0, 2].forEach(t => s += T(X(t), 280, t, { c: 'tm' }));
  s += T(680, 52, 'f(x) = ReLU(x+2) − 2·ReLU(x) + ReLU(x−2)', { c: 'tb' });
  return s;
})();

/* ---------- lesson: delta chain ---------- */
const chain = (() => {
  let s = '';
  const bx = [[70, 'zb', 'z̄ = 0'], [380, 'ub', 'u = 0.5'], [690, 'Lb', 'L = 0.693']];
  bx.forEach(([x, id, lab]) => { s += RECT(x, 90, 150, 64, { id, c: 'node', rx: 10 }) + T(x + 75, 130, lab, { c: 'tb' }); });
  s += LN(222, 122, 376, 122, { id: 'f1', m: 'arr' }) + LN(532, 122, 686, 122, { id: 'f2', m: 'arr' });
  s += T(299, 110, 'u = σ(z̄)', { c: 'ts' }) + T(609, 110, 'L = −y ln u − (1−y) ln(1−u)', { c: 'ts' });
  s += PATH('M 686 172 Q 609 214 536 172', { id: 'b2', c: 'ln fx', m: 'arrR', st: 'stroke:#D9534F;stroke-width:2.5' });
  s += PATH('M 376 172 Q 299 214 226 172', { id: 'b1', c: 'ln fx', m: 'arrR', st: 'stroke:#D9534F;stroke-width:2.5' });
  s += T(609, 236, 'dL/du = −y/u + (1−y)/(1−u) = 2', { id: 'k2', c: 'tb cB fx' });
  s += T(299, 236, 'du/dz̄ = u(1−u) = 0.25', { id: 'k1', c: 'tb cB fx' });
  s += T(450, 40, '', { id: 'prod', c: 'tb fx', st: 'font-size:20px;fill:#0F8F7E' });
  return s;
})();

/* ---------- lesson: 1, 2, 3 ... 30 layers as a chain ---------- */
const blow = (() => {
  const Y = 170, R = v => 6 * Math.sqrt(v);
  const dot = (id, cx, v, lab, col) => G(id, CIR(cx, Y, R(v), { st: `fill:${col || '#D9534F'};stroke:none;opacity:${v === 1 ? 1 : .85}` }) + T(cx, Y + Math.max(R(v), 14) + 26, lab, { c: 'tb' }), 'fx');
  const blk = (id, x, k, sig, relu, tot, col) => G(id,
    RECT(x, Y - 50, 130, 100, { rx: 12, st: `fill:#fff;stroke:${col};stroke-width:2` }) +
    RECT(x + 8, Y - 20, 54, 40, { rx: 6, st: 'fill:#ECEDFB;stroke:#4F55C4' }) + T(x + 35, Y + 6, sig, { c: 'ts cA', st: 'font-weight:700' }) +
    RECT(x + 68, Y - 20, 54, 40, { rx: 6, st: 'fill:#FBE9E8;stroke:#D9534F' }) + T(x + 95, Y + 6, relu, { c: 'ts cB', st: 'font-weight:700' }) +
    T(x + 65, Y - 62, 'layer ' + k + ': ' + tot, { c: 'tb', st: 'fill:' + col }), 'fx');
  const ar = (x1, x2, id) => LN(x1, Y, x2, Y, { m: 'arr', id, c: 'fx' });
  let s = '';
  // step 1: inside one layer, with signal dots
  let u = '';
  [80, 140, 220, 280].forEach((y, i) => { u += CIR(100, y, 6, { st: 'fill:#D9534F' }) + LN(110, y, 316, 180 - (180 - y) * 0.12, { m: 'arr' }); });
  u += T(100, 188, '⋮', { c: 'tm', st: 'font-size:18px' }) + T(100, 316, 'n inputs, each size 1', { c: 'tm' }) + T(215, 66, 'each weight: variance σ² = 8/n', { c: 'tm' });
  u += CIR(350, 180, 30, { st: 'fill:#fff;stroke:#4F55C4;stroke-width:2.5' }) + T(350, 187, 'Σ', { c: 'tb cA', st: 'font-size:22px' }) + T(350, 236, 'n · σ² = 8', { c: 'tb cA' });
  u += LN(382, 180, 420, 180, { m: 'arr' }) + CIR(440, 180, R(8), { st: 'fill:#D9534F;opacity:.85' }) + T(440, 116, 'size 8', { c: 'tb' });
  u += LN(460, 180, 500, 180, { m: 'arr' }) + RECT(505, 146, 120, 68, { rx: 10, st: 'fill:#fff;stroke:#D9534F;stroke-width:2.5' }) + T(565, 176, 'ReLU', { c: 'tb cB' }) + T(565, 198, 'zeroes the − half', { c: 'ts cB' }) + T(565, 236, '8 × ½ = 4', { c: 'tb cB' });
  u += LN(627, 180, 700, 180, { m: 'arr' }) + CIR(730, 180, R(4), { st: 'fill:#D9534F;opacity:.85' }) + T(730, 230, 'size 4', { c: 'tb', st: 'font-size:19px' });
  u += T(450, 30, 'one ReLU layer multiplies the signal size by n·σ²/2 = 4', { c: 'tb' });
  s += G('unitg', u, 'fx');
  // chain: 3 layers (dot area = size)
  s += dot('d0', 40, 1, 'size 1') + ar(48, 73, 'a1') + blk('k1', 75, 1, 'Σ ×8', 'ReLU ×½', '×4', '#D9534F') + ar(207, 230, 'a2') + dot('d1', 245, 4, '4');
  s += ar(259, 283, 'a3') + blk('k2', 285, 2, 'Σ ×8', 'ReLU ×½', '×4', '#D9534F') + ar(417, 438, 'a4') + dot('d2', 465, 16, '16');
  s += ar(491, 513, 'a5') + blk('k3', 515, 3, 'Σ ×8', 'ReLU ×½', '×4', '#D9534F') + ar(647, 670, 'a6') + dot('d3', 720, 64, '64');
  // 30-layer view
  s += G('dots28', LN(495, Y, 650, Y, { st: 'stroke:#D9534F;stroke-width:3;stroke-dasharray:3 8' }) + T(572, Y - 18, '28 more layers', { c: 'tb cB' }) + T(572, Y + 30, 'each one ×4', { c: 'ts cB' }), 'fx');
  s += G('giant', PATH('M 700 0 Q 655 172 700 345 L 900 345 L 900 0 Z', { st: 'fill:#D9534F;opacity:.85;stroke:none' }) +
    T(800, 150, '4³⁰', { c: 'tb', st: 'fill:#fff;font-size:30px' }) + T(800, 180, '≈ 10¹⁸', { c: 'tb', st: 'fill:#fff;font-size:22px' }) + T(800, 214, 'doesn’t fit', { c: 'ts', st: 'fill:#fff' }) + T(800, 234, 'on any screen', { c: 'ts', st: 'fill:#fff' }), 'fx');
  // backward pass arrows
  let b = LN(775, 285, 25, 285, { st: 'stroke:#D9534F;stroke-width:3', m: 'arrR' });
  [580, 350, 140].forEach(x => b += RECT(x - 58, 271, 116, 28, { rx: 14, st: 'fill:#fff;stroke:#D9534F;stroke-width:1.5' }) + T(x, 290, 'Wᵀ, gate: ×4', { c: 'ts cB', st: 'font-weight:700' }));
  b += T(775, 275, 'gradient 1', { c: 'ts cB', a: 'end' }) + T(25, 275, '64', { c: 'tb cB', a: 'start' });
  s += G('back', b, 'fx');
  // He init chain
  let h = '';
  [[40, 1], [245, 1], [465, 1], [720, 1]].forEach(([cx], i) => h += CIR(cx, Y, 6, { st: 'fill:#0F8F7E' }) + T(cx, Y + 40, 'size 1', { c: 'tb cT' }));
  [[75, 1], [285, 2], [515, 3]].forEach(([x, k]) => h += RECT(x, Y - 50, 130, 100, { rx: 12, st: 'fill:#fff;stroke:#0F8F7E;stroke-width:2' }) +
    RECT(x + 8, Y - 20, 54, 40, { rx: 6, st: 'fill:#ECEDFB;stroke:#4F55C4' }) + T(x + 35, Y + 6, 'Σ ×2', { c: 'ts cA', st: 'font-weight:700' }) +
    RECT(x + 68, Y - 20, 54, 40, { rx: 6, st: 'fill:#FBE9E8;stroke:#D9534F' }) + T(x + 95, Y + 6, 'ReLU ×½', { c: 'ts cB', st: 'font-weight:700' }) + T(x + 65, Y - 62, 'layer ' + k + ': ×1', { c: 'tb cT' }));
  [[48, 73], [207, 237], [253, 283], [417, 457], [473, 513], [647, 712]].forEach(([a, c]) => h += LN(a, Y, c, Y, { m: 'arr' }));
  h += T(450, 300, 'σ² = 2/n:  Σ gives n·(2/n) = 2, ReLU halves it, so ×1 every layer, even 30 of them', { c: 'tb cT' });
  s += G('he', h, 'fx');
  return s;
})();

const check = (() => {
  let s = '';
  ['Forward first', 'Start from δ = u − y', 'Gate at every ReLU', 'Shape check', 'Subtract, check sign'].forEach((t, i) => {
    const x = 20 + i * 176;
    s += RECT(x, 70, 160, 110, { id: 'c' + i, c: 'node', rx: 12 }) + T(x + 80, 112, i + 1, { c: 'tb', st: 'font-size:26px;fill:#C27C0E' }) + T(x + 80, 150, t, { c: 'tb' });
    if (i < 4) s += LN(x + 162, 125, x + 174, 125, { m: 'arr' });
  });
  return s;
})();

SECTIONS.push({ title: 'Running a network forward and backward', lessons: [
{ title: 'Is a ReLU network piecewise linear?', ref: '4–5', w: 900, h: 300, svg: pl, steps: [
  { t: 'What the question is really asking', b: R`<p>The statement says: a network whose hidden layers use ReLU and whose output layer is linear computes a <em>piecewise linear</em> function of its input. ALWAYS, SOMETIMES or NEVER?</p>
<p>First be precise about the term. A function is piecewise linear if you can cut its input space into regions so that, inside each region, the function is <em>affine</em>: a matrix times the input plus a constant. The graph is made of flat pieces (lines in 1D, planes in 2D) joined at kinks. It doesn't have to be one line, and it is allowed to be nonlinear overall.</p>` },
  { t: 'Linear layers are trivially fine', b: R`<p>A linear layer computes</p><div class="eq">$$h = Wx + b,$$</div><p>which is affine everywhere: one piece, no kinks. So the linear layers can't be what breaks the property. The only nonlinear ingredient in the network is the ReLU, and that's where the reasoning has to happen.</p>` },
  { t: 'ReLU is two straight pieces', on: { relu0: 'i', relu1: 'a' }, show: ['rl0', 'rl1'], b: R`<p>Look at the graph on the left.</p><div class="eq">$$\mathrm{ReLU}(t)=\max(0,t)=\begin{cases}0 & t<0 \quad\text{(off)}\\ t & t\ge 0\quad\text{(on)}\end{cases}$$</div><p>Each branch is a straight line. ReLU is nonlinear because of the kink at 0, but it is not curved anywhere. Keep "nonlinear" and "curved" apart in your head; the question is testing exactly that distinction.</p>` },
  { t: 'Freeze the on/off pattern', show: ['reg0', 'reg1', 'reg2', 'reg3', 'reg0t', 'reg1t', 'reg2t', 'reg3t'], b: R`<p>Here is the key move. Pick an input and record which hidden units are on. In a small neighbourhood that pattern doesn't change, so every ReLU behaves like multiplying by a fixed 1 or 0. Write that as a diagonal 0/1 matrix $D$:</p>
<div class="eq">$$\mathrm{ReLU}(\bar v)=D\,\bar v,\qquad D=\mathrm{diag}(1\text{ if on},\,0\text{ if off}).$$</div>
<p>Then the whole one-hidden-layer network is</p>
<div class="eq">$$f(x)=W_1 D (W_0x+b_1)+b_2=\underbrace{(W_1DW_0)}_{\text{one matrix}}\,x+\underbrace{(W_1Db_1+b_2)}_{\text{one constant}}.$$</div>
<p>Affine. The regions are exactly the sets of inputs sharing an on/off pattern (the shaded bands on the right). Deeper networks work the same way, one $D$ per layer.</p>` },
  { t: 'See it on a small example', on: { seg0: 'i', seg1: 'a', seg2: 'm', seg3: 'r' }, b: R`<p>The right-hand function uses three ReLU units. In each band the active units are fixed, so the function is one straight segment there. It only bends where some unit switches on (at $x=-2,0,2$).</p>
<p>Two segments are slanted and two are flat, but none of them curve. That's what "piecewise linear" means in practice.</p>` },
  { t: 'The answer, written for full marks', b: R`<div class="note ans"><b>ALWAYS.</b> Linear layers and ReLU are both piecewise linear, and a composition of piecewise linear functions is piecewise linear. Equivalently: fixing which units are on turns every ReLU into a 0/1 multiplication, so in that region the network is one affine map.</div>
<p>On grading: "ALWAYS" with no reason earns 1 of 3. Write one sentence like the one above.</p>
<p>Why the statement insists on a linear output: put a sigmoid at the end and the output curves, so it's no longer piecewise linear. ReLU hidden layers alone never produce a curve.</p>` },
]},
{ title: 'Forward pass on the network', ref: '6–7', w: 900, h: 345, svg: net(), steps: [
  { t: 'The network and its notation', on: { 'n-x1': 'i', 'n-x2': 'i' }, led: [['$x$', '(2, 1)'], ['$y$', '0']], b: R`<p>Two inputs, two ReLU hidden units, one sigmoid output, and a cross-entropy loss. The parameters are</p>
<div class="eq">$$W_0=\begin{bmatrix}1&1\\-1&1\end{bmatrix},\; b_1=\begin{bmatrix}-1\\0\end{bmatrix},\; W_1=\begin{bmatrix}1&-1\end{bmatrix},\; b_2=-2,\quad x=\begin{bmatrix}2\\1\end{bmatrix},\; y=0.$$</div>
<p>Two conventions to say out loud. <b>Row $j$ of $W_0$ holds the weights going into hidden unit $j$.</b> And a bar means "before the nonlinearity": $\bar v_1$ is the pre-activation, $v_1=\mathrm{ReLU}(\bar v_1)$ is what comes out; likewise $\bar z$ and $u=\sigma(\bar z)$.</p>` },
  { t: 'Hidden unit 1: row 1 of W₀ times x', on: { e11: 'a', e21: 'a', 'n-h1': 'a' }, txt: { 'v-h1': 'v̄ = 2' }, led: [['$\\bar v_{1,1}$', '2']], b: R`<p>Hidden unit 1 receives $x_1$ through weight $W_0[1,1]=1$ and $x_2$ through $W_0[1,2]=1$, then adds its bias $-1$:</p>
<div class="eq">$$\bar v_{1,1}=(1)(2)+(1)(1)+(-1)=3-1=2.$$</div>
<p>That's a dot product of row 1 with $x$, plus the bias. Run your finger along the row while you say it.</p>` },
  { t: 'Hidden unit 2, then the whole vector', on: { e12: 'a', e22: 'a', 'n-h2': 'a' }, txt: { 'v-h1': 'v̄ = 2', 'v-h2': 'v̄ = −1' }, led: [['$\\bar v_1$', '(2, −1)']], b: R`<p>Same thing with row 2:</p><div class="eq">$$\bar v_{1,2}=(-1)(2)+(1)(1)+0=-1.$$</div>
<p>In matrix form, both at once:</p><div class="eq">$$\bar v_1=W_0x+b_1=\begin{bmatrix}1&1\\-1&1\end{bmatrix}\begin{bmatrix}2\\1\end{bmatrix}+\begin{bmatrix}-1\\0\end{bmatrix}=\begin{bmatrix}3\\-1\end{bmatrix}+\begin{bmatrix}-1\\0\end{bmatrix}=\begin{bmatrix}2\\-1\end{bmatrix}.$$</div>
<p>Shape check: $(2\times2)(2\times1)=(2\times1)$, one number per hidden unit.</p>
<div class="note"><b>Watch out.</b> Multiplying columns instead of rows computes $W_0^\top x=(1,3)$, a different answer. And don't drop the bias.</div>` },
  { t: 'ReLU: unit 2 switches off', on: { 'n-h2': 'r', 'n-h1': 'a' }, txt: { 'v-h1': 'v̄ = 2 → v = 2', 'v-h2': 'v̄ = −1 → v = 0' }, led: [['$v_1$', '(2, 0)']], b: R`<p>Apply ReLU entrywise:</p><div class="eq">$$v_1=\mathrm{ReLU}(\bar v_1)=(\max(0,2),\,\max(0,-1))=(2,\,0).$$</div>
<p>Unit 1 is <b>on</b> (it passes its value). Unit 2 is <b>off</b> because its input was negative, so it outputs 0. Circle unit 2 on the board. It's responsible for both zero gradients later on, so it's worth flagging now.</p>` },
  { t: 'Output pre-activation z̄', on: { o1: 'a', o2: 'a', 'n-u': 'a' }, txt: { 'v-h1': 'v = 2', 'v-h2': 'v = 0', 'v-u': 'z̄ = 0' }, led: [['$\\bar z$', '0']], b: R`<p>The output unit is one more weighted sum:</p>
<div class="eq">$$\bar z=W_1v_1+b_2=(1)(2)+(-1)(0)+(-2)=2+0-2=0.$$</div>
<p>Notice that the $-1$ weight from unit 2 contributes nothing, because it multiplies $v_{1,2}=0$.</p>` },
  { t: 'Sigmoid turns z̄ into a probability', on: { 'n-u': 'a' }, txt: { 'v-h1': 'v = 2', 'v-h2': 'v = 0', 'v-u': 'z̄ = 0', 'v-u2': 'u = 0.5' }, led: [['$u$', '0.5']], b: R`<div class="eq">$$u=\sigma(\bar z)=\frac{1}{1+e^{-\bar z}}=\frac{1}{1+e^{0}}=\frac{1}{1+1}=\frac12.$$</div>
<p>The only fact needed is $e^0=1$. Interpretation: the model says "probability 0.5 that the label is 1". It's a coin flip, which makes sense because $\bar z=0$ sits exactly at the middle of the sigmoid.</p>` },
  { t: 'Loss: how wrong was a 50/50 guess?', on: { uL: 'a', 'n-L': 'a' }, txt: { 'v-u': 'z̄ = 0', 'v-u2': 'u = 0.5', 'v-L': 'L = ln 2 ≈ 0.693', 'v-L2': 'truth y = 0' }, led: [['$L$', 'ln 2 = 0.693']], b: R`<p>Binary cross-entropy:</p>
<div class="eq">$$L=-y\ln u-(1-y)\ln(1-u).$$</div>
<p>With $y=0$ the first term vanishes, leaving</p>
<div class="eq">$$L=-\ln(1-0.5)=-\ln\tfrac12=\ln 2\approx0.693.$$</div>
<p>Why $-\ln\frac12=\ln2$: $\ln\frac12=\ln1-\ln2=-\ln2$, and the minus signs cancel. Worth remembering: <b>0.693 is the loss of a 50/50 guess</b>. Every value in the box on the right gets reused in the backward pass, which is why we wrote them all down.</p>` },
]},
{ title: 'The first step back: δ = u − y', ref: '8–9', w: 900, h: 260, svg: chain, steps: [
  { t: 'Why we start at z̄', on: { zb: 'a' }, b: R`<p>Every parameter in the network influences the loss only through $\bar z$. So $\delta=\dfrac{\partial L}{\partial \bar z}$ is the one number every other gradient will be built from. Compute it once and reuse it.</p>
<p>$\bar z$ reaches $L$ in two hops: $\bar z\to u\to L$. The chain rule says the rates multiply:</p>
<div class="eq">$$\frac{\partial L}{\partial\bar z}=\frac{\partial L}{\partial u}\cdot\frac{\partial u}{\partial\bar z}.$$</div>
<p>An everyday reading: if $u$ moves by 0.25 per unit of $\bar z$, and $L$ moves by 2 per unit of $u$, then $L$ moves by $0.25\times2=0.5$ per unit of $\bar z$.</p>` },
  { t: 'Link 1: how the loss responds to u', on: { b2: 'r' }, show: ['b2', 'k2'], b: R`<p>Differentiate the cross-entropy using $\frac{d}{du}\ln u=\frac1u$ and $\frac{d}{du}\ln(1-u)=-\frac{1}{1-u}$:</p>
<div class="eq">$$\frac{\partial L}{\partial u}=-\frac{y}{u}+\frac{1-y}{1-u}.$$</div>
<p>At our numbers ($y=0$, $u=0.5$): $\;0+\dfrac{1}{0.5}=2$. The loss rises when $u$ rises, which is right because the truth is 0.</p>` },
  { t: 'Link 2: the slope of the sigmoid', on: { b1: 'r' }, show: ['b1', 'k1'], b: R`<p>The sigmoid has a famously tidy derivative. With $\sigma(z)=(1+e^{-z})^{-1}$:</p>
<div class="eq">$$\sigma'(z)=\frac{e^{-z}}{(1+e^{-z})^2}=\underbrace{\frac{1}{1+e^{-z}}}_{\sigma(z)}\cdot\underbrace{\frac{e^{-z}}{1+e^{-z}}}_{1-\sigma(z)}\;\Longrightarrow\;\frac{\partial u}{\partial\bar z}=u(1-u).$$</div>
<p>At $u=0.5$: $0.5\times0.5=0.25$. That's the steepest the sigmoid ever gets.</p>` },
  { t: 'Multiply: the denominators cancel', show: ['prod'], txt: { prod: 'δ = 2 × 0.25 = 0.5 = u − y' }, b: R`<div class="eq">$$\delta=\Big(-\frac{y}{u}+\frac{1-y}{1-u}\Big)\,u(1-u)=-y(1-u)+(1-y)u=u-y.$$</div>
<p>Expand the last step if a student asks: $-y+yu+u-yu=u-y$. So</p>
<div class="eq">$$\delta=u-y=0.5-0=0.5.$$</div>
<p>Check it against the two links: $2\times0.25=0.5$. Same number. The error signal is simply <b>prediction minus truth</b>.</p>` },
  { t: 'Why this pairing matters', show: ['prod'], b: R`<p>This cancellation is the reason sigmoid outputs are paired with cross-entropy. Compare squared error $L=\tfrac12(u-y)^2$:</p>
<div class="eq">$$\frac{\partial L}{\partial\bar z}=(u-y)\,u(1-u).$$</div>
<p>The extra factor $u(1-u)$ goes to 0 when $u$ is near 0 or 1. So a model that is <em>confidently wrong</em> ($u\approx1$, $y=0$) gets almost no gradient and learning stalls. Cross-entropy removes that factor, so a big mistake gives a big push.</p>
<div class="note why"><b>Same shape for multiclass.</b> Softmax with cross-entropy gives $\nabla_z L=p-e_y$: predicted probabilities minus the one-hot label. You'll see this in Section 2.</div>` },
]},
{ title: 'The backward pass, gradient by gradient', ref: '10–11', w: 900, h: 345, svg: net(), steps: [
  { t: 'Three rules do all the work', b: R`<p>Once $\delta$ is known, everything else follows from three rules. Each is just the chain rule applied to one kind of operation.</p>
<p><b>1. A weight's gradient</b> = (error arriving at its output end) × (the input it multiplied):</p>
<div class="eq">$$\frac{\partial L}{\partial W_1}=\delta\,v_1^\top,\qquad \frac{\partial L}{\partial W_0}=\frac{\partial L}{\partial\bar v_1}\,x^\top.$$</div>
<p><b>2. Back through a matrix</b>: multiply by its transpose, so the error goes back along the same wires:</p>
<div class="eq">$$\frac{\partial L}{\partial v_1}=W_1^\top\delta.$$</div>
<p><b>3. Back through a ReLU</b>: a gate that passes where the unit was on and blocks where it was off:</p>
<div class="eq">$$\frac{\partial L}{\partial\bar v_1}=\frac{\partial L}{\partial v_1}\odot\mathrm{ReLU}'(\bar v_1).$$</div>
<p>Biases multiply the constant 1, so a bias's gradient is just the error at its unit.</p>` },
  { t: 'Start at the output: δ = 0.5', on: { 'n-u': 'r', uL: 'r' }, show: ['d-u'], txt: { 'd-u': 'δ = u − y = 0.5', 'v-h1': 'v = 2', 'v-h2': 'v = 0' }, led: [['$\\delta$', '0.5']], b: R`<p>From the previous lesson, the error arriving at the output unit is</p><div class="eq">$$\delta=\frac{\partial L}{\partial\bar z}=u-y=0.5.$$</div>
<p>Write it at the top of the board. Every gradient below is $0.5$ times something.</p>` },
  { t: 'Output weights and bias', on: { o1: 'r', o2: 'r' }, show: gr(['o1', 'o2']), hide: hideW(['o1', 'o2']), led: [['$\\partial L/\\partial W_1$', '(1, 0)'], ['$\\partial L/\\partial b_2$', '0.5']], b: R`<p>Rule 1: error at the output end ($\delta$) times the input each weight multiplied ($v_1$):</p>
<div class="eq">$$\frac{\partial L}{\partial W_1}=\delta\,v_1^\top=0.5\,(2,\;0)=(1,\;0),\qquad \frac{\partial L}{\partial b_2}=\delta=0.5.$$</div>
<p>Why this is true: $\bar z=W_{1,1}v_{1,1}+W_{1,2}v_{1,2}+b_2$, so $\partial\bar z/\partial W_{1,1}=v_{1,1}=2$. Then the chain rule gives $0.5\times2=1$. The second entry is $0.5\times0=0$.</p>` },
  { t: 'Send the error back to the hidden units', on: { o1: 'r', o2: 'r', 'n-h1': 'r', 'n-h2': 'r' }, show: ['d-h1', 'd-h2'], txt: { 'd-h1': '∂L/∂v = 0.5', 'd-h2': '∂L/∂v = −0.5' }, led: [['$\\partial L/\\partial v_1$', '(0.5, −0.5)']], b: R`<p>Rule 2. The error flows back along the same wires it came forward on, scaled by each wire's weight:</p>
<div class="eq">$$\frac{\partial L}{\partial v_1}=W_1^\top\delta=\begin{bmatrix}1\\-1\end{bmatrix}(0.5)=\begin{bmatrix}0.5\\-0.5\end{bmatrix}.$$</div>
<p>Read it as: "if $v_{1,1}$ went up by a little, $\bar z$ would go up by 1 times that, so $L$ would rise at rate $0.5$". Unit 2's wire has weight $-1$, so its signal flips sign.</p>` },
  { t: 'The ReLU gate', on: { 'n-h2': 'r', 'n-h1': 'a' }, txt: { 'd-h1': '∂L/∂v̄ = 0.5 (open)', 'd-h2': '∂L/∂v̄ = 0 (closed)', 'v-h1': 'v̄ = 2 → slope 1', 'v-h2': 'v̄ = −1 → slope 0' }, led: [['$\\partial L/\\partial\\bar v_1$', '(0.5, 0)']], b: R`<p>Rule 3. ReLU's slope is 1 where its input was positive and 0 where it was negative. Our inputs were $\bar v_1=(2,-1)$, so</p>
<div class="eq">$$\mathrm{ReLU}'(\bar v_1)=(1,\;0),\qquad \frac{\partial L}{\partial\bar v_1}=(0.5,\,-0.5)\odot(1,\,0)=(0.5,\;0).$$</div>
<p>$\odot$ means entry-by-entry multiplication. The gate on unit 2 is shut: whatever error arrives, nothing passes through. <b>This is the line where people lose points.</b> Circle the slope vector on the board.</p>` },
  { t: 'First-layer weights: an outer product', on: { e11: 'r', e21: 'r', e12: 'r', e22: 'r' }, show: gr(['e11', 'e21', 'e12', 'e22']), hide: hideW(['e11', 'e21', 'e12', 'e22']), led: [['$\\partial L/\\partial W_0$', '[[1, 0.5], [0, 0]]'], ['$\\partial L/\\partial b_1$', '(0.5, 0)']], b: R`<p>Rule 1 again. Entry $(j,i)$ of the gradient is (error at hidden unit $j$) × (input $x_i$). As a matrix, that's a column times a row:</p>
<div class="eq">$$\frac{\partial L}{\partial W_0}=\frac{\partial L}{\partial\bar v_1}\,x^\top=\begin{bmatrix}0.5\\0\end{bmatrix}\begin{bmatrix}2&1\end{bmatrix}=\begin{bmatrix}1&0.5\\0&0\end{bmatrix},\qquad \frac{\partial L}{\partial b_1}=\frac{\partial L}{\partial\bar v_1}=(0.5,\,0).$$</div>
<p>On the diagram: the line $x_1\to h_1$ gets $0.5\times2=1$, $x_2\to h_1$ gets $0.5\times1=0.5$, and both lines into $h_2$ get 0.</p>` },
  { t: 'Shape check and the classic slip', on: { 'n-h2': 'r' }, b: R`<p>Every gradient has the shape of its parameter: $W_0$ is $2\times2$, so $\partial L/\partial W_0$ is $2\times2$; $W_1$ is $1\times2$, so its gradient is $1\times2$. If a shape doesn't match, a transpose is missing.</p>
<div class="note"><b>Watch out.</b> Skip the ReLU gate and row 2 becomes $(-0.5)(2,1)=(-1,-0.5)$ instead of $(0,0)$. That single omission is the most common mistake on this question.</div>
<p>The whole backward pass is six lines of bookkeeping: $\delta$, then $W_1$ and $b_2$, then back through $W_1^\top$, then the gate, then $W_0$ and $b_1$.</p>` },
]},
{ title: 'Two zeros, two different reasons', ref: '12–13', w: 900, h: 345, svg: net(), steps: [
  { t: 'Same unit, two different zeros', on: { 'n-h2': 'r' }, show: gr(['e11', 'e21', 'e12', 'e22', 'o1', 'o2']), hide: hideW(['e11', 'e21', 'e12', 'e22', 'o1', 'o2']), txt: { 'v-h1': 'v̄ = 2, v = 2', 'v-h2': 'v̄ = −1, v = 0' }, b: R`<p>Two gradients came out zero, and both involve hidden unit 2:</p>
<div class="eq">$$\frac{\partial L}{\partial W_1}=(1,\;\boxed{0}),\qquad \frac{\partial L}{\partial W_0}=\begin{bmatrix}1&0.5\\\boxed{0}&\boxed{0}\end{bmatrix}.$$</div>
<p>It's tempting to say "ReLU killed it" for both. That's only half right. One zero is about the weight <em>leaving</em> unit 2, the other is about the weights <em>entering</em> it.</p>` },
  { t: 'Zero #1: the weight from unit 2 to the output', on: { o2: 'r', 'n-h2': 'r' }, show: gr(['o2']), hide: hideW(['o2']), txt: { 'v-h2': 'v₁,₂ = 0' }, b: R`<p>Rule 1 for this weight:</p>
<div class="eq">$$\frac{\partial L}{\partial W_{1,2}}=\delta\cdot v_{1,2}=0.5\times0=0.$$</div>
<p>The error at the output is <em>not</em> zero: it's 0.5. The gradient is zero because the value this weight multiplies is zero. The weight contributes $W_{1,2}\cdot0$ to $\bar z$, and $W_{1,2}\cdot0=0$ whatever $W_{1,2}$ is. Wiggling it changes nothing.</p>` },
  { t: 'Zero #2: the weights into unit 2', on: { e12: 'r', e22: 'r', 'n-h2': 'r' }, show: ['d-h2'], txt: { 'd-h2': 'arrives −0.5 → gate 0 → 0', 'v-h2': 'v̄ = −1 (slope 0)' }, b: R`<p>Here the inputs are fine ($x=(2,1)$, both nonzero). The problem is upstream in the error. The error arriving at unit 2 was $-0.5$, but unit 2's input was $-1$, where ReLU is flat:</p>
<div class="eq">$$\frac{\partial L}{\partial\bar v_{1,2}}=(-0.5)\cdot\mathrm{ReLU}'(-1)=(-0.5)(0)=0\;\Rightarrow\;\frac{\partial L}{\partial W_0[2,:]}=0\cdot(2,\,1)=(0,\,0).$$</div>
<p>Intuition: nudge either weight into unit 2 a little and $\bar v_{1,2}$ stays negative, so $v_{1,2}$ stays 0 and the loss doesn't move.</p>` },
  { t: 'The vote, and what a dead unit is', b: R`<div class="note ans"><b>Vote answer (b):</b> the entry of $\partial L/\partial W_1$ is zero because the value it multiplies, $v_{1,2}$, is zero.</div>
<div class="note why"><b>Why (c) is wrong.</b> Zero gradients here don't mean the loss is at a minimum. Other gradients are not zero: $\partial L/\partial b_2=0.5$.</div>
<p>If a unit's input is negative for <em>every</em> training example, its incoming weights never receive gradient and never change. That unit is a <b>dead ReLU</b>. This is one reason people use careful initialization, smaller learning rates, or variants like leaky ReLU.</p>` },
]},
{ title: 'One gradient descent step', ref: '14–15', w: 900, h: 345, svg: net(), steps: [
  { t: 'The update rule', b: R`<p>Gradient descent moves every parameter a small step <em>against</em> its gradient:</p>
<div class="eq">$$\theta\leftarrow\theta-\eta\,\frac{\partial L}{\partial\theta},\qquad \eta=0.1.$$</div>
<p>The minus sign is the whole idea: the gradient points in the direction that <em>increases</em> the loss, so we go the other way. A parameter with zero gradient doesn't move.</p>` },
  { t: 'Update the output layer', on: { o1: 'g', o2: 'g' }, show: nw(['o1', 'o2']), hide: hideW(['o1', 'o2']), txt: { 'b-u': 'b = −2.05' }, led: [['$W_1$', '(0.9, −1)'], ['$b_2$', '−2.05']], b: R`<div class="eq">$$W_1=(1,\,-1)-0.1\,(1,\,0)=(0.9,\,-1),\qquad b_2=-2-0.1(0.5)=-2.05.$$</div>
<p>The weight from unit 2 had zero gradient, so it stays at $-1$.</p>` },
  { t: 'Update the first layer', on: { e11: 'g', e21: 'g' }, show: nw(['e11', 'e21', 'e12', 'e22']), hide: hideW(['e11', 'e21', 'e12', 'e22']), txt: { 'b-h1': 'b = −1.05' }, led: [['$W_0$ row 1', '(0.9, 0.95)'], ['$W_0$ row 2', '(−1, 1) unchanged'], ['$b_1$', '(−1.05, 0)']], b: R`<div class="eq">$$\begin{aligned}W_0[1,:]&=(1,\,1)-0.1\,(1,\,0.5)=(0.9,\,0.95)\\ W_0[2,:]&=(-1,\,1)-0.1\,(0,\,0)=(-1,\,1)\\ b_1&=(-1,\,0)-0.1\,(0.5,\,0)=(-1.05,\,0)\end{aligned}$$</div>
<p>Everything attached to the dead unit is frozen this step.</p>` },
  { t: 'Run the forward pass again', on: { 'n-h1': 'a', 'n-u': 'a' }, txt: { 'v-h1': 'v̄ = 1.7 → v = 1.7', 'v-h2': 'v̄ = −1 → v = 0', 'v-u': 'z̄ = −0.52' }, led: [['new $\\bar z$', '−0.52']], b: R`<div class="eq">$$\bar v_{1,1}=0.9(2)+0.95(1)-1.05=1.8+0.95-1.05=1.7$$</div>
<p>Unit 2 still gets $(-1)(2)+(1)(1)+0=-1$, so it's still off.</p>
<div class="eq">$$\bar z=0.9(1.7)+(-1)(0)-2.05=1.53-2.05=-0.52.$$</div>` },
  { t: 'Did the loss go down?', on: { 'n-u': 'a', 'n-L': 'a' }, txt: { 'v-h1': 'v = 1.7', 'v-h2': 'v = 0', 'v-u': 'z̄ = −0.52', 'v-u2': 'u = 0.37', 'v-L': 'L = 0.47', 'v-L2': 'was 0.693' }, led: [['new $u$', '0.37'], ['new $L$', '0.47']], b: R`<p>You don't need to compute $u$ to answer this. The label is $y=0$, so we want $u$ small, which means we want $\bar z$ small. $\bar z$ went from $0$ to $-0.52$: the right direction.</p>
<p>If asked for the actual numbers:</p>
<div class="eq">$$u=\sigma(-0.52)=\frac{1}{1+e^{0.52}}\approx\frac{1}{2.68}\approx0.373,\qquad L=-\ln(1-0.373)\approx0.467.$$</div>
<p>The loss fell from $0.693$ to $0.467$ in one step.</p>
<div class="note"><b>Sign check.</b> If $\bar z$ had moved up instead, you added the gradient instead of subtracting it.</div>` },
]},
{ title: '30 ReLU layers: 1, 2, 3 … 30', ref: '16–17', w: 900, h: 345, svg: blow, steps: [
  { t: 'Inside one ReLU layer', show: ['unitg'], b: R`<p>Think of the signal as a dot whose <b>area</b> is its size (size = average squared value, the variance). Each input dot has size 1.</p>
<p><b>The sum makes it 8× bigger.</b> The unit computes $\bar v=\sum_{i=1}^{n}w_ih_i$. Each term is a random weight times an input, and the weights are independent. When you add independent random terms, their sizes add, so $n$ terms each of size $\sigma^2\cdot1$ give</p>
<div class="eq">$$\mathrm{Var}(\bar v)=n\,\sigma^2=n\cdot\frac{8}{n}=8.$$</div>
<p><b>ReLU cuts it in half.</b> $\bar v$ is negative about half the time, and ReLU replaces those values with 0, so half the size survives: $8\times\tfrac12=4$.</p>
<div class="eq">$$\text{one layer: }\;\times\frac{n\sigma^2}{2}=\times4.$$</div>` },
  { t: 'One layer: 1 → 4', hide: ['unitg'], show: ['d0', 'a1', 'k1', 'a2', 'd1'], b: R`<p>Now shrink that whole picture into one box: a $\Sigma$ that multiplies the size by 8 and a ReLU that halves it. A dot of size 1 goes in and a dot of size 4 comes out.</p>
<div class="eq">$$1\xrightarrow{\;\times4\;}4$$</div>` },
  { t: 'Two layers: 1 → 4 → 16', show: ['a3', 'k2', 'a4', 'd2'], b: R`<p>Layer 2 is an identical box. It doesn't know or care that its input is already 4. It multiplies by 4 again:</p>
<div class="eq">$$1\xrightarrow{\times4}4\xrightarrow{\times4}16=4^2.$$</div>
<p>This is the key idea: <b>layers multiply</b>. Two layers give $4\times4=16$, not $4+4=8$.</p>` },
  { t: 'Three layers: 1 → 4 → 16 → 64', show: ['a5', 'k3', 'a6', 'd3'], b: R`<div class="eq">$$1\to4\to16\to64=4^3.$$</div>
<p>Look at how fast the dot grows: each box quadruples it. Three layers in, the signal is already 64 times its starting size.</p>` },
  { t: '30 layers: 4³⁰ ≈ 10¹⁸', hide: ['a5', 'k3', 'a6', 'd3'], show: ['dots28', 'giant'], b: R`<p>Keep going for 28 more boxes. After 30 layers the size is</p>
<div class="eq">$$4^{30}=(2^2)^{30}=2^{60}=(2^{10})^6\approx(10^3)^6=10^{18}.$$</div>
<p>On this picture's scale, that dot would be more than a million kilometres wide. All you can see is the edge of it.</p>
<div class="note"><b>Watch out.</b> $4\times30=120$ (option a) treats the 30 boxes as adding. Each box multiplies.</div>` },
  { t: 'The gradient goes through the same boxes backward', hide: ['dots28', 'giant'], show: ['a5', 'k3', 'a6', 'd3', 'back'], b: R`<p>In the backward pass, each layer multiplies the error by $W^\top$ (back through the weights) and by the ReLU gate (0 or 1). That has the same effect on size: $\times n\sigma^2$ from the weights, $\times\tfrac12$ from the gate, so $\times4$ per layer, now going right to left.</p>
<p>By the time the gradient reaches layer 1 of a 30-layer network it's about $10^{18}$ times too big. One update step throws the weights wildly off, and the loss jumps around or becomes NaN. That's an <b>exploding gradient</b>.</p>` },
  { t: 'The fix: make every box ×1', hide: ["d0", "a1", "k1", "a2", "d1", "a3", "k2", "a4", "d2", "a5", "k3", "a6", "d3", "back"], show: ['he'], b: R`<p>Choose the weight variance so that each box multiplies by exactly 1:</p>
<div class="eq">$$\frac{n\sigma^2}{2}=1\;\Longrightarrow\;\sigma^2=\frac{2}{n}\qquad\text{(He initialization).}$$</div>
<p>Now the $\Sigma$ multiplies by $n\cdot\frac2n=2$, the ReLU halves it, and the dot stays the same size through every layer, forward and backward. The 2 in $2/n$ is there precisely because ReLU throws away half.</p>
<p>The opposite mistake, $\sigma^2=0.5/n$, makes every box $\times\tfrac14$: the dot shrinks to $10^{-18}$ and the gradient <b>vanishes</b>.</p>` },
]},
{ title: 'Backprop by hand: the exam checklist', ref: '18', w: 900, h: 240, svg: check, steps: [
  { t: 'Five habits that collect the points', on: { c0: 'a', c1: 'a', c2: 'a', c3: 'a', c4: 'a' }, b: R`<p><b>1. Forward first.</b> Write every value, before and after each nonlinearity ($\bar v,v,\bar z,u,L$). The backward pass reuses all of them.</p>
<p><b>2. Start from $\delta=u-y$</b> and apply the three rules from the output back to the input.</p>
<p><b>3. Gate at every ReLU.</b> Slope 1 where the input was positive, 0 elsewhere.</p>
<p><b>4. Shape check.</b> Every gradient has the shape of its parameter.</p>
<p><b>5. Subtract, then check the sign.</b> Did $\bar z$ move toward the label?</p>
<p>If students remember one thing: write every forward value, and multiply by the ReLU slope at every ReLU.</p>` },
]},
]});
})();
