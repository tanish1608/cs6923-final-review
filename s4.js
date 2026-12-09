(function () {
const gini = (() => {
  let s = '';
  const box = (id, x, y, w, lab, sub) => RECT(x - w / 2, y - 24, w, 48, { id, c: 'node', rx: 10 }) + T(x, y + 2, lab, { c: 'tb' }) + (sub ? T(x, y + 44, sub, { id: id + 's', c: 'ts fx' }) : '');
  s += T(230, 24, 'Split A', { c: 'tb', st: 'fill:#C27C0E' }) + T(670, 24, 'Split B', { c: 'tb', st: 'fill:#C27C0E' });
  [['rA', 230], ['rB', 670]].forEach(([id, x]) => s += box(id, x, 70, 130, '6+ / 2−', ''));
  s += T(450, 75, 'parent Gini = 0.375', { id: 'pg', c: 'tb cM fx' });
  s += LN(200, 95, 145, 170, { m: 'arr' }) + LN(260, 95, 315, 170, { m: 'arr' }) + LN(640, 95, 585, 170, { m: 'arr' }) + LN(700, 95, 755, 170, { m: 'arr' });
  s += box('aL', 130, 195, 110, '4+', 'pure → 0') + box('aR', 330, 195, 130, '2+ / 2−', '1 − ¼ − ¼ = 0.5');
  s += box('bL', 570, 195, 110, '2−', 'pure → 0') + box('bR', 770, 195, 110, '6+', 'pure → 0');
  s += T(230, 290, '½ · 0 + ½ · 0.5 = 0.25', { id: 'wA', c: 'tb fx' }) + T(670, 290, '¼ · 0 + ¾ · 0 = 0', { id: 'wB', c: 'tb fx' });
  return s;
})();

const knn = (() => {
  const X = t => 100 + t * 100;
  let s = LN(70, 160, 830, 160, { c: 'axis' });
  for (let t = 0; t <= 7; t++) s += LN(X(t), 155, X(t), 165, { c: 'axis' }) + T(X(t), 192, t, { c: 'tm' });
  [[1, 'A'], [2, 'A'], [4, 'B'], [5, 'B'], [6, 'A']].forEach(([t, l]) => {
    s += CIR(X(t), 160, 22, { id: 'rg' + t, st: 'fill:none;stroke:none' });
    s += CIR(X(t), 160, 14, { st: 'fill:' + (l === 'A' ? '#4F55C4' : '#D9534F') }) + T(X(t), 165, l, { c: 'ts', st: 'fill:#fff;font-weight:700' });
  });
  s += G('q', LN(X(4.4), 60, X(4.4), 140, { st: 'stroke:#0F8F7E;stroke-width:3;stroke-dasharray:6 4' }) + T(X(4.4), 50, 'new point', { c: 'ts cT' }));
  s += T(450, 240, '', { id: 'res', c: 'tb' });
  s += T(450, 268, '', { id: 'res2', c: 'ts tm' });
  return s;
})();

const boost = (() => {
  let s = LN(90, 280, 830, 280, { c: 'axis' });
  const Yp = v => 280 - v * 22, xs = [200, 450, 700], y = [3, 5, 10], p0 = [6, 6, 6], p1 = [5, 5, 8];
  xs.forEach((x, i) => {
    s += RECT(x - 40, Yp(p0[i]), 80, 280 - Yp(p0[i]), { id: 'pa' + i, rx: 2, st: 'fill:#E3F4F1;stroke:#0F8F7E;stroke-width:1.5' });
    s += RECT(x - 40, Yp(p1[i]), 80, 280 - Yp(p1[i]), { id: 'pb' + i, c: 'fx', rx: 2, st: 'fill:#C7EAE3;stroke:#0F8F7E;stroke-width:2' });
    s += LN(x - 55, Yp(y[i]), x + 55, Yp(y[i]), { st: 'stroke:#1B1F3B;stroke-width:3' }) + T(x + 62, Yp(y[i]) + 5, 'y = ' + y[i], { c: 'tb', a: 'start' });
    s += LN(x, Yp(p0[i]), x, Yp(y[i]), { id: 'ra' + i, c: 'fx', st: 'stroke:#D9534F;stroke-width:3;stroke-dasharray:5 3' });
    if (p1[i] !== y[i]) s += LN(x + 20, Yp(p1[i]), x + 20, Yp(y[i]), { id: 'rb' + i, c: 'fx', st: 'stroke:#D9534F;stroke-width:3;stroke-dasharray:5 3' });
    s += T(x, 302, 'example ' + (i + 1), { c: 'tm' });
    s += T(x - 46, Yp(p0[i]) + 20, 'ŷ = 6', { id: 'la' + i, c: 'ts', a: 'end' });
    s += T(x - 46, Yp(p1[i]) + 20, 'ŷ = ' + p1[i], { id: 'lb' + i, c: 'ts fx', a: 'end' });
  });
  s += T(450, 30, '', { id: 'top', c: 'tb' });
  let t = '';
  t += T(130, 40, 'what the tree is trained on', { c: 'tb' }) + T(130, 60, 'residuals r = y − ŷ', { c: 'ts cB' });
  [['example 1', '3 − 6 = −3'], ['example 2', '5 − 6 = −1'], ['example 3', '10 − 6 = 4']].forEach(([e, r], i) => {
    const y = 90 + i * 58;
    t += RECT(30, y, 200, 44, { rx: 8, st: 'fill:#FBE9E8;stroke:#D9534F' }) + T(42, y + 27, e, { c: 'ts', a: 'start' }) + T(220, y + 27, 'r = ' + r, { c: 'tb cB', a: 'end' });
  });
  t += LN(236, 150, 336, 108, { m: 'arr' });
  t += RECT(340, 72, 230, 66, { rx: 12, st: 'fill:#FCF1DC;stroke:#C27C0E;stroke-width:2' }) + T(455, 98, 'one split (a stump)', { c: 'tb', st: 'fill:#C27C0E' }) + T(455, 122, 'examples 1, 2  |  example 3', { c: 'ts' });
  t += LN(410, 140, 372, 192, { m: 'arr' }) + LN(500, 140, 592, 192, { m: 'arr' });
  t += RECT(262, 196, 220, 92, { rx: 12, c: 'node' }) + T(372, 220, 'left leaf: examples 1, 2', { c: 'ts' }) + T(372, 246, 'residuals −3, −1', { c: 'ts cB' }) + T(372, 274, 'average = (−3 + (−1))/2 = −2', { c: 'tb' });
  t += RECT(498, 196, 190, 92, { rx: 12, c: 'node' }) + T(593, 220, 'right leaf: example 3', { c: 'ts' }) + T(593, 246, 'residual 4', { c: 'ts cB' }) + T(593, 274, 'average = 4/1 = 4', { c: 'tb' });
  t += LN(690, 242, 714, 242, { m: 'arr' });
  t += RECT(718, 192, 176, 100, { rx: 12, st: 'fill:#E3F4F1;stroke:#0F8F7E;stroke-width:2' }) + T(806, 220, 'the tree predicts', { c: 'ts' }) + T(806, 250, 'h = (−2, −2, 4)', { c: 'tb cT', st: 'font-size:18px' }) + T(806, 274, 'ex 1, ex 2, ex 3', { c: 'tm' });
  t += T(450, 304, 'each leaf predicts the average residual of the examples that land in it', { c: 'ts' });
  return G('bars', s) + G('treeg', t, 'fx');
})();

const forest = (() => {
  let s = T(170, 34, 'random forest: deep trees, in parallel, averaged', { c: 'ts' });
  [60, 150, 240].forEach(x => s += `<polygon points="${x + 35},50 ${x},150 ${x + 70},150" style="fill:#ECEDFB;stroke:#4F55C4;stroke-width:1.5"/>`);
  s += T(170, 172, 'average', { c: 'ts cA' });
  s += T(170, 214, 'boosting: small trees, in sequence, added', { c: 'ts' });
  [50, 150, 250].forEach((x, i) => s += `<polygon points="${x + 25},230 ${x},270 ${x + 50},270" style="fill:#FCF1DC;stroke:#C27C0E;stroke-width:1.5"/>` + (i < 2 ? LN(x + 55, 252, x + 92, 252, { m: 'arr' }) : ''));
  s += G('oobg', (() => {
    let g = T(650, 34, '200 trees; teal = never saw example i', { c: 'ts' });
    let seed = 7, picked = new Set();
    while (picked.size < 74) { seed = (seed * 9301 + 49297) % 233280; picked.add(Math.floor(seed / 233280 * 200)); }
    for (let k = 0; k < 200; k++) { const r = Math.floor(k / 20), c = k % 20; g += RECT(470 + c * 18, 50 + r * 20, 14, 14, { rx: 2, st: picked.has(k) ? 'fill:#0F8F7E;stroke:none' : 'fill:#E4E5EC;stroke:none' }); }
    g += T(650, 268, '≈ 0.368 × 200 ≈ 74 trees', { c: 'tb cT' });
    return g;
  })(), 'fx');
  return s;
})();

SECTIONS.push({ title: 'Neighbors, trees, forests and boosting', lessons: [
{ title: 'Gini impurity: the tree picks split B', ref: '42–43', w: 900, h: 310, svg: gini, steps: [
  { t: 'Parent node: 6+ / 2−', show: ['pg'], led: [['parent', '0.375']], b: R`<p>Gini impurity of a group with class shares $p_c$:</p>
<div class="eq">$$G=1-\sum_c p_c^2$$</div>
<p>It's 0 for a pure group and 0.5 for a 50/50 two-class group. The parent has 6 positives and 2 negatives out of 8:</p>
<div class="eq">$$G=1-\Big(\frac68\Big)^2-\Big(\frac28\Big)^2=1-0.5625-0.0625=0.375$$</div>` },
  { t: 'Split A', on: { aL: 'a', aR: 'r' }, show: ['pg', 'aLs', 'aRs', 'wA'], led: [['split A', '0.25']], b: R`<p>A split is scored by the children's impurity, each weighted by its share of the examples:</p>
<div class="eq">$$G_{\text{split}}=\frac{n_L}{n}G_L+\frac{n_R}{n}G_R$$</div>
<p>Left: 4 positives, pure, $G_L=0$. Right: 2+ / 2−:</p>
<div class="eq">$$G_R=1-\Big(\frac24\Big)^2-\Big(\frac24\Big)^2=1-0.25-0.25=0.5$$</div>
<div class="eq">$$G_A=\frac48(0)+\frac48(0.5)=0.25$$</div>` },
  { t: 'Split B', on: { bL: 'a', bR: 'a' }, show: ['pg', 'aLs', 'aRs', 'wA', 'bLs', 'bRs', 'wB'], led: [['split B', '0']], b: R`<p>Left: 2 negatives, pure. Right: 6 positives, pure.</p>
<div class="eq">$$G_B=\frac28(0)+\frac68(0)=0$$</div>
<div class="note ans"><b>Vote answer (b): split B</b>, the lowest weighted impurity ($0<0.25$).</div>
<div class="note"><b>Watch out.</b> Weight each side by its share. Don't just add the two impurities.</div>` },
]},
{ title: 'Nearest neighbors on a number line', ref: '44–45', w: 900, h: 290, svg: knn, steps: [
  { t: 'x = 4.4, k = 1', on: { rg4: 'a' }, txt: { res: 'k = 1 → nearest is 4 (B) → predict B', res2: 'distances: 4 → 0.4, 5 → 0.6, 6 → 1.6, 2 → 2.4, 1 → 3.4' }, b: R`<p>Training points: A at 1, 2, 6; B at 4, 5. k-NN predicts the majority label among the $k$ closest points, with distance $|x-x_i|$.</p>
<div class="eq">$$|4.4-4|=0.4,\;\;|4.4-5|=0.6,\;\;|4.4-6|=1.6,\;\;|4.4-2|=2.4,\;\;|4.4-1|=3.4$$</div>
<p>The nearest is 4 (B), so predict <b>B</b>.</p>` },
  { t: 'x = 4.4, k = 3', on: { rg4: 'a', rg5: 'a', rg6: 'a' }, txt: { res: 'k = 3 → {4, 5, 6} = B, B, A → predict B' }, b: R`<p>The three smallest distances are 0.4, 0.6 and 1.6, i.e. points 4, 5, 6 with labels B, B, A. Two votes to one: <b>B</b>.</p>` },
  { t: 'x = 5.8: k changes the answer', mv: { q: [140, 0] }, on: { rg6: 'a', rg5: 'm', rg4: 'm' }, txt: { res: 'k = 1 → 6 (A) → A      k = 3 → {6, 5, 4} = A, B, B → B', res2: 'distances: 6 → 0.2, 5 → 0.8, 4 → 1.8' }, b: R`<div class="eq">$$|5.8-6|=0.2,\;\;|5.8-5|=0.8,\;\;|5.8-4|=1.8,\;\;|5.8-2|=3.8,\;\;|5.8-1|=4.8$$</div>
<p>$k=1$: the nearest is 6, so predict <b>A</b>. $k=3$: points 6, 5, 4 vote A, B, B, so predict <b>B</b>.</p>` },
  { t: 'k = 5', on: { rg1: 'i', rg2: 'i', rg4: 'r', rg5: 'r', rg6: 'i' }, txt: { res: 'k = 5 → all points → 3 A vs 2 B → always A', res2: '' }, b: R`<p>With $k=5$ every query uses all five points, so the vote is always 3 A to 2 B: predict <b>A</b> everywhere.</p>
<p>Small $k$ means low bias and high variance; large $k$ means the opposite. Choose $k$ on validation data, and standardize the features.</p>` },
]},
{ title: "One boosting step: each tree fixes what's still wrong", ref: '46–47', w: 900, h: 310, svg: boost, steps: [
  { t: 'Start from the mean', show: ['ra0', 'ra1', 'ra2'], txt: { top: 'F₀ = 6 · residuals (−3, −1, 4) · MSE 8.67' }, led: [['$F_0$', '(6, 6, 6)'], ['MSE', '8.67']], b: R`<p>Targets $y=(3,5,10)$. Under squared loss the best single prediction is the mean:</p>
<div class="eq">$$F_0=\frac{3+5+10}{3}=\frac{18}{3}=6$$</div>
<p>Residuals are what's still wrong, $r_i=y_i-F_0$:</p>
<div class="eq">$$r=(3-6,\;5-6,\;10-6)=(-3,\,-1,\,4)$$</div>
<div class="eq">$$\text{MSE}=\frac{(-3)^2+(-1)^2+4^2}{3}=\frac{9+1+16}{3}=\frac{26}{3}=8.67$$</div>` },
  { t: 'Fit a small tree to the residuals', hide: ['bars'], show: ['treeg'], txt: { top: 'tree h = (−2, −2, 4)' }, led: [['tree $h$', '(−2, −2, 4)']], b: R`<p>The next tree is trained to predict the <b>residuals</b> (what's still wrong), not $y$. The question just gives its output, $(-2,-2,4)$; the diagram shows how a one-split tree (a stump) produces it. The split puts examples 1 and 2 in one leaf and example 3 in the other, and each leaf predicts the average residual inside it:</p>
<div class="eq">$$\text{leaf}\{1,2\}=\frac{-3+(-1)}{2}=-2,\qquad\text{leaf}\{3\}=\frac{4}{1}=4\qquad\Rightarrow\qquad h=(-2,\,-2,\,4)$$</div>` },
  { t: 'Add half of it', show: ['bars', 'pb0', 'pb1', 'pb2', 'rb0', 'rb2', 'lb0', 'lb1', 'lb2'], hide: ['treeg', 'ra0', 'ra1', 'ra2', 'pa0', 'pa1', 'pa2', 'la0', 'la1', 'la2'], txt: { top: 'F₁ = (5, 5, 8) · MSE 2.67' }, led: [['$F_1$', '(5, 5, 8)'], ['MSE', '2.67']], b: R`<p>Update with learning rate $\nu=0.5$:</p>
<div class="eq">$$F_1=F_0+\nu\,h=6+0.5\,(-2,\,-2,\,4)=(6-1,\;6-1,\;6+2)=(5,\,5,\,8)$$</div>
<div class="eq">$$r=(3-5,\;5-5,\;10-8)=(-2,\,0,\,2),\qquad\text{MSE}=\frac{4+0+4}{3}=\frac83=2.67$$</div>
<p>The error fell from 8.67 to 2.67. Since the residual equals $-\partial L/\partial F$ for squared loss, this is gradient descent on the predictions, with $\nu$ as the step size.</p>
<div class="note"><b>Watch out.</b> Forgetting $\nu$ gives $(4,4,10)$.</div>` },
]},
{ title: 'Forests cancel variance; boosting removes bias', ref: '48–49', w: 0, h: 0, svg: '', steps: [
  { t: 'Which one reduces bias?', b: R`<p><b>Random forest:</b> deep trees (low bias, high variance), each built independently on a bootstrap sample, then averaged. Averaging cancels variance.</p>
<p><b>Boosting:</b> small trees (high bias), built one after another on the residuals, then added up. Each tree removes some bias.</p>
<div class="note ans"><b>Vote answer (b): boosting.</b></div>` },
  { t: 'How often does a bootstrap sample miss an example?', led: [['P(miss)', '→ 1/e = 0.368']], b: R`<p>A bootstrap sample draws $n$ times from $n$ examples, with replacement. Each draw misses example $i$ with probability $1-\tfrac1n$, so all $n$ draws miss it with probability</p>
<div class="eq">$$P(\text{miss})=\Big(1-\frac1n\Big)^n$$</div>
<div class="eq">$$n=10:\;0.9^{10}=0.349\qquad n=100:\;0.99^{100}=0.366\qquad n\to\infty:\;\frac1e=0.368$$</div>` },
  { t: 'Out-of-bag count', led: [['trees that never saw $i$', '≈ 74 of 200']], b: R`<div class="eq">$$0.368\times200=73.6\approx74\text{ trees}$$</div>
<p>Those 74 trees never trained on example $i$, so they can score it like new data. Doing this for every example gives the <b>out-of-bag error</b>, a free validation estimate.</p>` },
]},
]});
})();
