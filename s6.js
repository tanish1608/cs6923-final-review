(function () {
const mask = (() => {
  let s = T(420, 30, 'key position j (attended to)', { c: 'tm' }) + T(250, 170, 'query position i', { c: 'tm', tf: 'rotate(-90 250 170)' });
  for (let i = 0; i < 4; i++) {
    s += T(300 + i * 60 + 30, 48, 'word ' + (i + 1), { c: 'ts' }) + T(292, 60 + i * 60 + 35, 'word ' + (i + 1), { c: 'ts', a: 'end' });
    for (let j = 0; j < 4; j++) {
      const x = 300 + j * 60, y = 60 + i * 60;
      s += RECT(x, y, 60, 60, { id: `m${i}${j}`, c: 'cell', rx: 0 });
      if (j > i) s += T(x + 30, y + 36, '−∞', { id: `n${i}${j}`, c: 'tb cB fx' });
      else s += T(x + 30, y + 36, 's', { c: 'tm' });
    }
  }
  s += G('r1', T(560, 95, '→ softmax → (1, 0, 0, 0)', { c: 'tb cT', a: 'start' }), 'fx');
  s += G('lay', T(700, 190, 'layer 2, word 1 reads only', { c: 'ts', a: 'middle' }) + T(700, 212, 'layer 1, word 1, which read', { c: 'ts' }) + T(700, 234, 'only word 1 …', { c: 'ts' }), 'fx');
  return s;
})();
const plan = (() => {
  let s = RECT(60, 70, 780, 46, { rx: 8, st: 'fill:#F2F3F8;stroke:#B9BCCB' });
  [0, 20, 40, 60, 80, 100].forEach(m => s += LN(60 + m * 7.8, 116, 60 + m * 7.8, 124, { c: 'axis' }) + T(60 + m * 7.8, 142, m + ' min', { c: 'tm' }));
  s += T(450, 50, '100 minutes · 100 points · six questions ≈ 1 minute per point', { c: 'tb' });
  s += G('read', RECT(62, 72, 50, 42, { rx: 6, st: 'fill:#FCF1DC;stroke:none' }) + T(87, 98, 'read', { c: 'ts cM' }), 'fx');
  s += G('stuck', T(450, 186, 'stuck for 3 minutes on a part? write its first line, move on, come back', { c: 'ts' }), 'fx');
  [['A', 'ALWAYS / NEVER', 'name the rule that forces it'], ['B', 'SOMETIMES', 'one example each way'], ['C', 'no reason', 'earns 1 of 3']].forEach(([id, h, d], i) => {
    s += G('k' + id, RECT(60 + i * 265, 220, 250, 70, { rx: 10, st: 'fill:#fff;stroke:#B9BCCB' }) + T(185 + i * 265, 248, h, { c: 'tb' + (i === 2 ? ' cB' : ' cT') }) + T(185 + i * 265, 272, d, { c: 'ts' }), 'fx');
  });
  return s;
})();

SECTIONS.push({ title: 'Collecting every point on exam day', lessons: [
{ title: 'A 3-point answer: the causal mask (NEVER)', ref: '62–63', w: 900, h: 310, svg: mask, steps: [
  { t: 'What the mask does', show: ['n01', 'n02', 'n03', 'n12', 'n13', 'n23'], on: { m01: 'r', m02: 'r', m03: 'r', m12: 'r', m13: 'r', m23: 'r' }, b: R`<p>Statement: "With a causal mask, word 1's output depends on later words." Each row is a query position $i$, each column a key position $j$. Scores for later words ($j>i$) are set to $-\infty$ <em>before</em> the softmax:</p>
<div class="eq">$$\alpha_{ij}=\frac{e^{s_{ij}}}{\sum_{j'\le i}e^{s_{ij'}}},\qquad e^{-\infty}=0\;\Rightarrow\;\alpha_{ij}=0\text{ for }j>i$$</div>` },
  { t: 'Row 1 sees only itself', show: ['n01', 'n02', 'n03', 'n12', 'n13', 'n23', 'r1'], on: { m00: 'a', m01: 'r', m02: 'r', m03: 'r' }, b: R`<div class="eq">$$\alpha_1=\frac{(e^{s_{11}},\,0,\,0,\,0)}{e^{s_{11}}}=(1,\,0,\,0,\,0)$$</div>
<p>Word 1's output is its own value vector. Nothing from words 2–4.</p>` },
  { t: 'Every layer, and how to write it', show: ['n01', 'n02', 'n03', 'n12', 'n13', 'n23', 'r1', 'lay'], on: { m00: 'a' }, b: R`<p>Every layer applies the same mask. Layer 2's word 1 reads only layer 1's word 1, which read only word 1, and so on.</p>
<div class="note ans"><b>NEVER.</b> The mask sets word 1's scores for every later word to $-\infty$ before the softmax, so their weights are exactly 0 and word 1 attends only to itself. Every layer applies the same mask, so word 1's output depends on word 1 alone.</div>
<p>That earns 3 of 3. "NEVER, because of the mask" or NEVER with no reason earns 1 of 3.</p>` },
]},
{ title: 'How to collect the points', ref: '64–65', w: 0, h: 0, svg: '', steps: [
  { t: 'Every choice needs a reason', b: R`<p><b>ALWAYS / NEVER:</b> name the rule that forces it. <b>SOMETIMES:</b> one example each way. A choice with no reason earns 1 of 3.</p>` },
  { t: 'Spend the clock deliberately', b: R`<p>About one minute per point (100 minutes, 100 points). Read the whole exam first. Stuck for 3 minutes? Move on and come back. Never leave a part blank: the first line earns points.</p>
<div class="note why"><b>If a student asks what's on the real final:</b> anything in lectures 6 to 11, PS3 and Labs 3 and 4, in the same format as the practice final. Grading, curve and regrade questions go to Prof. Sandoval on EdStem.</div>` },
]},
]});
})();
