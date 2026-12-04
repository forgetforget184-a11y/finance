/* ============================================================================
 * story.js — 60s YouTube Short: "$377 Billion Vault" + Main Channel CTA
 * Auto-timed to projects/buffett_short/audio/voice_short.wav (57.92s)
 * ==========================================================================*/
(function () {
  const TM = window.TM, CC = TM.CC, P = CC.P, PAL = CC.PAL, INK = CC.INK, W = TM.W, H = TM.H;
  const FL = 880;
  const CUES = [
    [0.00, 2.51, "This is Berkshire Hathaway."],
    [2.51, 9.63, "A one-point-two-trillion-dollar empire sitting on three hundred seventy-seven billion dollars in pure cash."],
    [9.63, 17.45, "That's more cash than Apple, Microsoft, or almost any government treasury on Earth."],
    [17.45, 22.83, "Then on December first, twenty twenty-six, the man who built it, Warren Buffett, died at ninety-six."],
    [22.83, 24.82, "Wall Street braced for a bloodbath."],
    [24.82, 27.46, "Except the market barely flinched."],
    [27.46, 31.45, "Wait—wasn't this just a guy from Nebraska who bought Coke and insurance?"],
    [31.45, 44.02, "How did a ninety-six-year-old man turn a dying shirt factory into a three-hundred-seventy-seven-billion-dollar fortress?"],
    [44.02, 47.20, "And now that he's gone, who's holding the keys—and what are they about to buy?"],
    [47.20, 51.92, "Well, it all started with a kid in Omaha who hated losing."],
    [51.92, 57.92, "Watch the FULL 18-minute story on our main channel — Pencil Cartel!"]
  ];

  const buffett = CC.char('tycoon', { shirt: PAL.navy, tie: PAL.red, hair: 'short', hairCol: '#EAEAEA', glasses: 'round', hat: 'none' });
  const abel    = CC.char('analyst', { shirt: PAL.slateDk, tie: PAL.blue, hair: 'short', hairCol: '#888888', glasses: 'square' });
  const ws      = CC.char('investor', { shirt: PAL.white, tie: PAL.red, hair: 'spiky', hairCol: '#222222' });
  const mascot  = CC.char('investor2', { shirt: PAL.brown, tie: PAL.red, hair: 'parted', hairCol: '#4A2C18', glasses: 'square' });

  function drawGrid(ctx) {
    ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.06)'; ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FL); ctx.stroke(); }
    for (let y = 0; y <= FL; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
  }
  function drawSplit(ctx, colL, colR) {
    CC.bg(ctx, colL, { floor: FL, floorCol: PAL.tanDk });
    ctx.save(); ctx.fillStyle = colR; ctx.fillRect(W * 0.52, -100, W * 0.55, FL + 100);
    CC.line(ctx, [W * 0.52, -20, W * 0.52, FL], 7, INK); ctx.restore();
  }

  const shots = [];
  const S = (a, b, draw, o) => shots.push(Object.assign({ start: a, end: b, draw }, o || {}));

  /* 1 — 0.00–2.51 */
  S(0, 2.51, (ctx, s) => {
    CC.bg(ctx, PAL.paper, { floor: FL, floorCol: PAL.tanDk }); drawGrid(ctx);
    P.bank(ctx, 1280, FL, { s: 1.15, label: 'BERKSHIRE', col: PAL.cream });
    CC.actor(ctx, s, buffett, { x: 520, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0, slideIn: 'left', dur: 0.45 }, { at: 0.7, pose: 'point', expr: 'smug' }
    ]);
    CC.callout(ctx, 'BERKSHIRE HATHAWAY', 620, 175, s.lt, 0.2, { size: 74, maxW: 1100 });
  });

  /* 2 — 2.51–9.63 */
  S(2.51, 9.63, (ctx, s) => {
    drawSplit(ctx, PAL.tan, PAL.sage);
    CC.coinJar(ctx, s, { x: 1400, y: FL, w: 300, h: 420, t0: 0.2, n: 8, gap: 0.4, fill0: 0.1, fill1: 0.95, label: '$377B' });
    CC.actor(ctx, s, buffett, { x: 460, y: FL, s: 1.4, pose: 'hips', expr: 'smug' }, [
      { at: 0.4, pose: 'pointUp', expr: 'grin' }, { at: 2.5, pose: 'clap', expr: 'happy' }
    ]);
    CC.callout(ctx, '$377 BILLION CASH', 500, 180, s.lt, 0.2, { size: 68, maxW: 850 });
  });

  /* 3 — 9.63–17.45 */
  S(9.63, 17.45, (ctx, s) => {
    CC.bg(ctx, PAL.paper, { floor: FL, floorCol: PAL.slate }); drawGrid(ctx);
    P.barChart(ctx, s, 540, 260, 860, 480, [140, 110, 85, 377], 0.2, {
      labels: ['APPLE', 'MSFT', 'TREASURY', 'BERKSHIRE'], cols: [PAL.grey, PAL.blue, PAL.slateDk, PAL.moneyDk], max: 400
    });
    CC.actor(ctx, s, mascot, { x: 260, y: FL, s: 1.35, pose: 'shrug', expr: 'shock', fx: 'shock' }, [
      { at: 0.8, jump: 45, dur: 0.45 }, { at: 1.8, pose: 'point', expr: 'scared' }
    ]);
  });

  /* 4 — 17.45–22.83 */
  S(17.45, 22.83, (ctx, s) => {
    CC.spot(ctx, 960, FL, { w: 360 });
    CC.obj(ctx, s, { x: 960, y: FL - 40, at: 0.1, in: 'pop' }, c => P.chair(c, 0, 0, { s: 1.4 }));
    CC.actor(ctx, s, buffett, { x: 960, y: FL, s: 1.4, pose: 'wave', expr: 'happy' }, [
      { at: 0.5, walkAway: true, scale: 0.4, dy: -160, fade: true }
    ]);
    CC.callout(ctx, 'DEC 1, 2026 • AGE 96', 960, 175, s.lt, 0.3, { size: 68, maxW: 1200 });
  }, { cam: CC.cam.zoom(1.1) });

  /* 5 — 22.83–24.82 */
  S(22.83, 24.82, (ctx, s) => {
    CC.spot(ctx, 960, FL, { w: 380 });
    CC.write(ctx, 'WALL STREET BRACED FOR A BLOODBATH.', 960, 520, 74, PAL.white, s.lt, 0.08, 0.65, { font: 'PMarker', maxW: 1550 });
  }, { sfx: [[0.08, 'thud']] });

  /* 6 — 24.82–27.46 */
  S(24.82, 27.46, (ctx, s) => {
    CC.bg(ctx, PAL.paper, { floor: FL }); drawGrid(ctx);
    CC.obj(ctx, s, { x: 1120, y: 260, at: 0.1, in: 'draw' }, c =>
      P.lineChart(c, -260, 0, 520, 320, [[0,0.5],[0.3,0.52],[0.6,0.5],[1,0.53]], CC.prog(CC.q(s.lt), 0.1, 1.0), { col: PAL.green, lw: 10 }));
    CC.actor(ctx, s, ws, { x: 480, y: FL, s: 1.45, pose: 'think', expr: 'curious', fx: 'question' }, [
      { at: 0.7, pose: 'shrug', expr: 'neutral' }
    ]);
    CC.callout(ctx, 'MARKET BARELY FLINCHED', 1120, 175, s.lt, 0.3, { size: 62, maxW: 900 });
  });

  /* 7 — 27.46–31.45 */
  S(27.46, 31.45, (ctx, s) => {
    CC.bg(ctx, PAL.beige, { floor: FL });
    CC.obj(ctx, s, { x: 1320, y: FL, at: 0.2, in: 'pop' }, c => P.moneyBag(c, 0, 0, { s: 1.15, label: 'COKE' }));
    CC.actor(ctx, s, mascot, { x: 520, y: FL, s: 1.4, pose: 'think', expr: 'curious', fx: 'question' }, [
      { at: 0.5, pose: 'point', expr: 'shock' }, { at: 0.1, talk: true, until: 3.6 }
    ]);
    CC.callout(ctx, 'JUST COKE & INSURANCE?', 960, 175, s.lt, 0.2, { size: 68, maxW: 1200 });
  });

  /* 8 — 31.45–44.02 */
  S(31.45, 44.02, (ctx, s) => {
    drawSplit(ctx, PAL.tan, PAL.skyLt);
    P.bank(ctx, 480, FL, { s: 0.85, label: 'OLD MILL', col: PAL.grey });
    P.skyscraper(ctx, 1420, FL, { w: 300, h: 640, col: PAL.navy, lit: true, sign: '$377B' });
    CC.actor(ctx, s, buffett, { x: 960, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0, slideIn: 'left', dur: 0.5 }, { at: 1.2, pose: 'point', expr: 'smug' }, { at: 4.0, pose: 'thumb', expr: 'joy' }
    ]);
    CC.callout(ctx, 'FROM SHIRT MILL TO $377B', 960, 175, s.lt, 0.3, { size: 66, maxW: 1300 });
  });

  /* 9 — 44.02–47.20 */
  S(44.02, 47.20, (ctx, s) => {
    CC.spot(ctx, 960, FL, { w: 420 });
    CC.actor(ctx, s, abel, { x: 820, y: FL, s: 1.45, pose: 'hold', expr: 'confident' }, [
      { at: 0, slideIn: 'right', dur: 0.45, hold: c => P.document(c, 0, 0, { s: 0.75 }) }, { at: 0.85, pose: 'pointUp', hold: null, cue: 'ding' }
    ]);
    CC.callout(ctx, 'WHO HOLDS THE KEYS?', 960, 175, s.lt, 0.3, { size: 70, maxW: 1300 });
  }, { cam: CC.cam.punch(820, 470, 1.28, 0.45) });

  /* 10 — 47.20–51.92 */
  S(47.20, 51.92, (ctx, s) => {
    CC.bg(ctx, PAL.sky, { floor: FL, floorCol: PAL.sageDk });
    CC.city(ctx, FL, PAL.slate, { xs: [150, 380, 1520, 1750] });
    CC.actor(ctx, s, buffett, { x: 640, y: FL, s: 1.4, pose: 'fist', expr: 'angry' }, [
      { at: 0, slideIn: 'left', dur: 0.45 }, { at: 0.9, pose: 'point', expr: 'confident' }
    ]);
    CC.callout(ctx, 'IT STARTED IN OMAHA...', 960, 175, s.lt, 0.2, { size: 70, maxW: 1200 });
  });

  /* 11 — 51.92–57.92: Main Channel CTA End Card */
  S(51.92, 57.92, (ctx, s) => {
    CC.spot(ctx, 960, FL, { w: 520 });
    CC.actor(ctx, s, mascot, { x: 420, y: FL, s: 1.45, pose: 'pointUp', expr: 'shock', fx: 'exclaim' }, [
      { at: 0, slideIn: 'left', dur: 0.4 }, { at: 0.6, jump: 45, dur: 0.4 }, { at: 1.2, pose: 'wave', expr: 'joy' }
    ]);
    CC.actor(ctx, s, abel, { x: 1500, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0, slideIn: 'right', dur: 0.4 }, { at: 0.8, pose: 'thumb', cue: 'ding' }
    ]);
    CC.callout(ctx, 'WATCH THE FULL 18-MIN VIDEO', 960, 260, s.lt, 0.15, { size: 72, maxW: 1300 });
    CC.word(ctx, 'ON PENCIL CARTEL', 960, 440, 88, PAL.gold, s.lt, 0.55);
    CC.callout(ctx, 'TAP LINK BELOW', 960, 620, s.lt, 1.1, { size: 68, maxW: 900 });
  }, { fadeIn: 0.15 });

  TM.config({
    fps: 30,
    duration: 57.92,
    shots,
    phrases: TM.phrasesFromCues(CUES.map(([s, e, text]) => ({ s, e, text })), 6)
  });
  TM.CAPTIONS = true;
})();
