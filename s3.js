(function () {
function cube(id, x, y, w, h, dx, col) {
  const dy = dx * 0.6;
  return `<polygon points="${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}" style="fill:${col};stroke:#8E92A6;stroke-width:1.2;opacity:.75"/>` +
    `<polygon points="${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y + h - dy} ${x + w},${y + h}" style="fill:${col};stroke:#8E92A6;stroke-width:1.2;opacity:.55"/>` +
    RECT(x, y, w, h, { id, rx: 0, st: `fill:${col};stroke:#8E92A6;stroke-width:1.2` });
}
const vols = (() => {
  let s = '';
  const V = [['v0', 40, 112, 2, '28 × 28 × 1', 'input'], ['v1', 250, 112, 16, '28 × 28 × 8', 'after layer 1'], ['v2', 480, 104, 32, '26 × 26 × 16', 'after layer 2'], ['v3', 740, 52, 32, '13 × 13 × 16', 'after layer 3']];
  V.forEach(([id, x, w, dx, lab, sub]) => {
    const y = 130 + (112 - w) / 2;
    s += cube(id, x, y, w, w, dx, '#F2F3F8') + T(x + w / 2 + dx / 2, 270, lab, { c: 'tb', id: id + 'l' }) + T(x + w / 2 + dx / 2, 290, sub, { c: 'tm' });
  });
  const A = [['a1', 162, 240, 'conv 8 @ 3×3, pad 1'], ['a2', 372, 470, 'conv 16 @ 3×3'], ['a3', 620, 730, 'max pool 2×2, s 2']];
  A.forEach(([id, x1, x2, lab]) => { s += LN(x1, 186, x2, 186, { id, m: 'arr' }) + T((x1 + x2) / 2, 176, lab, { c: 'ts', id: id + 't' }); });
  s += T(201, 60, '8 × (3·3·1 + 1) = 80', { id: 'p1', c: 'tb cT fx' });
  s += T(421, 60, '16 × (3·3·8 + 1) = 1,168', { id: 'p2', c: 'tb cT fx' });
  s += T(675, 60, '0 parameters', { id: 'p3', c: 'tb cT fx' });
  s += G('filt', cube('fc', 400, 222, 24, 24, 16, '#FBE9E8') + T(420, 312, 'one filter: 3 × 3 × 8', { c: 'ts cB' }), 'fx');
  return s;
})();

const sizes = (() => {
  let s = LN(250, 40, 250, 275, { c: 'axis' });
  const SUP = { 2: '²', 4: '⁴', 6: '⁶', 8: '⁸', 10: '¹⁰' };
  [0, 2, 4, 6, 8, 10].forEach(k => s += LN(250 + k * 46, 275, 250 + k * 46, 281, { c: 'axis' }) + T(250 + k * 46, 298, k === 0 ? '1' : '10' + SUP[k], { c: 'tm' }));
  [['b1', 80, 'conv layer 1 (any image size)', '80', '#0F8F7E'], ['b2', 4923520, 'fully connected, 28 × 28', '4,923,520', '#C27C0E'], ['b3', 49172480000, 'fully connected, 280 × 280', '≈ 49 billion', '#D9534F']].forEach(([id, v, lab, num, col], i) => {
    const y = 70 + i * 72, w = Math.log10(v) * 46;
    s += T(240, y + 22, lab, { a: 'end', c: 'ts' }) + RECT(250, y, w, 34, { id, c: i ? 'fx' : '', rx: 3, st: 'fill:' + col + ';stroke:none' }) + T(258 + w, y + 23, num, { id: id + 't', c: 'tb' + (i ? ' fx' : ''), a: 'start' });
  });
  s += T(480, 318, 'number of parameters (log scale)', { c: 'tm' });
  return s;
})();

const conv1d = (() => {
  const xs = [0, 1, 2, 3, 2, 1, 0];
  let s = T(150, 103, 'x', { c: 'tb', a: 'end' });
  xs.forEach((v, i) => s += RECT(205 + i * 70, 70, 70, 56, { id: 'x' + i, c: 'cell', rx: 0 }) + T(240 + i * 70, 105, v, { c: 'tb' }));
  s += G('win', RECT(201, 64, 218, 68, { rx: 8, st: 'fill:none;stroke:#D9534F;stroke-width:3' }) + T(310, 52, '× (1, 2, 1)', { id: 'wl', c: 'tb cB' }));
  s += T(190, 223, 'filter (1, 2, 1)', { c: 'ts', a: 'end' }) + T(190, 303, 'filter (−1, 0, 1)', { c: 'ts', a: 'end' });
  const o1 = [4, 8, 10, 8, 4], o2 = [2, 2, 0, -2, -2];
  for (let i = 0; i < 5; i++) {
    s += RECT(275 + i * 70, 190, 70, 52, { id: 'c1' + i, c: 'cell', rx: 0 }) + T(310 + i * 70, 223, o1[i], { id: 'o1' + i, c: 'tb fx' });
    s += RECT(275 + i * 70, 270, 70, 52, { id: 'c2' + i, c: 'cell', rx: 0 }) + T(310 + i * 70, 303, String(o2[i]).replace('-', '−'), { id: 'o2' + i, c: 'tb fx' });
  }
  s += T(450, 165, '', { id: 'calc', c: 'tb cB' });
  return s;
})();

const transfer = (() => {
  let s = '';
  ['conv 1', 'conv 2', 'conv 3', 'conv 4'].forEach((t, i) => s += RECT(40 + i * 115, 110, 100, 80, { id: 'f' + i, rx: 10, st: 'fill:#EEEFF4;stroke:#8E92A6' }) + T(90 + i * 115, 156, t, { c: 'ts' }) + (i < 3 ? LN(141 + i * 115, 150, 154 + i * 115, 150, { m: 'arr' }) : ''));
  s += T(252, 90, 'pretrained layers, frozen (≈ 11 million parameters)', { c: 'tm' });
  s += LN(500, 150, 545, 150, { m: 'arr' }) + RECT(550, 115, 90, 70, { id: 'feat', c: 'node', rx: 10 }) + T(595, 146, '512', { c: 'tb' }) + T(595, 166, 'features', { c: 'ts' });
  s += LN(641, 150, 686, 150, { m: 'arr' }) + RECT(690, 105, 110, 90, { id: 'head', c: 'node', rx: 10 }) + T(745, 140, 'new layer', { c: 'tb' }) + T(745, 162, '512 → 4', { c: 'ts' });
  s += LN(801, 150, 836, 150, { m: 'arr' }) + T(868, 146, '4', { c: 'tb' }) + T(868, 166, 'classes', { c: 'ts' });
  s += T(745, 230, '512 × 4 + 4 = 2,052 trained', { id: 'cnt', c: 'tb cT fx' });
  s += T(252, 230, 'not trained: gradients stop here', { id: 'frz', c: 'ts fx', st: 'fill:#626781' });
  return s;
})();

SECTIONS.push({ title: 'Counting a convolution layer', lessons: [
{ title: 'Three layers: output shapes and parameters', ref: '33–34', w: 900, h: 320, svg: vols, steps: [
  { t: 'Layer 1: output shape', on: { a1: 'a', v1: 'a' }, led: [['layer 1 shape', '28 × 28 × 8']],
    fm: [['output side', R`\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1`], ['output channels', R`=\text{number of filters}`]], b: R`<p>Input: a grayscale image $28\times28\times1$. Layer 1: 8 filters of $3\times3$, stride 1, padding 1. So $n=28,\;k=3,\;s=1,\;p=1$.</p>
<p><b>Side of the output:</b></p>
<div class="eq">$$\begin{aligned}\frac{n+2p-k}{s}+1&=\frac{28+2(1)-3}{1}+1\\&=\frac{28+2-3}{1}+1=\frac{27}{1}+1=27+1=28\end{aligned}$$</div>
<p><b>Channels:</b> one output map per filter, so 8. Output shape: $28\times28\times8$.</p>
<p>(Number of outputs: $28\times28\times8=784\times8=6{,}272$. Needed for the fully connected question.)</p>` },
  { t: 'Layer 1: parameters', on: { a1: 'a', v1: 'a' }, show: ['p1'], led: [['layer 1 params', '80']],
    fm: [['weights in one filter', R`k\times k\times C_{\text{in}}`], ['parameters', R`F\cdot(k\cdot k\cdot C_{\text{in}}+1)`]], b: R`<p>One filter covers a $3\times3$ patch of <b>every</b> input channel. The input has $C_{\text{in}}=1$ channel:</p>
<div class="eq">$$\text{weights per filter}=3\times3\times1=9,\qquad\text{plus 1 bias}=10$$</div>
<p>There are $F=8$ filters:</p>
<div class="eq">$$8\times10=80\text{ parameters}$$</div>` },
  { t: 'Layer 2: output shape', on: { a2: 'a', v2: 'a' }, show: ['p1'], led: [['layer 2 shape', '26 × 26 × 16']],
    fm: [['output side', R`\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1`]], b: R`<p>The input to layer 2 is layer 1's output, $28\times28\times8$. Layer 2: 16 filters of $3\times3$, stride 1, <b>no</b> padding. So $n=28,\;k=3,\;s=1,\;p=0$:</p>
<div class="eq">$$\frac{28+2(0)-3}{1}+1=\frac{28+0-3}{1}+1=\frac{25}{1}+1=26$$</div>
<p>Channels: 16 filters → 16 maps. Output shape: $26\times26\times16$.</p>` },
  { t: 'Layer 2: parameters', on: { a2: 'a', v2: 'a' }, show: ['p1', 'p2', 'filt'], led: [['layer 2 params', '1,168']],
    fm: [['parameters', R`F\cdot(k\cdot k\cdot C_{\text{in}}+1)`], ['here', R`F=16,\;k=3,\;C_{\text{in}}=8`]], b: R`<p>Now the input has $C_{\text{in}}=8$ channels, so each filter is a $3\times3\times8$ block (drawn in red):</p>
<div class="eq">$$\text{weights per filter}=3\times3\times8=9\times8=72,\qquad\text{plus 1 bias}=73$$</div>
<p>There are 16 filters:</p>
<div class="eq">$$16\times73=16\times70+16\times3=1{,}120+48=1{,}168\text{ parameters}$$</div>
<div class="note"><b>Watch out.</b> Using $3\times3$ instead of $3\times3\times8$ gives $16\times(9+1)=160$. That's the most common mistake.</div>` },
  { t: 'Layer 3: max pooling', on: { a3: 'a', v3: 'a' }, show: ['p1', 'p2', 'p3'], led: [['layer 3', '13 × 13 × 16, 0 params']],
    fm: [['output side', R`\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1`], ['pooling', R`\text{0 parameters (it just takes a max)}`]], b: R`<p>Input $26\times26\times16$. Window $k=2$, stride $s=2$, no padding:</p>
<div class="eq">$$\frac{26+2(0)-2}{2}+1=\frac{24}{2}+1=12+1=13$$</div>
<p>Pooling works on each channel separately, so the channels stay 16. Output shape: $13\times13\times16$.</p>
<p><b>Parameters: 0.</b> It keeps the largest value in each $2\times2$ window; there's nothing to learn. In the backward pass it sends the gradient to that one position.</p>
<div class="note ans"><b>Practice 1(b): NEVER.</b> Max pooling never has parameters.</div>` },
]},
{ title: "Weights don't grow with the image", ref: '35–36', w: 0, h: 0, svg: '', steps: [
  { t: 'The same layer 1 on a 280 × 280 image', led: [['conv layer 1, 280 × 280', '80 params']],
    fm: [['parameters', R`F\cdot(k\cdot k\cdot C_{\text{in}}+1)`], ['output side', R`\frac{n+2p-k}{s}+1`]], b: R`<p><b>Vote (slide 35):</b> run layer 1 on a $280\times280$ grayscale image. How many parameters: (a) 80, (b) 8,000, (c) 800,000?</p>
<p><b>Parameters.</b> The formula doesn't contain the image size $n$ at all:</p>
<div class="eq">$$8\times(3\times3\times1+1)=8\times(9+1)=8\times10=80$$</div>
<p><b>Output shape.</b> This is what grows:</p>
<div class="eq">$$\frac{280+2(1)-3}{1}+1=279+1=280\quad\Rightarrow\quad280\times280\times8$$</div>
<div class="eq">$$280\times280=78{,}400,\qquad78{,}400\times8=627{,}200\text{ outputs}$$</div>
<div class="note ans"><b>Vote answer (a): 80.</b> Same 8 filters, slid over more positions.</div>` },
  { t: 'Fully connected, 28 × 28 image → 6,272 outputs', led: [['fully connected, 28 × 28', '4,923,520']],
    fm: [['fully connected layer', R`\text{inputs}\times\text{outputs}+\text{outputs (biases)}`]], b: R`<p><b>Practice 4(b):</b> a fully connected layer maps the same $28\times28$ image to the same number of outputs as layer 1. Every input connects to every output, and each output has a bias.</p>
<div class="eq">$$\text{inputs}=28\times28\times1=784,\qquad\text{outputs}=28\times28\times8=784\times8=6{,}272$$</div>
<p><b>Weights</b> $=784\times6{,}272$. By hand, split 6,272 into $6{,}000+272$, and 272 into $200+72$:</p>
<div class="eq">$$\begin{aligned}784\times6{,}000&=4{,}704{,}000\\784\times200&=156{,}800\\784\times72&=784\times70+784\times2=54{,}880+1{,}568=56{,}448\\ \hline 784\times6{,}272&=4{,}704{,}000+156{,}800+56{,}448=4{,}917{,}248\end{aligned}$$</div>
<p><b>Add the biases</b> (one per output):</p>
<div class="eq">$$4{,}917{,}248+6{,}272=4{,}923{,}520$$</div>
<p>That's about 60,000 times the conv layer's 80.</p>` },
  { t: 'Fully connected on the 280 × 280 image', led: [['fully connected, 280 × 280', '≈ 49 billion']],
    fm: [['fully connected layer', R`\text{inputs}\times\text{outputs}+\text{outputs}`]], b: R`<div class="eq">$$\text{inputs}=280\times280=78{,}400,\qquad\text{outputs}=78{,}400\times8=627{,}200$$</div>
<p>Both numbers are 100 times the 28 × 28 ones ($784\times100$ and $6{,}272\times100$), so the weights are $100\times100=10{,}000$ times bigger:</p>
<div class="eq">$$78{,}400\times627{,}200=(784\times6{,}272)\times10{,}000=4{,}917{,}248\times10{,}000=49{,}172{,}480{,}000$$</div>
<div class="eq">$$\text{plus biases: }49{,}172{,}480{,}000+627{,}200=49{,}173{,}107{,}200\approx49\text{ billion}$$</div>
<p>A convolution avoids this by using <b>local</b> connections (a $3\times3$ patch) and <b>shared</b> weights (the same filter everywhere).</p>` },
]},
{ title: '1D convolution: slide, multiply, add', ref: '37–38', w: 900, h: 330, svg: conv1d, steps: [
  { t: 'Window 1', on: { x0: 'r', x1: 'r', x2: 'r', c10: 'a' }, show: ['o10'], txt: { calc: '0·1 + 1·2 + 2·1 = 4' }, led: [['outputs', '7 − 3 + 1 = 5']],
    fm: [['convolution (slide 37)', R`\text{out}_i=\sum_{j=1}^{k}x_{i+j-1}\,w_j`], ['with k = 3', R`\text{out}_i=x_i w_1+x_{i+1}w_2+x_{i+2}w_3`], ['number of outputs', R`n-k+1`]], b: R`<p>$x=(0,1,2,3,2,1,0)$, filter $w=(1,2,1)$, no padding.</p>
<p><b>How many outputs?</b> $n-k+1=7-3+1=5$.</p>
<p><b>Output 1</b> uses $x_1,x_2,x_3=(0,1,2)$:</p>
<div class="eq">$$\text{out}_1=x_1w_1+x_2w_2+x_3w_3=(0)(1)+(1)(2)+(2)(1)=0+2+2=4$$</div>` },
  { t: 'Window 2', mv: { win: [70, 0] }, on: { x1: 'r', x2: 'r', x3: 'r', c11: 'a' }, show: ['o10', 'o11'], txt: { calc: '1·1 + 2·2 + 3·1 = 8' }, b: R`<p>Slide one step. Output 2 uses $x_2,x_3,x_4=(1,2,3)$:</p>
<div class="eq">$$\text{out}_2=(1)(1)+(2)(2)+(3)(1)=1+4+3=8$$</div>` },
  { t: 'Window 3', mv: { win: [140, 0] }, on: { x2: 'r', x3: 'r', x4: 'r', c12: 'a' }, show: ['o10', 'o11', 'o12'], txt: { calc: '2·1 + 3·2 + 2·1 = 10' }, b: R`<p>Output 3 uses $x_3,x_4,x_5=(2,3,2)$:</p>
<div class="eq">$$\text{out}_3=(2)(1)+(3)(2)+(2)(1)=2+6+2=10$$</div>` },
  { t: 'Window 4', mv: { win: [210, 0] }, on: { x3: 'r', x4: 'r', x5: 'r', c13: 'a' }, show: ['o10', 'o11', 'o12', 'o13'], txt: { calc: '3·1 + 2·2 + 1·1 = 8' }, b: R`<p>Output 4 uses $x_4,x_5,x_6=(3,2,1)$:</p>
<div class="eq">$$\text{out}_4=(3)(1)+(2)(2)+(1)(1)=3+4+1=8$$</div>` },
  { t: 'Window 5', mv: { win: [280, 0] }, on: { x4: 'r', x5: 'r', x6: 'r', c14: 'a' }, show: ['o10', 'o11', 'o12', 'o13', 'o14'], txt: { calc: '2·1 + 1·2 + 0·1 = 4' }, led: [['w = (1, 2, 1)', '(4, 8, 10, 8, 4)']], b: R`<p>Output 5 uses $x_5,x_6,x_7=(2,1,0)$:</p>
<div class="eq">$$\text{out}_5=(2)(1)+(1)(2)+(0)(1)=2+2+0=4$$</div>
<p>Result $(4,8,10,8,4)$. Each output is $x_i+2x_{i+1}+x_{i+2}$, a weighted average of neighbours, so this filter <b>smooths</b>.</p>` },
  { t: 'Filter w′ = (−1, 0, 1), all five windows', mv: { win: [0, 0] }, txt: { wl: '× (−1, 0, 1)', calc: 'out = −xᵢ + 0·xᵢ₊₁ + xᵢ₊₂' }, show: ['o10', 'o11', 'o12', 'o13', 'o14', 'o20', 'o21', 'o22', 'o23', 'o24'], on: { c20: 'a', c21: 'a', c22: 'a', c23: 'a', c24: 'a' }, led: [["w′ = (−1, 0, 1)", '(2, 2, 0, −2, −2)']],
    fm: [['with w′ = (−1, 0, 1)', R`\text{out}_i=-x_i+0\cdot x_{i+1}+x_{i+2}=x_{i+2}-x_i`]], b: R`<p>Same windows, new weights:</p>
<div class="eq">$$\begin{aligned}\text{out}_1&=(0)(-1)+(1)(0)+(2)(1)=0+0+2=2\\ \text{out}_2&=(1)(-1)+(2)(0)+(3)(1)=-1+0+3=2\\ \text{out}_3&=(2)(-1)+(3)(0)+(2)(1)=-2+0+2=0\\ \text{out}_4&=(3)(-1)+(2)(0)+(1)(1)=-3+0+1=-2\\ \text{out}_5&=(2)(-1)+(1)(0)+(0)(1)=-2+0+0=-2\end{aligned}$$</div>
<p>Result $(2,2,0,-2,-2)$: right minus left, a <b>slope</b> detector. Positive going up, negative going down, 0 at the peak. In 2D, filters like this find edges.</p>` },
]},
{ title: 'Transfer learning: train 2,052, not 11 million', ref: '39–40', w: 0, h: 0, svg: '', steps: [
  { t: 'Count the trainable parameters', led: [['trained', '2,052']],
    fm: [['linear layer', R`\text{inputs}\times\text{outputs}+\text{outputs (biases)}`]], b: R`<p><b>Vote (slide 39):</b> 50 photos, 4 classes. Keep a pretrained network (about 11 million parameters) and replace its last layer with a new linear layer from 512 features to 4 classes. Train only the new layer. How many parameters: (a) 2,048, (b) 2,052, (c) about 11 million?</p>
<div class="eq">$$\text{weights}=512\times4=500\times4+12\times4=2{,}000+48=2{,}048$$</div>
<div class="eq">$$\text{biases}=4\qquad\Rightarrow\qquad2{,}048+4=2{,}052$$</div>
<div class="note ans"><b>Vote answer (b): 2,052.</b> (a) forgot the 4 biases.</div>` },
  { t: 'Why only the last layer', b: R`<p>Fifty photos can't pin down 11 million parameters: training everything would fit the 50 photos exactly and fail on new ones. The pretrained layers already compute useful features (edges, textures, parts of objects) learned from a million images. With those fixed, 50 photos are enough for 2,052 parameters.</p>` },
]},
]});
})();
