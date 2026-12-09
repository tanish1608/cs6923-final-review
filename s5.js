(function () {
const sometimes = (() => {
  let s = '';
  const jit = [[0, 0], [-14, 8], [12, 10], [8, -12], [-10, -10]];
  [[0, 'run 1'], [460, 'run 2']].forEach(([ox, lab]) => {
    s += T(210 + ox, 28, lab, { c: 'tb' });
    [[120, 90], [300, 90], [120, 230], [300, 230]].forEach(([cx, cy]) => jit.forEach(([a, b]) => s += CIR(cx + a + ox, cy + b, 5, { st: 'fill:#1B1F3B' })));
  });
  s += G('run1', `<ellipse cx="210" cy="90" rx="140" ry="42" style="fill:none;stroke:#4F55C4;stroke-width:2.5"/><ellipse cx="120" cy="230" rx="40" ry="34" style="fill:none;stroke:#D9534F;stroke-width:2.5"/><ellipse cx="300" cy="230" rx="40" ry="34" style="fill:none;stroke:#0F8F7E;stroke-width:2.5"/>` + T(210, 292, 'merges the top two groups', { c: 'ts' }), 'fx');
  s += G('run2', `<ellipse cx="580" cy="160" rx="42" ry="120" style="fill:none;stroke:#4F55C4;stroke-width:2.5"/><ellipse cx="760" cy="90" rx="40" ry="34" style="fill:none;stroke:#D9534F;stroke-width:2.5"/><ellipse cx="760" cy="230" rx="40" ry="34" style="fill:none;stroke:#0F8F7E;stroke-width:2.5"/>` + T(670, 292, 'merges the left two groups', { c: 'ts' }), 'fx');
  return s;
})();

const X = t => 70 + t * 52, PTS = [0, 2, 3, 9, 10, 14];
function line(withCenters) {
  let s = LN(50, 140, 830, 140, { c: 'axis' });
  
  PTS.forEach(t => s += CIR(X(t), 140, 11, { id: 'pt' + t, c: 'node solid' }) + T(X(t), 110, t, { c: 'ts' }));
  if (withCenters) {
    s += G('c1', `<polygon points="${X(0)},176 ${X(0) - 11},196 ${X(0) + 11},196" style="fill:#4F55C4"/>` + T(X(0), 218, 'c₁', { c: 'tb cA' }));
    s += G('c2', `<polygon points="${X(3)},176 ${X(3) - 11},196 ${X(3) + 11},196" style="fill:#D9534F"/>` + T(X(3), 218, 'c₂', { c: 'tb cB' }));
  }
  return s;
}
const km = (() => {
  let s = line(true);
  s += G('mid', LN(X(1.5), 60, X(1.5), 250, { st: 'stroke:#C27C0E;stroke-width:2;stroke-dasharray:6 4' }) + T(X(1.5) + 6, 72, 'halfway between centers', { c: 'ts cM', a: 'start' }), 'fx');
  s += T(450, 270, '', { id: 'st', c: 'tb' });
  return s;
})();

const cost = (() => {
  let s = line(false);
  s += `<polygon points="${X(5 / 3)},176 ${X(5 / 3) - 11},196 ${X(5 / 3) + 11},196" style="fill:#4F55C4"/>` + T(X(5 / 3), 218, '5/3', { c: 'tb cA' });
  s += `<polygon points="${X(11)},176 ${X(11) - 11},196 ${X(11) + 11},196" style="fill:#D9534F"/>` + T(X(11), 218, '11', { c: 'tb cB' });
  const seg = (id, a, c, lab, col, y) => G(id, LN(X(a), y, X(c), y, { st: `stroke:${col};stroke-width:3` }) + LN(X(a), y - 6, X(a), y + 6, { st: `stroke:${col};stroke-width:2` }) + T((X(a) + X(c)) / 2, y - 8, lab, { c: 'ts', st: 'fill:' + col }), 'fx');
  s += seg('g1a', 0, 5 / 3, '25/9', '#4F55C4', 40) + seg('g1b', 2, 5 / 3, '1/9', '#4F55C4', 62) + seg('g1c', 3, 5 / 3, '16/9', '#4F55C4', 84);
  s += seg('g2a', 9, 11, '4', '#D9534F', 40) + seg('g2b', 10, 11, '1', '#D9534F', 62) + seg('g2c', 14, 11, '9', '#D9534F', 84);
  s += T(450, 262, '', { id: 'tot', c: 'tb' });
  return s;
})();

const pca = (() => {
  const O = [380, 185], S = 45;
  let s = LN(O[0] - 190, O[1], O[0] + 190, O[1], { c: 'axis' }) + LN(O[0], O[1] + 150, O[0], O[1] - 165, { c: 'axis' });
  s += `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${Math.sqrt(6) * S}" ry="${S}" transform="rotate(-63.43 ${O[0]} ${O[1]})" style="fill:#F2F3F8;stroke:#B9BCCB;stroke-width:1.5"/>`;
  s += T(O[0] + 190, O[1] + 20, 'x₁', { c: 'tm' }) + T(O[0] + 12, O[1] - 160, 'x₂', { c: 'tm', a: 'start' });
  const u1 = [0.4472, -0.8944], u2 = [0.8944, 0.4472], L1 = Math.sqrt(6) * S, L2 = S;
  s += G('u1', LN(O[0], O[1], O[0] + u1[0] * L1, O[1] + u1[1] * L1, { st: 'stroke:#0F8F7E;stroke-width:4', m: 'arrT' }) + T(O[0] + u1[0] * L1 + 10, O[1] + u1[1] * L1, 'u₁ ∝ (1, 2), λ₁ = 6', { c: 'tb cT h', a: 'start' }), 'fx');
  s += G('u2', LN(O[0], O[1], O[0] + u2[0] * L2 * 1.4, O[1] + u2[1] * L2 * 1.4, { st: 'stroke:#4F55C4;stroke-width:4', m: 'arr' }) + T(O[0] + u2[0] * L2 * 1.4 + 8, O[1] + u2[1] * L2 * 1.4 + 18, 'u₂ ∝ (2, −1), λ₂ = 1', { c: 'tb cA h', a: 'start' }), 'fx');
  s += T(700, 80, 'S = [[2, 2], [2, 5]]', { c: 'tb', a: 'start' });
  s += T(700, 140, 'S·(1, 2) = (6, 12) = 6·(1, 2)', { id: 'k1', c: 'ts fx', a: 'start' });
  s += T(700, 170, 'S·(2, −1) = (2, −1) = 1·(2, −1)', { id: 'k2', c: 'ts fx', a: 'start' });
  s += T(700, 220, 'total variance = 2 + 5 = 7', { id: 'k3', c: 'ts fx', a: 'start' });
  s += T(700, 250, 'first component: 6/7 = 85.7%', { id: 'k4', c: 'tb cT fx', a: 'start' });
  return s;
})();

const proj = (() => {
  const O = [280, 300], S = 55, P = (a, b) => [O[0] + a * S, O[1] - b * S];
  let s = LN(O[0] - 30, O[1], O[0] + 240, O[1], { c: 'axis' }) + LN(O[0], O[1] + 20, O[0], O[1] - 280, { c: 'axis' });
  s += LN(...P(-0.3, -0.6), ...P(2.6, 5.2), { st: 'stroke:#B9E3DB;stroke-width:3' }) + T(P(2.6, 5.2)[0] + 8, P(2.6, 5.2)[1] + 14, 'direction u₁', { c: 'ts cT', a: 'start' });
  const x = P(3, 1), p = P(1, 2);
  s += LN(O[0], O[1], x[0], x[1], { m: 'arr', st: 'stroke:#1B1F3B;stroke-width:2.5' }) + CIR(x[0], x[1], 6, { st: 'fill:#1B1F3B' }) + T(x[0] + 10, x[1] + 6, 'x = (3, 1)', { c: 'tb', a: 'start' });
  s += G('sc', LN(O[0], O[1], p[0], p[1], { st: 'stroke:#0F8F7E;stroke-width:5' }) + T((O[0] + p[0]) / 2 - 12, (O[1] + p[1]) / 2, 'score √5', { c: 'tb cT h', a: 'end' }), 'fx');
  s += G('rc', CIR(p[0], p[1], 7, { st: 'fill:#0F8F7E' }) + T(p[0] - 12, p[1] - 8, 'x̂ = (1, 2)', { c: 'tb cT h', a: 'end' }), 'fx');
  s += G('er', LN(p[0], p[1], x[0], x[1], { st: 'stroke:#D9534F;stroke-width:3;stroke-dasharray:6 4' }) + T((p[0] + x[0]) / 2 + 14, (p[1] + x[1]) / 2 - 6, 'error (2, −1)', { c: 'tb cB h', a: 'start' }) +
    `<polyline points="${p[0] + 0.894 * 12},${p[1] + 0.447 * 12} ${p[0] + 0.894 * 12 + 0.447 * 12},${p[1] + 0.447 * 12 - 0.894 * 12} ${p[0] + 0.447 * 12},${p[1] - 0.894 * 12}" style="fill:none;stroke:#626781;stroke-width:1.5"/>`, 'fx');
  s += G('py', T(720, 70, '‖x‖² = 3² + 1² = 10', { c: 'tb' }) + RECT(595, 90, 125, 40, { rx: 0, st: 'fill:#0F8F7E;stroke:none' }) + RECT(720, 90, 125, 40, { rx: 0, st: 'fill:#D9534F;stroke:none' }) +
    T(657, 116, 'kept 5', { c: 'tb', st: 'fill:#fff' }) + T(782, 116, 'lost 5', { c: 'tb', st: 'fill:#fff' }) + T(720, 160, 'score² + error² = total', { c: 'ts' }), 'fx');
  return s;
})();

const comps = (() => {
  let s = LN(90, 260, 840, 260, { c: 'axis' });
  const cum = [50, 75, 90, 95, 100], ev = [10, 5, 3, 1, 1];
  cum.forEach((c, i) => {
    const x = 130 + i * 145, h = c * 2.1;
    s += RECT(x, 260 - h, 80, h, { id: 'cb' + i, c: 'fx', rx: 3, st: 'fill:' + (i === 2 ? '#0F8F7E' : '#B9E3DB') + ';stroke:none' }) + T(x + 40, 252 - h, c + '%', { id: 'cv' + i, c: 'tb fx' });
    s += T(x + 40, 282, (i + 1) + (i ? ' components' : ' component'), { c: 'ts' }) + T(x + 40, 300, 'λ = ' + ev[i], { c: 'tm' });
  });
  s += LN(90, 260 - 90 * 2.1, 840, 260 - 90 * 2.1, { id: 'l90', c: 'fx', st: 'stroke:#D9534F;stroke-width:2;stroke-dasharray:6 4' }) + T(838, 260 - 90 * 2.1 - 8, '90%', { id: 'l90t', c: 'tb cB fx', a: 'end' });
  return s;
})();

const G1 = { 'pt0': 'i', 'pt2': 'i', 'pt3': 'i', 'pt9': 'r', 'pt10': 'r', 'pt14': 'r' };
const dtab = (c1, c2, rows) => '<table class="tbl"><tr><th>point</th><th>distance to c₁ = ' + c1 + '</th><th>distance to c₂ = ' + c2 + '</th><th>joins</th></tr>' + rows.map(([x, a, b, j]) => `<tr><td>${x}</td><td>${a}</td><td>${b}</td><td><b>${j}</b></td></tr>`).join('') + '</table>';
SECTIONS.push({ title: 'k-means and PCA', lessons: [
{ title: 'Same clusters from two starts? SOMETIMES', ref: '51–52', w: 900, h: 300, svg: sometimes, steps: [
  { t: 'When two starts agree', b: R`<p>k-means always stops, but where it stops depends on the starting centers. With two well-separated groups and $k=2$, almost every start finds the same two groups.</p>` },
  { t: 'Four groups, k = 3: run 1', show: ['run1'], b: R`<p>Four natural groups but only three centers, so one pair must share a center. In run 1, the top two groups get merged.</p>` },
  { t: 'Run 2 merges a different pair', show: ['run1', 'run2'], b: R`<p>From another start, the left two groups get merged instead. Both results are stable, so the two runs end with different clusters.</p>
<div class="note ans"><b>Vote answer (b): SOMETIMES.</b> Give one example each way. In practice, run several starts and keep the lowest cost.</div>` },
]},
{ title: 'k-means by hand: two rounds, then nothing changes', ref: '53–54', w: 900, h: 310, svg: km, steps: [
  { t: 'Iteration 1, assign (c₁ = 0, c₂ = 3)', show: ['mid'], on: { pt0: 'i', pt2: 'r', pt3: 'r', pt9: 'r', pt10: 'r', pt14: 'r' }, txt: { st: '{0} | {2, 3, 9, 10, 14}' }, led: [['start', 'c₁ = 0, c₂ = 3']], b: R`<p>Points $0,2,3,9,10,14$, starting centers $c_1=0$, $c_2=3$. <b>Assign</b> each point to its nearest center:</p>
` + dtab(0, 3, [[0, '0', '3', 'c₁'], [2, '2', '1', 'c₂'], [3, '3', '0', 'c₂'], [9, '9', '6', 'c₂'], [10, '10', '7', 'c₂'], [14, '14', '11', 'c₂']]) + R`<p>Groups: $\{0\}$ and $\{2,3,9,10,14\}$. Point 2 is the one to check: it's 1 from $c_2$ but 2 from $c_1$.</p>` },
  { t: 'Iteration 1, update', show: ['mid'], on: { pt0: 'i', pt2: 'r', pt3: 'r', pt9: 'r', pt10: 'r', pt14: 'r', c2: 'r' }, mv: { c2: [4.6 * 52, 0] }, txt: { st: 'c₁ = 0, c₂ = 7.6' }, led: [['iteration 1', 'c₁ = 0, c₂ = 7.6']], b: R`<p><b>Update</b>: move each center to the mean of its group.</p>
<div class="eq">$$c_1=\frac{0}{1}=0,\qquad c_2=\frac{2+3+9+10+14}{5}=\frac{38}{5}=7.6$$</div>` },
  { t: 'Iteration 2, assign (c₁ = 0, c₂ = 7.6)', show: ['mid'], mv: { c2: [4.6 * 52, 0], mid: [2.3 * 52, 0] }, on: G1, txt: { st: '{0, 2, 3} | {9, 10, 14}' }, b: dtab(0, 7.6, [[0, '0', '7.6', 'c₁'], [2, '2', '5.6', 'c₁'], [3, '3', '4.6', 'c₁'], [9, '9', '1.4', 'c₂'], [10, '10', '2.4', 'c₂'], [14, '14', '6.4', 'c₂']]) + R`<p>Points 2 and 3 switch to $c_1$. Groups: $\{0,2,3\}$ and $\{9,10,14\}$.</p>` },
  { t: 'Iteration 2, update', show: ['mid'], mv: { c1: [(5 / 3) * 52, 0], c2: [8 * 52, 0], mid: [2.3 * 52, 0] }, on: G1, txt: { st: 'c₁ = 1.67, c₂ = 11' }, led: [['iteration 2', 'c₁ = 1.67, c₂ = 11']], b: R`<div class="eq">$$c_1=\frac{0+2+3}{3}=\frac53\approx1.67,\qquad c_2=\frac{9+10+14}{3}=\frac{33}{3}=11$$</div>` },
  { t: 'Iteration 3: nothing changes, stop', show: ['mid'], mv: { c1: [(5 / 3) * 52, 0], c2: [8 * 52, 0], mid: [(19 / 3 - 1.5) * 52, 0] }, on: G1, txt: { st: 'same groups → converged' }, led: [['final', '{0, 2, 3}, {9, 10, 14}']], b: dtab('1.67', 11, [[0, '1.67', '11', 'c₁'], [2, '0.33', '9', 'c₁'], [3, '1.33', '8', 'c₁'], [9, '7.33', '2', 'c₂'], [10, '8.33', '1', 'c₂'], [14, '12.33', '3', 'c₂']]) + R`<p>Every point stays in its group, so the centers won't move. Final clusters: $\{0,2,3\}$ with center 1.67 and $\{9,10,14\}$ with center 11.</p>` },
]},
{ title: 'The final cost, and why k-means always stops', ref: '55–56', w: 900, h: 310, svg: cost, steps: [
  { t: 'Cost of group {0, 2, 3}', on: { pt0: 'i', pt2: 'i', pt3: 'i' }, show: ['g1a', 'g1b', 'g1c'], txt: { tot: 'group 1: 42/9 ≈ 4.67' }, led: [['group 1', '4.67']], b: R`<p>The cost is the total squared distance from each point to its own center:</p>
<div class="eq">$$J=\sum_i\big(x_i-c_{\text{group}(i)}\big)^2$$</div>
<p>Center $\tfrac53$:</p>
<div class="eq">$$\Big(0-\tfrac53\Big)^2+\Big(2-\tfrac53\Big)^2+\Big(3-\tfrac53\Big)^2=\tfrac{25}{9}+\tfrac19+\tfrac{16}{9}=\tfrac{42}{9}\approx4.67$$</div>` },
  { t: 'Cost of group {9, 10, 14}, and the total', on: { pt9: 'r', pt10: 'r', pt14: 'r' }, show: ['g1a', 'g1b', 'g1c', 'g2a', 'g2b', 'g2c'], txt: { tot: 'J = 4.67 + 14 = 18.67' }, led: [['group 2', '14'], ['total $J$', '18.67']], b: R`<p>Center 11:</p>
<div class="eq">$$(9-11)^2+(10-11)^2+(14-11)^2=4+1+9=14$$</div>
<div class="eq">$$J=\tfrac{42}{9}+14=4.67+14=18.67$$</div>` },
  { t: 'Why it always stops', show: ['g1a', 'g1b', 'g1c', 'g2a', 'g2b', 'g2c'], txt: { tot: 'J never goes up; finitely many groupings' }, b: R`<p><b>Assign</b> (centers fixed): the nearest center is the cheapest choice for each point, so $J$ can't go up.</p>
<p><b>Update</b> (groups fixed): the mean minimizes the sum of squared distances, so $J$ can't go up.</p>
<p>There are finitely many groupings, so it must stop, but maybe at a local minimum. The cost can't choose $k$: it falls to 0 at $k=n$.</p>` },
]},
{ title: 'PCA: check eigenvectors by multiplying', ref: '57–58', w: 900, h: 340, svg: pca, steps: [
  { t: 'Check (1, 2)', show: ['u1', 'k1'], b: R`<p>PCA's directions are the eigenvectors of the covariance matrix, and the variance along each is its eigenvalue: $Su=\lambda u$. To check a candidate, multiply it by $S$ and see if you get a multiple of it.</p>
<div class="eq">$$S=\begin{bmatrix}2&2\\2&5\end{bmatrix},\qquad S\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}2\cdot1+2\cdot2\\2\cdot1+5\cdot2\end{bmatrix}=\begin{bmatrix}6\\12\end{bmatrix}=6\begin{bmatrix}1\\2\end{bmatrix}$$</div>
<p>So $\lambda_1=6$.</p>` },
  { t: 'Check (2, −1)', show: ['u1', 'k1', 'u2', 'k2'], b: R`<div class="eq">$$S\begin{bmatrix}2\\-1\end{bmatrix}=\begin{bmatrix}2\cdot2+2\cdot(-1)\\2\cdot2+5\cdot(-1)\end{bmatrix}=\begin{bmatrix}2\\-1\end{bmatrix}=1\cdot\begin{bmatrix}2\\-1\end{bmatrix}$$</div>
<p>So $\lambda_2=1$. Unit vectors: $u_1=(1,2)/\sqrt5$, $u_2=(2,-1)/\sqrt5$. Dividing by $\sqrt5$ doesn't change $\lambda$.</p>` },
  { t: 'Variance explained', show: ['u1', 'k1', 'u2', 'k2', 'k3', 'k4'], led: [['$\\lambda_1,\\lambda_2$', '6, 1'], ['explained by $u_1$', '6/7 = 85.7%']], b: R`<p>Total variance is the sum of the eigenvalues, which equals the trace (sum of the diagonal):</p>
<div class="eq">$$6+1=7=2+5,\qquad\text{fraction from }u_1=\frac67=0.857$$</div>` },
]},
{ title: 'Score, reconstruction, error: kept + lost = total', ref: '58', w: 900, h: 340, svg: proj, steps: [
  { t: 'Score along u₁', show: ['sc'], led: [['score $z$', '√5 ≈ 2.236']], b: R`<div class="eq">$$z=u_1^\top x=\frac{(1)(3)+(2)(1)}{\sqrt5}=\frac{5}{\sqrt5}=\sqrt5\approx2.236$$</div>` },
  { t: 'Reconstruction', show: ['sc', 'rc'], led: [['$\\hat x$', '(1, 2)']], b: R`<div class="eq">$$\hat x=z\,u_1=\sqrt5\cdot\frac{(1,\,2)}{\sqrt5}=(1,\,2)$$</div>` },
  { t: 'Squared error', show: ['sc', 'rc', 'er'], led: [['error²', '5']], b: R`<div class="eq">$$\|x-\hat x\|^2=(3-1)^2+(1-2)^2=4+1=5$$</div>
<p>The error $(2,-1)$ points along $u_2$, perpendicular to $u_1$.</p>` },
  { t: 'Kept + lost = total', show: ['sc', 'rc', 'er', 'py'], b: R`<div class="eq">$$\|x\|^2=3^2+1^2=10=\underbrace{z^2}_{5}+\underbrace{\|x-\hat x\|^2}_{5}$$</div>
<p>Pythagoras. The total is fixed, so the direction that keeps the most variance also loses the least. That's why PCA's two definitions agree.</p>` },
]},
{ title: 'How many components for 90%? Three', ref: '59–60', w: 0, h: 0, svg: '', steps: [
  { t: 'Running total of variance explained', led: [['components for 90%', '3']], b: R`<p>Eigenvalues $(10,5,3,1,1)$. Each component explains $\lambda_k/\sum\lambda$:</p>
<div class="eq">$$\sum\lambda=10+5+3+1+1=20$$</div>
<div class="eq">$$\frac{10}{20}=50\%,\qquad\frac{10+5}{20}=75\%,\qquad\frac{10+5+3}{20}=\frac{18}{20}=90\%\;\checkmark$$</div>
<div class="note ans"><b>Vote answer (b): three components.</b></div>` },
  { t: 'Standardize first', b: R`<p>Multiply one feature by 1000 and its variance grows by $1000^2=10^6$, so the first component swings toward it. That's units, not data.</p>
<div class="note"><b>Practice 1(d): SOMETIMES.</b> If the first component already pointed along that axis, it doesn't move.</div>` },
]},
]});
})();
