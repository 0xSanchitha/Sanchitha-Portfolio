/*
 * Binary Voyage — whale layer.
 *
 * The whale artwork, its binary characters and its swimming animation live in
 * this separate file. Load it before the scene script; it exposes
 * `window.BinaryVoyageWhale.draw(ctx, t, view)`.
 *
 * Rendering optimisations for this layer:
 *  - Every digit (position, bit, colour, font, alpha) is computed once.
 *  - Body bending is computed once per unique x column instead of per digit.
 *  - Canvas state (font / fillStyle / globalAlpha) is only changed when the
 *    next digit actually needs a different value.
 *  - No objects, arrays or strings are created inside the animation loop.
 */
(function (global) {
  'use strict';

  const FJORD = ['#122a43', '#034563', '#056278', '#26909c', '#87bfbc'];   // navy to seafoam
  const WHALE_CENTRE = 1180;                       // depth of the whale on the canvas

  // Body outline from nose (u = 0) to the start of the tail (u = 1): [u, top, bottom]
  const PROFILE = [[0,-4,10],[.05,-26,30],[.12,-42,52],[.25,-60,78],[.4,-72,86],[.55,-68,72],
                   [.7,-50,46],[.85,-27,22],[.93,-15,13],[1,-10,10]];

  function outline(u) {
    let i = 1;
    while (PROFILE[i][0] < u) i++;
    const a = PROFILE[i-1], b = PROFILE[i], k = (u - a[0]) / (b[0] - a[0]);
    return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  }

  function inside(x, y, shape) {                   // is the point inside a polygon?
    let hit = false;
    for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
      const [ax, ay] = shape[i], [bx, by] = shape[j];
      if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) hit = !hit;
    }
    return hit;
  }

  const bitAt = (x, y) => Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5) % 1 > 0.5 ? '1' : '0';

  // Every digit is worked out ONCE here, then only moved while swimming
  function fill(shape, shadeAt, stepX = 8, stepY = 9) {
    const xs = shape.map(p => p[0]), ys = shape.map(p => p[1]), list = [];
    for (let y = Math.min(...ys), r = 0; y <= Math.max(...ys); y += stepY, r++) {
      for (let x = Math.min(...xs) + (r % 2) * stepX / 2; x <= Math.max(...xs); x += stepX) {
        if (inside(x, y, shape)) list.push({ x, y, bit: bitAt(x, y), ...shadeAt(x, y) });
      }
    }
    return list;
  }

  // Body
  const topLine = [], bottomLine = [];
  for (let u = 0; u <= 1.001; u += 0.025) {
    const [t, b] = outline(Math.min(1, u));
    topLine.push([360 - 660 * u, t]); bottomLine.unshift([360 - 660 * u, b]);
  }
  const BODY_RAW = fill([...topLine, ...bottomLine], (x, y) => {
    const u = Math.min(1, Math.max(0, (360 - x) / 660));
    const [top, bottom] = outline(u);
    const v = (y - top) / (bottom - top);          // 0 = back, 1 = belly
    const mouth = 8 + Math.sin(Math.min(1, u / .3) * 1.55) * 30;
    if (u < .3 && Math.abs(y - mouth) < 5) return { c: 0, a: 1, s: 11 };                 // mouth line
    if (Math.hypot(x - 178, y - 18) < 9) return { c: 0, a: 1, s: 12 };                   // eye
    if (Math.hypot(x - 178, y - 18) < 17) return { c: 4, a: .7, s: 9 };                  // eye ring
    if (u < .56 && y > mouth + 4) {                                                      // throat grooves
      const groove = Math.floor((y - u * 26) / 9) % 2;
      return groove ? { c: 4, a: .95, s: 10 } : { c: 3, a: .65, s: 9 };
    }
    if (v < .13) return { c: 0, a: 1, s: 12 };     // dark back
    if (v < .34) return { c: 1, a: 1, s: 11 };
    if (v < .58) return { c: 2, a: .95, s: 11 };
    if (v < .78) return { c: 3, a: .9, s: 10 };
    return { c: 4, a: .9, s: 10 };                 // pale belly
  });
  // small dorsal fin, far back like a humpback
  BODY_RAW.push(...fill([[-62,-52],[-112,-74],[-128,-72],[-124,-54],[-145,-36],[-70,-44]], () => ({ c: 0, a: 1, s: 10 }), 7, 8));

  // Long pectoral flipper (drawn around its shoulder at 0,0)
  const FLIPPER_SHAPE = [[14,-10],[-26,4],[-84,48],[-142,92],[-172,118],[-150,122],[-96,92],[-38,56],[8,22]];
  const FLIPPER_RAW = fill(FLIPPER_SHAPE, (x, y) => ({ c: y > 20 - x * .6 ? 3 : 1, a: 1, s: 11 }), 7, 8);
  // Tail flukes (drawn around the tail joint at 0,0)
  const FLUKE_RAW = fill([[14,-11],[-30,-22],[-70,-56],[-108,-78],[-102,-52],[-84,-22],[-72,-2],[-86,18],
                          [-112,66],[-74,52],[-34,24],[14,11]],
                         (x, y) => ({ c: y < -8 ? 0 : y < 18 ? 1 : 2, a: 1, s: 11 }), 6, 7)
    .map(d => ({ ...d, x: d.x * 1.25, y: d.y * 1.25 }));       // broad, powerful tail

  // Pack a digit list into flat typed arrays / precomputed style strings.
  // yScale and alphaScale bake the fixed far-flipper squash/fade into the data.
  function pack(list, alphaScale, yScale) {
    const n = list.length;
    const p = {
      n: n,
      x: new Float64Array(n),
      y: new Float64Array(n),
      alpha: new Float64Array(n),
      bit: new Array(n),
      font: new Array(n),
      fill: new Array(n)
    };
    for (let i = 0; i < n; i++) {
      const d = list[i];
      p.x[i] = d.x;
      p.y[i] = d.y * yScale;
      p.alpha[i] = d.a * alphaScale;
      p.bit[i] = d.bit;
      p.font[i] = 'bold ' + d.s + 'px monospace';
      p.fill[i] = FJORD[d.c];
    }
    return p;
  }

  const BODY = pack(BODY_RAW, 1, 1);
  const FLIPPER_NEAR = pack(FLIPPER_RAW, 1, 1);
  const FLIPPER_FAR = pack(FLIPPER_RAW, 0.4, 0.8);   // far flipper, faint and squashed
  const FLUKE = pack(FLUKE_RAW, 1, 1);

  // How far the body bends at position x: nothing at the head, most at the tail.
  // Precompute each body column's amplitude and phase so the loop only needs one
  // sin() per unique x instead of one per digit.
  const bodyColumns = new Uint16Array(BODY.n);
  const colX = [];
  const colMap = new Map();
  for (let i = 0; i < BODY.n; i++) {
    const x = BODY.x[i];
    let ci = colMap.get(x);
    if (ci === undefined) { ci = colX.length; colMap.set(x, ci); colX.push(x); }
    bodyColumns[i] = ci;
  }
  const colAmp = new Float64Array(colX.length);
  const colPhase = new Float64Array(colX.length);
  for (let i = 0; i < colX.length; i++) {
    const k = Math.max(0, (150 - colX[i]) / 450);
    colAmp[i] = k * k * 42;
    colPhase[i] = -k * 2.2;
  }
  const bendValues = new Float64Array(colX.length);   // reused every frame, no GC

  function bendParams(x) {
    const k = Math.max(0, (150 - x) / 450);
    return { amp: k * k * 42, phase: -k * 2.2 };
  }
  const BEND_290 = bendParams(-290);
  const BEND_320 = bendParams(-320);
  const BEND_300 = bendParams(-300);

  // Current canvas style; module-level to avoid allocating state objects per frame.
  let curFont = '', curFill = '', curAlpha = -1;

  function drawPacked(ctx, p, jx, jy, cos, sin, squash) {
    const xs = p.x, ys = p.y, alphas = p.alpha, bits = p.bit, fonts = p.font, fills = p.fill, n = p.n;
    for (let i = 0; i < n; i++) {
      const dx = xs[i];
      const dy = ys[i] * squash;
      const px = jx + dx * cos - dy * sin;
      const py = jy + dx * sin + dy * cos;
      const f = fonts[i];
      if (f !== curFont) { curFont = f; ctx.font = f; }
      const fl = fills[i];
      if (fl !== curFill) { curFill = fl; ctx.fillStyle = fl; }
      const a = alphas[i];
      if (a !== curAlpha) { curAlpha = a; ctx.globalAlpha = a; }
      ctx.fillText(bits[i], px, py);
    }
  }

  function draw(ctx, t, view) {
    const size = Math.min(1, view.width / 900);
    const length = 900 * size;
    const track = view.width + length;             // swim across, leave, come back
    const x = view.left - length / 2 + (track / 2 + view.width * 0.06 + t * 38) % track;

    const t19 = t * 1.9;
    for (let i = 0; i < colAmp.length; i++) {
      const amp = colAmp[i];
      bendValues[i] = amp === 0 ? 0 : amp * Math.sin(t19 + colPhase[i]);
    }
    const bend290 = BEND_290.amp * Math.sin(t19 + BEND_290.phase);
    const bend320 = BEND_320.amp * Math.sin(t19 + BEND_320.phase);
    const bend300 = BEND_300.amp * Math.sin(t19 + BEND_300.phase);

    ctx.save();
    ctx.translate(x, WHALE_CENTRE + Math.sin(t * 0.55) * 18);
    ctx.rotate(Math.cos(t * 0.55) * 0.025);        // nose follows the rise and fall
    ctx.scale(size, size);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    curFont = ''; curFill = ''; curAlpha = -1;

    const flap = Math.sin(t * 0.95) * 0.16;
    const farAngle = -flap - 0.22;
    drawPacked(ctx, FLIPPER_FAR, 78, 26, Math.cos(farAngle), Math.sin(farAngle), 1);

    // Body: one bend lookup per digit column instead of one sin() per digit.
    const bodyX = BODY.x, bodyY = BODY.y, bodyAlpha = BODY.alpha,
          bodyBit = BODY.bit, bodyFont = BODY.font, bodyFill = BODY.fill, bodyN = BODY.n;
    for (let i = 0; i < bodyN; i++) {
      const f = bodyFont[i];
      if (f !== curFont) { curFont = f; ctx.font = f; }
      const fl = bodyFill[i];
      if (fl !== curFill) { curFill = fl; ctx.fillStyle = fl; }
      const a = bodyAlpha[i];
      if (a !== curAlpha) { curAlpha = a; ctx.globalAlpha = a; }
      ctx.fillText(bodyBit[i], bodyX[i], bodyY[i] + bendValues[bodyColumns[i]]);
    }

    const angle = Math.atan((bend290 - bend320) / 30) + Math.sin(t19 - 2.9) * 0.3;
    drawPacked(ctx, FLUKE, -300, bend300, Math.cos(angle), Math.sin(angle),
               0.82 + 0.18 * Math.cos(t19));                 // slight twist

    drawPacked(ctx, FLIPPER_NEAR, 110, 48, Math.cos(flap), Math.sin(flap), 1);

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  global.BinaryVoyageWhale = { draw: draw };
})(window);
