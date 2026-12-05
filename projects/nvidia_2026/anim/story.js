/* ============================================================================
 * story.js — Nvidia 2026: The $3T Scandal (100% Custom Scene-by-Scene Film)
 * Engine: TM / CC v2 | Clean Lines (BOIL=false) | Smooth 30fps | No Burned CC
 * Audio: projects/nvidia_2026/audio/voice.wav (486.73s) + external voice.vtt
 * ==========================================================================*/
(function () {
  const TM = window.TM, CC = TM.CC, PAL = CC.PAL, P = CC.P, W = TM.W, H = TM.H;
  CC.BOIL = false;
  CC.STEP_FPS = 30;
  TM.CAPTIONS = false;
  const DUR = 487.0;
  const INK = CC.INK;
  const NV = '#76B900';

  /* ---- custom cast (strictly clean Crayon Capital v2 rig) ---- */
  const JENSEN = CC.char('techceo', { shirt: '#1E1E1E', armCol: '#1E1E1E', turtleneck: true, glasses: 'square', hair: 'swept', hairCol: '#EAEAEA', beard: false });
  const KEVIN = CC.char('kid', { shirt: PAL.red, hair: 'spiky', hairCol: '#5A3A22' });
  const MOM = CC.char('woman', { shirt: PAL.purple, hair: 'bun', hairCol: '#4A3222' });
  const PWC = CC.char('analyst', { shirt: '#ECECEC', tie: PAL.orange, glasses: 'square', hair: 'parted', hairCol: '#3A3A3A' });
  const WALLST = CC.char('investor', { shirt: PAL.blue, suit: true, tie: PAL.gold });
  const TRADER2 = CC.char('investor2', { shirt: PAL.sageDk, suit: true, tie: PAL.navy });
  const DEV26 = CC.char('son', { shirt: NV, shades: true, hair: 'short', hairCol: '#242424' });
  const REGULATOR = CC.char('cop', { shirt: PAL.navy });
  const MIDDLEMAN = CC.char('crook');
  const SENATOR1 = CC.char('judge', { hair: 'sides', hairCol: '#EDEDED' });
  const SENATOR2 = CC.char('madoff');
  const TYCOON = CC.char('tycoon');
  const BIGTECH = CC.char('techceo', { shirt: PAL.slateDk, turtleneck: true });

  /* ---- bespoke scene props ---- */
  const G = {
    crown: (ctx, x, y, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-44, 0, -52, -46, -20, -24, 0, -56, 20, -24, 52, -46, 44, 0], PAL.gold, 4.5);
      CC.circle(ctx, 0, -24, 7, PAL.red, 3);
      CC.circle(ctx, -26, -18, 6, PAL.blue, 3);
      CC.circle(ctx, 26, -18, 6, NV, 3);
      ctx.restore();
    },
    bomb: (ctx, x, y, lt, o) => {
      o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(o.s || 1, o.s || 1);
      CC.rect(ctx, -18, -110, 36, 24, '#3A3F45', 4.5, 4);
      CC.circle(ctx, 0, -45, 58, '#23262A', 5);
      CC.line(ctx, [0, -110, 26, -138, 48, -126], 5, PAL.brown);
      const sp = 0.7 + 0.35 * Math.sin(lt * 28);
      CC.circle(ctx, 50, -126, 13 * sp, PAL.orange, 3, PAL.red);
      CC.circle(ctx, 50, -126, 6 * sp, PAL.yellow, 0);
      if (o.label) CC.text(ctx, o.label, 0, -42, 22, PAL.white, { font: 'PMarker', check: false });
      ctx.restore();
    },
    car: (ctx, x, y, s, col) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-210, -28, -190, -68, -60, -76, 10, -120, 115, -116, 195, -62, 225, -42, 215, -24], col || NV, 5);
      CC.poly(ctx, [-30, -76, 15, -108, 95, -106, 145, -72], '#B9DFF0', 4);
      CC.circle(ctx, -125, -26, 36, '#26292E', 5); CC.circle(ctx, -125, -26, 17, '#D8DCE0', 3);
      CC.circle(ctx, 130, -26, 36, '#26292E', 5); CC.circle(ctx, 130, -26, 17, '#D8DCE0', 3);
      CC.rect(ctx, 195, -56, 20, 14, PAL.yellow, 3, 3);
      ctx.restore();
    },
    rack: (ctx, x, y, label, lt, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.rect(ctx, -78, -280, 156, 280, '#2F343A', 5, 8);
      for (let i = 0; i < 6; i++) {
        const sy = -255 + i * 40;
        CC.rect(ctx, -62, sy, 124, 28, '#464C54', 3, 4);
        const blink = Math.sin(lt * 10 + i * 1.9) > 0;
        CC.circle(ctx, -44, sy + 14, 5, blink ? NV : '#365820', 0);
        CC.circle(ctx, -26, sy + 14, 5, i % 2 ? PAL.cyan || PAL.blueLt : PAL.gold, 0);
      }
      if (label) {
        CC.rect(ctx, -74, -326, 148, 38, PAL.white, 4, 5);
        CC.text(ctx, label, 0, -307, 22, INK, { font: 'PMarker', maxW: 132 });
      }
      ctx.restore();
    },
    crate: (ctx, x, y, label, s, col) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.rect(ctx, -85, -150, 170, 150, col || '#C89E68', 5, 6);
      CC.line(ctx, [-85, -150, 85, 0], 4, '#8A6337');
      CC.line(ctx, [85, -150, -85, 0], 4, '#8A6337');
      CC.rect(ctx, -72, -138, 144, 126, null, 3.5);
      if (label) {
        CC.rect(ctx, -68, -96, 136, 44, PAL.cream, 3.5, 4);
        CC.text(ctx, label, 0, -74, 24, INK, { font: 'PMarker', maxW: 124 });
      }
      ctx.restore();
    },
    toaster: (ctx, x, y, lt, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      const popY = Math.sin(Math.min(1, lt * 1.4) * Math.PI * 0.5) * 32;
      CC.rect(ctx, -65, -205 - popY, 130, 80, '#444A52', 4.5, 8);
      CC.rect(ctx, -40, -190 - popY, 80, 50, NV, 3.5, 4);
      CC.text(ctx, 'AI', 0, -165 - popY, 28, PAL.white, { font: 'PMarker' });
      CC.rect(ctx, -105, -150, 210, 150, '#CBD1D8', 5, 22);
      CC.rect(ctx, -82, -125, 164, 14, '#3A3E42', 3, 6);
      CC.rect(ctx, 105, -90, 24, 16, PAL.red, 3.5, 4);
      CC.circle(ctx, -42, -55, 18, PAL.orange, 3.5);
      CC.text(ctx, 'TOAST', 32, -55, 24, '#6A7078', { font: 'PMarker' });
      ctx.restore();
    },
    printer: (ctx, x, y, lt) => {
      ctx.save(); ctx.translate(x, y);
      CC.rect(ctx, -180, -230, 360, 230, '#49535E', 5, 14);
      CC.rect(ctx, -145, -195, 290, 80, '#2F363D', 4, 8);
      CC.circle(ctx, -60, -155, 30, PAL.gold, 4);
      CC.circle(ctx, 60, -155, 30, PAL.gold, 4);
      CC.rect(ctx, -110, -85, 220, 48, '#23282D', 4, 6);
      CC.text(ctx, '$$ PRINTER', 0, -61, 24, PAL.money, { font: 'PMarker' });
      for (let i = 0; i < 4; i++) {
        const ph = (lt * 1.4 + i * 0.25) % 1;
        P.bill(ctx, -80 + i * 52 + Math.sin(ph * 6) * 20, -240 - ph * 190, { s: 0.72, rot: (i - 1.5) * 0.22 });
      }
      ctx.restore();
    },
    gascan: (ctx, x, y, s, rot) => {
      ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-65, 0, -65, -145, -15, -180, 65, -180, 65, 0], PAL.red, 5);
      CC.rect(ctx, 12, -165, 36, 40, PAL.paper, 4, 6);
      CC.rect(ctx, -60, -210, 26, 35, PAL.yellow, 4, 4);
      CC.text(ctx, 'GAS', 0, -78, 36, PAL.white, { font: 'PMarker' });
      ctx.restore();
    },
    flames: (ctx, x, y, lt, w, h) => {
      ctx.save(); ctx.translate(x, y);
      const n = 5;
      for (let i = 0; i < n; i++) {
        const fx = (i - (n - 1) / 2) * (w / n);
        const fh = h * (0.72 + 0.28 * Math.sin(lt * 9 + i * 1.7));
        CC.poly(ctx, [fx - w / (n * 1.3), 0, fx - w / (n * 2.2), -fh * 0.55, fx, -fh, fx + w / (n * 2.2), -fh * 0.55, fx + w / (n * 1.3), 0], i % 2 ? PAL.orange : PAL.red, 4);
        CC.poly(ctx, [fx - w / (n * 2.5), 0, fx, -fh * 0.56, fx + w / (n * 2.5), 0], PAL.yellow, 0);
      }
      ctx.restore();
    },
    speedSign: (ctx, x, y, lim) => {
      ctx.save(); ctx.translate(x, y);
      CC.line(ctx, [0, 0, 0, -340], 10, '#6E747A');
      CC.rect(ctx, -110, -470, 220, 250, PAL.white, 6, 12);
      CC.rect(ctx, -98, -458, 196, 226, null, 4, 8);
      CC.text(ctx, 'SPEED\nLIMIT', 0, -402, 32, INK, { font: 'PMarker', lh: 1.05 });
      CC.text(ctx, String(lim || '55'), 0, -296, 94, INK, { font: 'PMarker' });
      ctx.restore();
    },
    door: (ctx, x, y, num, col, openU) => {
      ctx.save(); ctx.translate(x, y);
      CC.rect(ctx, -130, -440, 260, 440, '#2B2E33', 6, 8);
      const wOpen = 240 * (1 - 0.68 * TM.clamp(openU || 0, 0, 1));
      if (openU > 0.05) CC.rect(ctx, -118, -428, 236, 416, col || PAL.green, 0, 4);
      CC.rect(ctx, -120, -430, Math.max(28, wOpen), 420, col === PAL.red ? '#7D2824' : '#3E5F34', 5, 6);
      CC.circle(ctx, -120 + Math.max(20, wOpen - 26), -210, 12, PAL.gold, 3);
      CC.text(ctx, num, 0, -330, 56, PAL.white, { font: 'PMarker' });
      ctx.restore();
    },
    magnify: (ctx, x, y, r, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0.65);
      const rr = r || 90;
      CC.line(ctx, [0, rr, 0, rr + 145], 24, PAL.brown);
      CC.circle(ctx, 0, 0, rr, 'rgba(210,238,248,0.34)', 12, '#343A40');
      CC.circle(ctx, 0, 0, rr - 8, null, 5, PAL.gold);
      ctx.restore();
    },
    clock: (ctx, x, y, hrText, angle) => {
      ctx.save(); ctx.translate(x, y);
      CC.circle(ctx, 0, 0, 76, PAL.white, 6);
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        CC.line(ctx, [Math.cos(a) * 56, Math.sin(a) * 56, Math.cos(a) * 66, Math.sin(a) * 66], 3.5);
      }
      CC.line(ctx, [0, 0, Math.cos(angle - Math.PI / 2) * 44, Math.sin(angle - Math.PI / 2) * 44], 6, PAL.red);
      CC.line(ctx, [0, 0, Math.cos(angle * 4) * 56, Math.sin(angle * 4) * 56], 4, INK);
      CC.circle(ctx, 0, 0, 7, INK, 0);
      if (hrText) CC.text(ctx, hrText, 0, 108, 34, PAL.red, { font: 'PMarker' });
      ctx.restore();
    },
    nodeWeb: (ctx, cx, cy, nodes, u, pulse) => {
      nodes.forEach((nd, idx) => {
        const x2 = cx + Math.cos(nd.a) * nd.dist, y2 = cy + Math.sin(nd.a) * nd.dist;
        CC.line(ctx, [cx, cy, x2, y2], 8, nd.col || NV, TM.clamp(u * 1.4 - idx * 0.12, 0, 1), false);
        const pop = CC.easeOut(TM.clamp((u - 0.15 - idx * 0.1) * 2.2, 0, 1));
        if (pop > 0) {
          ctx.save(); ctx.translate(x2, y2); ctx.scale(pop, pop);
          CC.rect(ctx, -110, -44, 220, 88, PAL.white, 5, 14);
          CC.text(ctx, nd.label, 0, 0, 34, INK, { font: 'PMarker', maxW: 196 });
          ctx.restore();
        }
      });
      ctx.save(); ctx.translate(cx, cy);
      const sc = 1 + 0.04 * Math.sin(pulse * 5);
      ctx.scale(sc, sc);
      CC.rect(ctx, -155, -72, 310, 144, NV, 6, 18);
      CC.text(ctx, 'CUDA\nLOCK-IN', 0, 0, 42, PAL.white, { font: 'PMarker', lh: 1.05 });
      ctx.restore();
    }
  };

  /* ---- shots timeline (strictly synced to cues.json, zero template loops) ---- */
  const SHOTS = [
    /* 1. 0.00 - 8.06: "This is Nvidia." -> "$3T King of AI" */
    {
      start: 0.00, end: 8.06,
      cam: (lt) => lt < 0.88 ? CC.cam.punch(960, 490, 1.15, 0.2)(lt) : CC.cam.zoom(1.06, 960, 500)(lt, lt / 8.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 0.88) {
          CC.spot(ctx, W / 2, 860, { w: 380, alpha: 0.24 });
          CC.obj(ctx, s, { x: W / 2, y: 690, in: 'pop', at: 0.05, s: 2.2 }, c => P.chip(c, 0, 0, { label: 'NVDA' }));
          CC.word(ctx, 'THIS IS NVIDIA', W / 2, 240, 84, NV, lt, 0.18);
        } else {
          CC.bg(ctx, '#ECE6D4', { floor: 860, floorCol: '#C9BA9C' });
          CC.globeSpin(ctx, s, 320, 360, { r: 165, speed: 0.7 });
          P.barChart(ctx, s, 1180, 860, 560, 430, [18, 42, 95, 220, 410], 1.1, {
            cols: ['#99C85C', '#86BE3B', NV, NV, '#5D9800'],
            labels: ['', '', '$1T', '$2T', '$3T'], ls: 32, gap: 0.42
          });
          CC.obj(ctx, s, { x: 860, y: 860, in: 'drop', at: 0.9, s: 1.4 }, c => P.cashStack(c, 0, 0, { n: 5 }));
          CC.actor(ctx, s, JENSEN, { x: 860, y: 660, s: 1.12, expr: 'confident' }, [
            { at: 0.9, popIn: true, pose: 'cheer', say: '$3 TRILLION!', side: 1, until: 4.5 },
            { at: 4.6, pose: 'hips', expr: 'smug' }
          ]);
          G.crown(ctx, 860, 345, 1.0);
          CC.callout(ctx, 'KING OF THE AI BOOM', 620, 165, lt, 1.6, { bg: PAL.white, size: 48, maxW: 820 });
        }
      }
    },

    /* 2. 8.06 - 13.37: Fund managers own it -> Tech giants beg for chips */
    {
      start: 8.06, end: 13.37, whip: 'left',
      cam: CC.cam.pan(840, 540, 1100, 540, 1.04, 2.3, 1.1),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, PAL.skyLt, { floor: 860, floorCol: PAL.tanDk });
        CC.city(ctx, 860, PAL.slateDk, { xs: [120, 340, 1580, 1800] });
        P.skyscraper(ctx, 560, 860, { w: 220, h: 480, col: PAL.navy, sign: 'WALL ST' });
        CC.actor(ctx, s, TYCOON, { x: 350, y: 860, s: 1.05, expr: 'greedy' }, [
          { at: 0.2, pose: 'give', gesture: true, until: 2.5, say: 'BUY NVDA!', side: 1 },
          { at: 0.2, hold: c => P.cashStack(c, 0, 0, { n: 2 }), s: 0.7 }
        ]);
        CC.actor(ctx, s, WALLST, { x: 640, y: 860, s: 1.0, expr: 'joy' }, [
          { at: 0.4, jump: 110, pose: 'cheer' }
        ]);
        CC.obj(ctx, s, { x: 1160, y: 860, in: 'pop', at: 2.2, s: 1.3 }, c => P.podium(c, 0, 0, { col: '#343A40', label: 'H100' }));
        CC.obj(ctx, s, { x: 1160, y: 515, in: 'drop', at: 2.4, s: 1.1 }, c => P.chip(c, 0, 0, { label: 'AI' }));
        CC.actor(ctx, s, BIGTECH, { x: 1460, y: 860, s: 1.05, flip: true, expr: 'worried' }, [
          { at: 2.55, pose: 'beg', kneel: true, say: 'PLEASE!!', side: -1, until: 5.2 }
        ]);
        CC.actor(ctx, s, PWC, { x: 1680, y: 860, s: 1.0, flip: true, expr: 'scared' }, [
          { at: 2.8, pose: 'beg', kneel: true }
        ]);
        if (lt < 2.6) CC.callout(ctx, 'WALL STREET ALL IN', 540, 210, lt, 0.35, { size: 46, maxW: 650 });
        else CC.callout(ctx, 'BIG TECH BEGGING FOR CHIPS', 1320, 210, lt, 2.75, { size: 46, bg: '#E8F7DC', maxW: 720 });
      }
    },

    /* 3. 13.37 - 19.29: Dec 2026 bomb on SEC -> couldn't file 10-Q on time */
    {
      start: 13.37, end: 19.29,
      cam: CC.cam.zoom(1.06, 960, 560),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        P.bank(ctx, 960, 620, { s: 0.9, label: 'SEC', col: '#EFE9DB' });
        P.desk(ctx, 960, 860, { w: 720 });
        if (lt < 2.3) {
          CC.obj(ctx, s, { x: 960, y: 675, in: 'drop', at: 0.25, dur: 0.45, s: 1.4 }, c => G.bomb(c, 0, 0, lt, { label: 'DEC 26' }));
          CC.callout(ctx, 'DECEMBER 2026', 960, 175, lt, 0.35, { bg: PAL.red, col: PAL.white, size: 54 });
        } else {
          const puffU = TM.clamp((lt - 2.3) / 0.9, 0, 1);
          if (puffU < 1) P.puff(ctx, 960, 580, puffU, 3.2);
          CC.obj(ctx, s, { x: 820, y: 675, in: 'pop', at: 2.35, rot: -0.08, s: 1.55 }, c => P.document(c, 0, 0, { title: 'FORM 10-Q' }));
          CC.obj(ctx, s, { x: 1120, y: 675, in: 'pop', at: 2.5, rot: 0.14, s: 1.35 }, c => P.document(c, 0, 0, { title: 'Q3 NUMBERS' }));
          CC.stamp(ctx, s, 'OVERDUE', 980, 515, 2.75, { col: PAL.red, size: 108, rot: -0.14 });
        }
      }
    },

    /* 4. 19.29 - 29.66: Forgot to count money? Not quite -> PwC "unreliable" */
    {
      start: 19.29, end: 29.66, whip: 'right',
      cam: (lt) => lt < 4.79 ? CC.cam.hold(660, 540, 1.06)() : CC.cam.pan(660, 540, 1260, 540, 1.06, 4.7, 0.7)(lt, lt / 10.3, 10.3),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#EAE3D2', { floor: 860, floorCol: PAL.tanDk });
        CC.line(ctx, [960, 80, 960, 860], 6, '#B8AE98');
        // Left: confused coin counter
        P.desk(ctx, 560, 860, { w: 460 });
        CC.obj(ctx, s, { x: 470, y: 675, in: 'pop', at: 0.3, s: 1.2 }, c => P.coinStack(c, 0, 0, { n: 6 }));
        CC.obj(ctx, s, { x: 640, y: 675, in: 'pop', at: 0.5, s: 1.2 }, c => P.moneyBag(c, 0, 0, { label: '$3T' }));
        CC.actor(ctx, s, WALLST, { x: 350, y: 860, s: 1.05, expr: 'curious' }, [
          { at: 0.2, pose: 'think', say: 'LOST COUNT?!', side: 1, until: 4.6 }
        ]);
        // Right: PwC auditor slamming stamp
        P.desk(ctx, 1380, 860, { w: 480 });
        CC.obj(ctx, s, { x: 1380, y: 675, in: 'pop', at: 4.85, s: 1.45 }, c => P.document(c, 0, 0, { title: 'PwC AUDIT' }));
        CC.actor(ctx, s, PWC, { x: 1620, y: 860, s: 1.08, flip: true, expr: 'angry' }, [
          { at: 4.8, slideIn: 'right', pose: 'point', say: 'NOT QUITE.', side: -1, until: 7.4 },
          { at: 7.5, pose: 'slump', expr: 'worried', say: 'CANNOT RELY!', side: -1, until: 10.2 }
        ]);
        CC.callout(ctx, 'PwC AUDITORS', 1240, 155, lt, 5.1, { bg: PAL.orange, col: PAL.white, size: 42, maxW: 460 });
        CC.stamp(ctx, s, 'UNRELIABLE', 1350, 480, 7.6, { col: PAL.red, size: 84, rot: -0.1 });
      }
    },

    /* 5. 29.66 - 39.99: Trader dialogue: cook books -> receipt -> smuggled AI chips? */
    {
      start: 29.66, end: 39.99,
      cam: CC.cam.zoom(1.05, 960, 560),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        P.desk(ctx, 960, 860, { w: 760 });
        CC.actor(ctx, s, WALLST, { x: 470, y: 860, s: 1.15, expr: 'shocked' }, [
          { at: 0.1, pose: 'shrug', say: 'COOK THE\nBOOKS?!', side: 1, until: 2.7 },
          { at: 6.4, pose: 'point', expr: 'angry', say: 'SMUGGLED\nAI CHIPS?!', side: 1, until: 10.1 }
        ]);
        CC.actor(ctx, s, TRADER2, { x: 1450, y: 860, s: 1.15, flip: true, expr: 'smug' }, [
          { at: 2.75, pose: 'hold', hold: c => P.document(c, 0, 0, { title: 'RCPT' }), s: 0.55, say: 'MAYBE LOST\nA RECEIPT.', side: -1, until: 6.3 },
          { at: 6.6, pose: 'face', expr: 'scream', fx: 'shock', hold: null }
        ]);
        CC.obj(ctx, s, { x: 960, y: 675, in: 'drop', at: 6.5, s: 1.25 }, c => G.crate(c, 0, 0, 'AI CHIPS', 1));
        if (lt >= 6.8) CC.obj(ctx, s, { x: 960, y: 485, in: 'pop', at: 6.85 }, c => P.xmark(c, 0, 0, 110));
      }
    },

    /* 6. 39.99 - 46.24: 3-week comic montage: Resigned -> Came Back -> Grilled 12 hrs */
    {
      start: 39.99, end: 46.24, whip: 'left',
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, PAL.charcoal);
        const panels = [
          { t: 0.1, x: 350, title: 'RESIGNED', bg: PAL.beige, fn: (px) => { G.crate(ctx, px - 60, 740, 'BYE', 0.72); CC.actor(ctx, s, JENSEN, { x: px + 40, y: 740, s: 0.85, expr: 'sad', pose: 'slump' }, []); } },
          { t: 1.9, x: 960, title: 'REINSTATED', bg: '#E3ECD9', fn: (px) => { P.arrow(ctx, px - 150, 500, px + 140, 500, 1, NV, 12); CC.actor(ctx, s, JENSEN, { x: px, y: 740, s: 0.88, expr: 'smug', pose: 'hips' }, []); } },
          { t: 3.7, x: 1570, title: '12 HRS GRILLED', bg: '#F4DFDC', fn: (px) => { P.podium(ctx, px, 740, { label: 'CONGRESS' }); CC.actor(ctx, s, JENSEN, { x: px, y: 630, s: 0.78, expr: 'worried', fx: 'sweat' }, []); } }
        ];
        panels.forEach(p => {
          if (lt < p.t) return;
          CC.rect(ctx, p.x - 255, 160, 510, 720, p.bg, 7, 16);
          p.fn(p.x);
          CC.callout(ctx, p.title, p.x, 235, lt, p.t + 0.15, { bg: PAL.navy, col: PAL.white, size: 38, maxW: 440 });
        });
      }
    },

    /* 7. 46.24 - 57.34: National Security Crisis -> Leather Jacket + Ego */
    {
      start: 46.24, end: 57.34,
      cam: (lt) => lt < 7.98 ? CC.cam.zoom(1.06)(lt, lt / 8) : CC.cam.punch(960, 520, 1.18, 8.0)(lt),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 7.98) {
          CC.bg(ctx, '#1F2A3C', { floor: 860, floorCol: '#141A24' });
          P.bank(ctx, 1360, 860, { s: 1.15, label: 'D.C.', col: '#DCE2EC' });
          CC.obj(ctx, s, { x: 520, y: 720, in: 'pop', at: 0.3, s: 1.7 }, c => P.chip(c, 0, 0, { label: 'USA AI' }));
          CC.cracks(ctx, s, 520, 480, 1.4, 0.8, { col: PAL.red, len: 300 });
          CC.callout(ctx, 'NATIONAL SECURITY CRISIS', W / 2, 195, lt, 0.5, { bg: PAL.red, col: PAL.white, size: 58, maxW: 1100 });
        } else {
          CC.spot(ctx, W / 2, 860, { w: 360, alpha: 0.25 });
          CC.actor(ctx, s, JENSEN, { x: W / 2, y: 860, s: 1.25, expr: 'smug' }, [
            { at: 8.0, popIn: true, pose: 'hips' }
          ]);
          CC.word(ctx, 'LEATHER JACKET\n& MASSIVE EGO', W / 2, 235, 70, PAL.gold, lt, 8.2);
        }
      }
    },

    /* 8. 57.34 - 62.50: Rewind -> For years, didn't make AI brains */
    {
      start: 57.34, end: 62.50,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 2.75) {
          CC.chapter(ctx, s, 'HOW NVIDIA BEGAN', { kicker: '<< REWIND 1999-2011', at: 0.1, dur: 0.8, size: 88 });
        } else {
          CC.paper(ctx, { floor: 860 });
          CC.obj(ctx, s, { x: 640, y: 690, in: 'pop', at: 2.8, s: 1.5 }, c => P.chip(c, 0, 0, { label: 'GPU' }));
          CC.obj(ctx, s, { x: 1260, y: 690, in: 'pop', at: 3.1, s: 1.5 }, c => P.document(c, 0, 0, { title: 'AI BRAIN' }));
          CC.obj(ctx, s, { x: 1260, y: 550, in: 'pop', at: 3.4 }, c => P.xmark(c, 0, 0, 140));
          CC.callout(ctx, 'NOT AI BRAINS YET', W / 2, 200, lt, 3.0, { size: 54, maxW: 900 });
        }
      }
    },

    /* 9. 62.50 - 70.62: Teenagers Call of Duty -> "Look Mom, realistic shadows!" / "Go to bed, Kevin." */
    {
      start: 62.50, end: 70.62, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#283149', { floor: 860, floorCol: '#42362D' });
        P.desk(ctx, 1180, 860, { w: 500 });
        CC.obj(ctx, s, { x: 1180, y: 675, in: 'pop', at: 0.2, s: 1.35 }, c => P.computer(c, 0, 0, { screen: '#AEE1F9', text: 'CALL OF DUTY' }));
        CC.actor(ctx, s, KEVIN, { x: 920, y: 860, s: 1.1, expr: 'joy' }, [
          { at: 0.2, sit: true, pose: 'cheer' },
          { at: 5.05, say: 'LOOK MOM,\nSHADOWS!', side: -1, until: 6.2 }
        ]);
        if (lt >= 6.0) {
          CC.actor(ctx, s, MOM, { x: 410, y: 860, s: 1.1, expr: 'angry' }, [
            { at: 6.02, slideIn: 'left', pose: 'hips', say: 'GO TO BED,\nKEVIN.', side: 1, until: 8.0 }
          ]);
        }
        CC.callout(ctx, 'GAMING GRAPHICS CARDS', 560, 180, lt, 0.4, { bg: PAL.gold, size: 46, maxW: 720 });
      }
    },

    /* 10. 70.62 - 81.79: 2012 AI Researchers: 10x faster than normal processors */
    {
      start: 70.62, end: 81.79, whip: 'left',
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#233B36', { floor: 860, floorCol: '#B6A88D' });
        CC.actor(ctx, s, PWC, { x: 350, y: 860, s: 1.08, expr: 'curious' }, [
          { at: 0.8, fx: 'bulb', expr: 'joy', pose: 'point', say: 'WAIT A SEC!', side: 1, until: 3.3 }
        ]);
        CC.callout(ctx, '2012 BREAKTHROUGH', 960, 155, lt, 0.2, { bg: PAL.yellow, size: 54 });
        // Side-by-side CPU vs GPU race bars
        CC.rect(ctx, 640, 320, 1080, 410, '#FAF6EA', 6, 18);
        CC.text(ctx, 'AI TRAINING SPEED', 1180, 375, 40, INK, { font: 'PMarker' });
        const cpuU = TM.clamp((lt - 3.4) / 6.5, 0, 1);
        const gpuU = CC.easeOut(TM.clamp((lt - 3.6) / 2.2, 0, 1));
        CC.text(ctx, 'CPU (1X)', 760, 480, 34, PAL.greyDk, { font: 'PMarker' });
        CC.rect(ctx, 880, 455, 80 + cpuU * 140, 52, PAL.grey, 4, 8);
        CC.text(ctx, 'GPU (10X)', 760, 610, 34, NV, { font: 'PMarker' });
        CC.rect(ctx, 880, 585, 80 + gpuU * 760, 52, NV, 4, 8);
        if (gpuU > 0.95) CC.word(ctx, '10X FASTER!', 1480, 525, 48, NV, lt, 5.4);
      }
    },

    /* 11. 81.79 - 88.74: Jensen spotted the wave -> software moat CUDA */
    {
      start: 81.79, end: 88.74,
      cam: CC.cam.zoom(1.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 3.54) {
          CC.bg(ctx, PAL.skyLt);
          P.water(ctx, 720, lt, PAL.blue);
          P.mountain(ctx, 430, 1080, { w: 720, h: 420, col: PAL.tanDk, snow: false });
          CC.actor(ctx, s, JENSEN, { x: 450, y: 685, s: 1.0, expr: 'confident' }, [
            { at: 0.2, pose: 'point', say: 'THE AI WAVE!', side: 1, until: 3.4 }
          ]);
          CC.callout(ctx, 'SPOTTED THE WAVE FIRST', 1320, 220, lt, 0.4, { size: 46, maxW: 720 });
        } else {
          CC.bg(ctx, '#D8E3EC', { floor: 860, floorCol: PAL.water });
          CC.rect(ctx, 640, 510, 640, 350, PAL.slateDk, 6, 10);
          for (let i = 0; i < 6; i++) CC.rect(ctx, 660 + i * 105, 465, 70, 50, PAL.slateDk, 5, 4);
          CC.obj(ctx, s, { x: 960, y: 450, in: 'pop', at: 3.7, s: 1.45 }, c => P.chip(c, 0, 0, { label: 'CUDA' }));
          CC.callout(ctx, 'SOFTWARE MOAT: CUDA', 960, 185, lt, 3.85, { bg: NV, col: PAL.white, size: 54 });
        }
      }
    },

    /* 12. 88.74 - 99.06: OpenAI, Google, Meta, Elon -> Write code in Nvidia's language */
    {
      start: 88.74, end: 99.06,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#182026');
        const u = TM.clamp(lt / 4.2, 0, 1);
        G.nodeWeb(ctx, 960, 520, [
          { a: -2.4, dist: 380, label: 'OPENAI', col: PAL.white },
          { a: -0.74, dist: 380, label: 'GOOGLE', col: PAL.blueLt },
          { a: 0.74, dist: 380, label: 'META', col: PAL.cyan || PAL.blue },
          { a: 2.4, dist: 380, label: 'ELON / xAI', col: PAL.gold }
        ], u, lt);
        if (lt >= 7.8) {
          CC.callout(ctx, 'WRITE CODE IN NVIDIA LANGUAGE', 960, 910, lt, 7.9, { bg: PAL.gold, col: INK, size: 46, maxW: 1100 });
        } else {
          CC.callout(ctx, 'EVERYONE LOCKED INTO CUDA', 960, 130, lt, 0.3, { bg: '#28362B', col: PAL.white, size: 46 });
        }
      }
    },

    /* 13. 99.06 - 107.44: By 2024, 80-90% of AI chip market */
    {
      start: 99.06, end: 107.44, whip: 'right',
      cam: CC.cam.zoom(1.07),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx);
        CC.callout(ctx, '2024 AI CHIP MARKET SHARE', W / 2, 145, lt, 0.2, { size: 52 });
        const rev = CC.easeOut(TM.clamp((lt - 0.5) / 1.4, 0, 1));
        const cx = 640, cy = 590, r = 270;
        ctx.save();
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.88 * rev);
        ctx.closePath(); ctx.fillStyle = NV; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
        if (rev > 0.92) {
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, -Math.PI / 2 + Math.PI * 2 * 0.88, -Math.PI / 2 + Math.PI * 2);
          ctx.closePath(); ctx.fillStyle = PAL.grey; ctx.fill(); ctx.stroke();
        }
        ctx.restore();
        CC.word(ctx, '80–90%\nNVIDIA', 1350, 490, 92, NV, lt, 1.3);
        CC.callout(ctx, 'OTHERS: ~10%', 1350, 740, lt, 2.2, { bg: PAL.grey, col: PAL.white, size: 40 });
      }
    },

    /* 14. 107.44 - 117.08: Printed money -> Hundreds of billions -> Stock went vertical */
    {
      start: 107.44, end: 117.08,
      cam: (lt) => lt > 7.9 ? CC.cam.punch(1380, 470, 1.18, 8.0)(lt) : CC.cam.zoom(1.04)(lt, lt / 8),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#E3EDD8', { floor: 860, floorCol: '#9DB886' });
        G.printer(ctx, 430, 860, lt);
        P.barChart(ctx, s, 820, 860, 420, 460, [20, 400], 5.3, {
          cols: [PAL.grey, PAL.moneyDk],
          labels: ['$1M', '$100B+'], ls: 36, gap: 0.45
        });
        const upU = CC.easeOut(TM.clamp((lt - 7.8) / 1.5, 0, 1));
        if (lt >= 7.7) {
          P.lineChart(ctx, 1310, 320, 450, 520, [[0, 0.08], [0.45, 0.14], [0.7, 0.3], [0.95, 0.98]], upU, { col: NV, lw: 14 });
          CC.word(ctx, 'VERTICAL!', 1480, 240, 74, NV, lt, 8.1);
        } else {
          CC.callout(ctx, 'DATA CENTERS = MONEY PRINTER', 960, 165, lt, 0.3, { bg: PAL.money, size: 48, maxW: 960 });
        }
      }
    },

    /* 15. 117.08 - 124.72: Overnight millionaires -> "26 y/o engineer?" "Bought Lamborghini Tuesday." */
    {
      start: 117.08, end: 124.72, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, PAL.skyLt, { floor: 860, floorCol: '#6A7178' });
        const carX = TM.lerp(2200, 1340, CC.easeOut(TM.clamp((lt - 0.6) / 1.1, 0, 1)));
        G.car(ctx, carX, 860, 1.32, NV);
        CC.actor(ctx, s, WALLST, { x: 430, y: 860, s: 1.1, expr: 'shocked' }, [
          { at: 1.4, pose: 'point', say: '26 YEAR OLD\nENGINEER?!', side: 1, until: 3.15 }
        ]);
        CC.actor(ctx, s, DEV26, { x: 960, y: 860, s: 1.08, flip: true, expr: 'smug' }, [
          { at: 3.15, pose: 'thumb', say: 'BOUGHT A LAMBO\nTUESDAY.', side: -1, until: 7.5 }
        ]);
        CC.callout(ctx, 'OVERNIGHT MULTIMILLIONAIRES', 960, 155, lt, 0.15, { bg: PAL.gold, size: 46, maxW: 900 });
      }
    },

    /* 16. 124.72 - 137.35: Jensen rock star, black leather jacket, signed autographs, industrial revolution */
    {
      start: 124.72, end: 137.35,
      cam: CC.cam.zoom(1.08, 960, 500),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.spot(ctx, W / 2, 830, { w: 460, alpha: 0.25 });
        P.podium(ctx, W / 2, 840, { col: '#2C2F34', label: 'GTC LIVE' });
        CC.actor(ctx, s, JENSEN, { x: W / 2, y: 635, s: 1.08, expr: 'joy' }, [
          { at: 0.2, pose: 'cheer', gesture: true, say: 'AI = INDUSTRIAL\nREVOLUTION!', side: 1, until: 12.2 }
        ]);
        for (let i = 0; i < 6; i++) {
          const cx = 250 + i * 280;
          const by = 920 - Math.abs(Math.sin(lt * 7 + i)) * 35;
          CC.circle(ctx, cx, by, 54, '#2A2F36', 4);
          CC.circle(ctx, cx, by + 64, 48, '#2A2F36', 4);
        }
        [320, 610, 1310, 1600].forEach((sx, idx) => {
          P.star(ctx, sx, 290 + (idx % 2) * 70, 38, PAL.gold);
        });
        CC.callout(ctx, 'SILICON VALLEY ROCK STAR', 470, 165, lt, 0.3, { bg: PAL.gold, size: 42, maxW: 680 });
      }
    },

    /* 17. 137.35 - 143.76: Stock up 1000%, nobody reads the footnotes */
    {
      start: 137.35, end: 143.76,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        P.lineChart(ctx, 250, 210, 960, 480, [[0, 0.1], [0.4, 0.2], [0.75, 0.55], [1, 0.98]], 1, { col: PAL.green, lw: 12 });
        CC.word(ctx, '+1,000%!', 760, 280, 82, PAL.green, lt, 0.2);
        CC.actor(ctx, s, TYCOON, { x: 640, y: 860, s: 1.08, expr: 'sleep' }, [
          { at: 0.1, pose: 'cheer', cheer: true }
        ]);
        CC.obj(ctx, s, { x: 1420, y: 860, in: 'pop', at: 1.5, s: 1.65 }, c => P.document(c, 0, 0, { title: 'FOOTNOTES*' }));
        CC.stamp(ctx, s, 'IGNORED', 1420, 680, 2.5, { col: PAL.red, size: 78, rot: -0.14 });
      }
    },

    /* 18. 143.76 - 147.80: Until one tiny problem in Asia blew it wide open */
    {
      start: 143.76, end: 147.80,
      cam: CC.cam.punch(960, 500, 1.15, 2.1),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#1F262E');
        CC.globeSpin(ctx, s, W / 2, 540, { r: 270, speed: 0.65 });
        const pulse = 1 + 0.3 * Math.sin(lt * 14);
        CC.circle(ctx, 1060, 480, 26 * pulse, PAL.red, 4);
        CC.callout(ctx, 'ASIA', 1180, 420, lt, 0.3, { bg: PAL.red, col: PAL.white, size: 40 });
        CC.cracks(ctx, s, 1060, 480, 1.9, 0.7, { col: PAL.red, len: 360 });
      }
    },

    /* 19. 147.80 - 157.03: Not allowed to sell best AI chips to China -> Strict export bans */
    {
      start: 147.80, end: 157.03, whip: 'right',
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#DFD8C8', { floor: 860, floorCol: '#9E9788' });
        CC.obj(ctx, s, { x: 430, y: 860, in: 'pop', at: 0.2, s: 1.35 }, c => G.crate(c, 0, 0, 'H100 GPU'));
        P.arrow(ctx, 560, 740, 880, 740, TM.clamp(lt / 2.0, 0, 1), NV, 14);
        // Export wall barrier
        CC.obj(ctx, s, { x: 960, y: 860, in: 'drop', at: 4.1 }, c => P.bars(c, 0, 0, { w: 220, h: 480, n: 4 }));
        CC.obj(ctx, s, { x: 1480, y: 860, in: 'pop', at: 0.2, s: 1.1 }, c => P.sign(c, 0, 0, { text: 'CHINA', w: 260, size: 48 }));
        CC.actor(ctx, s, REGULATOR, { x: 1200, y: 860, s: 1.1, flip: true, expr: 'angry' }, [
          { at: 4.3, pose: 'point', say: 'BANNED!', side: -1, until: 9.0 }
        ]);
        CC.stamp(ctx, s, 'EXPORT BAN', 960, 410, 4.7, { col: PAL.red, size: 92, rot: -0.09 });
      }
    },

    /* 20. 157.03 - 166.61: Washington rule: no foreign military AI -> "Fine, slightly slower chips" */
    {
      start: 157.03, end: 166.61,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        P.bank(ctx, 520, 860, { s: 0.95, label: 'WASHINGTON' });
        CC.callout(ctx, 'RULE: NO FOREIGN\nMILITARY AI', 520, 270, lt, 0.25, { bg: PAL.navy, col: PAL.white, size: 42, maxW: 540 });
        if (lt >= 6.1) {
          CC.actor(ctx, s, JENSEN, { x: 1240, y: 860, s: 1.1, flip: true, expr: 'smug' }, [
            { at: 6.2, slideIn: 'right', pose: 'hold', hold: c => P.chip(c, 0, 0, { label: '99%' }), s: 0.65, say: 'SLIGHTLY SLOWER!', side: -1, until: 9.4 }
          ]);
          CC.callout(ctx, 'JUST 1% BELOW LIMIT', 1380, 270, lt, 6.5, { bg: NV, col: PAL.white, size: 42, maxW: 540 });
        }
      }
    },

    /* 21. 166.61 - 184.99: Speed limit 55, drove 54.9 -> Washington got annoyed */
    {
      start: 166.61, end: 184.99, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, PAL.skyLt, { floor: 860, floorCol: '#5B626A' });
        for (let i = 0; i < 6; i++) CC.rect(ctx, 80 + i * 320, 940, 150, 18, PAL.yellow, 0);
        G.speedSign(ctx, 1460, 860, '55');
        const raceX = TM.lerp(240, 1140, CC.easeOut(TM.clamp((lt - 1.0) / 7.5, 0, 1)));
        G.car(ctx, raceX, 860, 1.05, NV);
        CC.callout(ctx, 'NVIDIA SPEED: 54.9 MPH', raceX, 645, lt, 7.6, { bg: NV, col: PAL.white, size: 36, maxW: 540 });
        if (lt >= 13.4) {
          CC.actor(ctx, s, SENATOR1, { x: 1680, y: 860, s: 1.1, flip: true, expr: 'furious' }, [
            { at: 13.5, jump: 90, pose: 'fist', say: 'NOT FUNNY!', side: -1, until: 18.2 }
          ]);
        }
      }
    },

    /* 22. 184.99 - 196.14: Gray market overseas: Singapore / Malaysia -> routing across borders */
    {
      start: 184.99, end: 196.14,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#202B38', { floor: 860, floorCol: '#36414D' });
        G.rack(ctx, 380, 860, 'SINGAPORE', lt, 1.0);
        G.rack(ctx, 640, 860, 'MALAYSIA', lt + 1.2, 1.0);
        CC.line(ctx, [1180, 180, 1180, 860], 8, PAL.red, 1, false);
        CC.text(ctx, 'BORDER', 1180, 145, 34, PAL.red, { font: 'PMarker' });
        CC.actor(ctx, s, MIDDLEMAN, { x: 940, y: 860, s: 1.05, expr: 'smug' }, [
          { at: 0.4, pose: 'carry', hold: c => P.briefcase(c, 0, 0), s: 0.7 },
          { at: 4.5, slideTo: 1450, dur: 3.5 }
        ]);
        P.arrow(ctx, 840, 620, 1480, 620, TM.clamp((lt - 3.5) / 2.2, 0, 1), PAL.gold, 12);
        CC.callout(ctx, 'OVERSEAS GRAY MARKET', W / 2, 200, lt, 0.25, { bg: PAL.charcoal, col: PAL.gold, size: 48 });
      }
    },

    /* 23. 196.14 - 205.28: "Sir, why tiny warehouse in Malaysia need 10,000 supercomputers?" "HD Minecraft?" */
    {
      start: 196.14, end: 205.28, whip: 'right',
      cam: CC.cam.zoom(1.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#EAE3D0', { floor: 860, floorCol: PAL.tanDk });
        P.house(ctx, 1380, 860, { w: 380, h: 250, col: PAL.cream, roof: PAL.brown });
        CC.callout(ctx, 'TINY MALAYSIA SHED', 1380, 505, lt, 0.2, { size: 34 });
        G.crate(ctx, 1220, 860, 'GPU', 0.65);
        G.crate(ctx, 1540, 860, 'GPU', 0.65);
        G.crate(ctx, 1380, 750, '10,000x', 0.62);
        CC.actor(ctx, s, REGULATOR, { x: 460, y: 860, s: 1.1, expr: 'curious' }, [
          { at: 0.25, pose: 'point', say: 'WHY 10,000\nAI SERVERS?!', side: 1, until: 5.15 }
        ]);
        CC.actor(ctx, s, MIDDLEMAN, { x: 920, y: 860, s: 1.05, flip: true, expr: 'scared', fx: 'sweat' }, [
          { at: 5.2, pose: 'shrug', say: 'WE LOVE\nHD MINECRAFT?', side: -1, until: 9.0 }
        ]);
        if (lt >= 5.3) {
          CC.rect(ctx, 885, 420, 76, 76, NV, 5, 6);
          CC.rect(ctx, 900, 438, 16, 16, INK, 0);
          CC.rect(ctx, 930, 438, 16, 16, INK, 0);
          CC.rect(ctx, 912, 462, 22, 22, INK, 0);
        }
      }
    },

    /* 24. 205.28 - 214.67: Investors shrugged it off -> Nobody cared who plugged in servers */
    {
      start: 205.28, end: 214.67,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#E5EAD8', { floor: 860, floorCol: '#AEB998' });
        CC.actor(ctx, s, WALLST, { x: 480, y: 860, s: 1.1, expr: 'joy' }, [
          { at: 0.2, pose: 'shrug', say: 'REVENUE UP!', side: 1, until: 4.5 }
        ]);
        P.lineChart(ctx, 260, 210, 440, 260, [[0, 0.2], [0.5, 0.55], [1, 0.95]], TM.clamp(lt / 2.0, 0, 1), { col: NV, lw: 10 });
        G.crate(ctx, 1380, 860, '??? BUYER', 1.45, '#3E4348');
        CC.line(ctx, [900, 810, 1080, 760, 1260, 770], 14, INK, 1, true);
        CC.callout(ctx, 'WHO CARES WHO PLUGS THEM IN?', 1260, 220, lt, 2.1, { bg: PAL.gold, size: 44, maxW: 720 });
      }
    },

    /* 25. 214.67 - 224.93: November 2026 -> Soap opera -> Headlines exploded */
    {
      start: 214.67, end: 224.93,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 2.61) {
          CC.chapter(ctx, s, 'NOVEMBER 2026', { kicker: 'AND THEN...', at: 0.1, dur: 0.8, size: 96 });
        } else if (lt < 7.53) {
          CC.bg(ctx, '#472536');
          P.heart(ctx, W / 2, 480, 2.3, PAL.red);
          CC.cracks(ctx, s, W / 2, 340, 3.4, 0.7, { col: PAL.white, len: 290 });
          CC.callout(ctx, 'CHIPS  ->  SOAP OPERA', W / 2, 820, lt, 3.1, { bg: PAL.white, size: 54 });
        } else {
          CC.bg(ctx, '#281F22');
          CC.obj(ctx, s, { x: 520, y: 740, in: 'pop', at: 7.55, rot: -0.18, s: 1.25 }, c => P.newspaper(c, 0, 0, { title: 'BREAKING!' }));
          CC.obj(ctx, s, { x: 1400, y: 740, in: 'pop', at: 7.85, rot: 0.18, s: 1.25 }, c => P.newspaper(c, 0, 0, { title: 'SCANDAL!' }));
          CC.word(ctx, 'HEADLINES EXPLODED!', W / 2, 235, 76, PAL.yellow, lt, 7.7);
        }
      }
    },

    /* 26. 224.93 - 236.05: Jensen stepped down after affairs -> Wall St seen scandals -> Washington hit PANIC */
    {
      start: 224.93, end: 236.05,
      cam: (lt) => lt > 7.4 ? CC.cam.punch(1380, 560, 1.15, 7.45)(lt) : CC.cam.zoom(1.04)(lt, lt / 7),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        CC.obj(ctx, s, { x: 460, y: 760, in: 'pop', at: 0.2, s: 1.35 }, c => P.newspaper(c, 0, 0, { title: 'CEO QUITS' }));
        CC.actor(ctx, s, WALLST, { x: 890, y: 860, s: 1.04, expr: 'bored' }, [
          { at: 4.14, pose: 'shrug', say: 'CEOs SURVIVE\nTHIS...', side: 1, until: 7.2 }
        ]);
        // Panic button on right
        CC.rect(ctx, 1220, 740, 320, 120, '#3C4249', 5, 14);
        const btnScale = lt >= 7.42 ? 0.85 : 1;
        CC.ellipse(ctx, 1380, 740 - 45 * btnScale, 110, 58 * btnScale, PAL.red, 5);
        CC.text(ctx, 'PANIC', 1380, 700, 36, PAL.white, { font: 'PMarker' });
        if (lt >= 7.42) {
          CC.stamp(ctx, s, 'RED ALERT', 1380, 420, 7.55, { col: PAL.red, size: 78, rot: -0.08 });
        }
      }
    },

    /* 27. 236.05 - 257.33: Alice Huang Intel ties -> Congress asks: Compromised from inside? */
    {
      start: 236.05, end: 257.33,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#1E242B', { floor: 860, floorCol: '#13171C' });
        if (lt < 9.6) {
          CC.rect(ctx, 560, 250, 800, 540, '#E8DCC2', 7, 16);
          CC.text(ctx, 'CLASSIFIED BRIEFING', 960, 330, 44, PAL.red, { font: 'PMarker' });
          CC.callout(ctx, 'ALICE HUANG\nSUSPECTED CHINESE INTEL TIES', 960, 520, lt, 0.5, { bg: PAL.white, size: 42, maxW: 720 });
          CC.stamp(ctx, s, 'SECURITY RISK', 960, 695, 5.2, { col: PAL.red, size: 68, rot: -0.06 });
        } else {
          CC.obj(ctx, s, { x: 960, y: 740, in: 'pop', at: 9.65, s: 1.8 }, c => P.chip(c, 0, 0, { label: 'USA AI' }));
          CC.cracks(ctx, s, 960, 480, 12.2, 0.8, { col: PAL.red, len: 290 });
          const gx = 960 + Math.sin(lt * 2.5) * 140;
          G.magnify(ctx, gx, 520, 115, 0.6);
          CC.callout(ctx, 'COMPROMISED FROM THE INSIDE?', 960, 180, lt, 13.6, { bg: PAL.red, col: PAL.white, size: 52, maxW: 1120 });
        }
      }
    },

    /* 28. 257.33 - 265.27: "Security leak?" "Put him back in charge." "BACK?!" */
    {
      start: 257.33, end: 265.27, whip: 'left',
      cam: (lt) => lt > 6.2 ? CC.cam.punch(540, 560, 1.18, 6.25)(lt) : null,
      draw: (ctx, s) => {
        CC.paper(ctx, { floor: 860 });
        CC.actor(ctx, s, SENATOR2, { x: 540, y: 860, s: 1.12, expr: 'shocked' }, [
          { at: 0.15, pose: 'point', say: 'A SECURITY\nLEAK?!', side: 1, until: 3.45 },
          { at: 6.25, jump: 140, expr: 'scream', fx: 'shock', say: 'PUT HIM\nBACK?!', side: 1, until: 7.8 }
        ]);
        CC.actor(ctx, s, TYCOON, { x: 1360, y: 860, s: 1.1, flip: true, expr: 'smug' }, [
          { at: 3.5, pose: 'present', say: 'BACK IN\nCHARGE.', side: -1, until: 6.15 }
        ]);
      }
    },

    /* 29. 265.27 - 275.09: Board reinstated him -> Poured gasoline on nuclear fire */
    {
      start: 265.27, end: 275.09,
      cam: CC.cam.zoom(1.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, lt >= 6.64 ? '#361918' : '#E7DEC8', { floor: 860, floorCol: '#4B2825' });
        if (lt < 6.64) {
          P.desk(ctx, 960, 860, { w: 580 });
          CC.actor(ctx, s, JENSEN, { x: 960, y: 675, s: 1.08, expr: 'smug', pose: 'hips' }, []);
          CC.stamp(ctx, s, 'REINSTATED', 960, 260, 1.4, { col: NV, size: 84, rot: -0.05 });
        } else {
          G.flames(ctx, 960, 860, lt, 920, 420);
          G.gascan(ctx, 640, 490, 1.15, 0.65);
          CC.word(ctx, 'GASOLINE ON\nNUCLEAR FIRE!', 1140, 290, 68, PAL.yellow, lt, 6.85);
        }
      }
    },

    /* 30. 275.09 - 296.80: Capitol Hill 12-hour Senate grilling */
    {
      start: 275.09, end: 296.80,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#2C2420', { floor: 860, floorCol: '#5B412D' });
        // Live TV badge + clock
        CC.rect(ctx, 130, 120, 220, 68, PAL.red, 5, 10);
        CC.text(ctx, 'LIVE TV', 240, 154, 34, PAL.white, { font: 'PMarker' });
        G.clock(ctx, 1710, 200, '12 HRS', lt * 1.4);
        // Elevated Senate bench
        CC.rect(ctx, 320, 500, 1280, 160, '#784E32', 6, 8);
        CC.actor(ctx, s, SENATOR1, { x: 960, y: 500, s: 0.88, expr: 'furious' }, [
          { at: 10.7, pose: 'fist', say: 'DIVERTED TO CHINA?', side: -1, until: 14.2 }
        ]);
        CC.actor(ctx, s, SENATOR2, { x: 580, y: 500, s: 0.86, expr: 'angry' }, [
          { at: 14.3, pose: 'point', say: 'BLIND SPOT?!', side: 1, until: 16.0 }
        ]);
        CC.actor(ctx, s, MOM, { x: 1340, y: 500, s: 0.86, flip: true, expr: 'angry' }, [
          { at: 16.1, pose: 'point', say: 'WHO KNEW?!', side: -1, until: 21.5 }
        ]);
        // Witness table
        P.desk(ctx, 960, 860, { w: 460 });
        CC.actor(ctx, s, JENSEN, { x: 960, y: 860, s: 1.0, expr: 'worried', fx: 'sweat' }, [
          { at: 0.3, sit: true, pose: 'hips' }
        ]);
        CC.callout(ctx, '12 HOURS ON CAPITOL HILL', 960, 965, lt, 5.2, { bg: PAL.gold, size: 40 });
      }
    },

    /* 31. 296.80 - 308.10: Pushed back hard -> Accounting bomb -> Form 10-Q delayed */
    {
      start: 296.80, end: 308.10,
      cam: (lt) => lt > 3.3 ? CC.cam.punch(960, 540, 1.12, 3.4)(lt) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        if (lt < 3.36) {
          CC.actor(ctx, s, JENSEN, { x: 760, y: 860, s: 1.15, expr: 'angry' }, [
            { at: 0.1, pose: 'fist', say: 'PUSHED BACK!', side: 1, until: 3.3 }
          ]);
        } else {
          CC.obj(ctx, s, { x: 960, y: 820, in: 'drop', at: 3.4, dur: 0.4, s: 2.3 }, c => P.document(c, 0, 0, { title: 'FORM 10-Q' }));
          CC.stamp(ctx, s, 'DELAYED', 960, 520, 4.9, { col: PAL.red, size: 108, rot: -0.11 });
          CC.callout(ctx, 'EARLY DECEMBER 2026', 960, 175, lt, 4.0, { bg: PAL.navy, col: PAL.white, size: 46 });
        }
      }
    },

    /* 32. 308.10 - 322.19: "Fire" in theater -> Printer didn't jam -> Accountants refused to sign */
    {
      start: 308.10, end: 322.19, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 4.37) {
          CC.bg(ctx, '#471C1C', { floor: 860, floorCol: '#291010' });
          CC.rect(ctx, 810, 160, 300, 110, PAL.red, 6, 12);
          CC.text(ctx, 'FIRE!!', 960, 215, 58, PAL.yellow, { font: 'PMarker' });
          CC.actor(ctx, s, WALLST, { x: 640, y: 860, s: 1.1, expr: 'scream' }, [
            { at: 0.1, pose: 'run', slideTo: 180, dur: 2.5 }
          ]);
          CC.actor(ctx, s, TRADER2, { x: 1180, y: 860, s: 1.1, expr: 'scared' }, [
            { at: 0.1, pose: 'run', slideTo: 1680, dur: 2.5 }
          ]);
        } else if (lt < 8.37) {
          CC.paper(ctx, { floor: 860 });
          P.desk(ctx, 960, 860, { w: 560 });
          CC.obj(ctx, s, { x: 960, y: 675, in: 'pop', at: 4.4, s: 1.45 }, c => P.computer(c, 0, 0, { screen: '#D8F5D0', text: 'PRINTER OK' }));
          CC.obj(ctx, s, { x: 1320, y: 580, in: 'pop', at: 5.0 }, c => P.checkmark(c, 0, 0, 120));
          CC.callout(ctx, 'THE PRINTER WAS NOT JAMMED', 960, 185, lt, 4.6, { bg: PAL.white, size: 48 });
        } else {
          CC.bg(ctx, '#E5DFCE', { floor: 860, floorCol: PAL.tanDk });
          CC.obj(ctx, s, { x: 960, y: 800, in: 'pop', at: 8.4, s: 1.6 }, c => P.document(c, 0, 0, { title: '10-Q' }));
          CC.actor(ctx, s, PWC, { x: 540, y: 860, s: 1.1, expr: 'angry' }, [
            { at: 8.45, pose: 'cross', say: 'NO SIGNATURE!', side: 1, until: 13.8 }
          ]);
          CC.actor(ctx, s, SENATOR1, { x: 1380, y: 860, s: 1.1, flip: true, expr: 'angry' }, [
            { at: 8.45, pose: 'cross' }
          ]);
        }
      }
    },

    /* 33. 322.19 - 339.56: Exact words: "material weaknesses", "appropriate tone", "conflicts", knockout punch */
    {
      start: 322.19, end: 339.56,
      cam: CC.cam.zoom(1.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#20262E');
        CC.rect(ctx, 360, 120, 1200, 840, PAL.paper, 8, 12);
        CC.text(ctx, 'NVIDIA SEC FILING — ADMISSIONS', 960, 195, 42, INK, { font: 'PMarker' });
        CC.callout(ctx, '"MATERIAL WEAKNESSES" IN INTERNAL CONTROLS', 960, 345, lt, 0.4, { bg: PAL.yellow, size: 38, maxW: 1080 });
        if (lt >= 5.8) CC.callout(ctx, 'FAILED TO SET "APPROPRIATE TONE"', 960, 515, lt, 5.9, { bg: PAL.orange, col: PAL.white, size: 38, maxW: 1080 });
        if (lt >= 10.2) CC.callout(ctx, 'CONFLICTS OF INTEREST NOT DISCLOSED', 960, 685, lt, 10.3, { bg: PAL.red, col: PAL.white, size: 38, maxW: 1080 });
        if (lt >= 15.6) CC.stamp(ctx, s, 'KNOCKOUT', 960, 845, 15.75, { col: PAL.red, size: 78, rot: -0.05 });
      }
    },

    /* 34. 339.56 - 361.16: PwC "no longer relied upon" -> Safety rails weren't attached! */
    {
      start: 339.56, end: 361.16, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 5.28) {
          CC.paper(ctx, { floor: 860 });
          CC.obj(ctx, s, { x: 640, y: 780, in: 'pop', at: 0.2, s: 1.7 }, c => P.document(c, 0, 0, { title: 'PwC PAST' }));
          CC.stamp(ctx, s, 'NO LONGER RELIED ON', 1020, 480, 1.3, { col: PAL.red, size: 68, rot: -0.1 });
        } else {
          CC.bg(ctx, PAL.skyLt);
          // Cliff bridge + falling safety rails
          CC.rect(ctx, 180, 700, 1560, 90, '#6E747A', 6, 8);
          CC.rect(ctx, 180, 790, 1560, 290, '#44484E', 0);
          G.crate(ctx, 960, 700, '$3T TRUCK', 1.45, NV);
          const fallY = CC.easeIn(TM.clamp((lt - 12.0) / 1.5, 0, 1)) * 420;
          const rotR = TM.clamp((lt - 12.0) / 1.5, 0, 1) * 0.38;
          ctx.save(); ctx.translate(960, 742 + fallY); ctx.rotate(rotR);
          CC.rect(ctx, -640, -18, 1280, 36, PAL.yellow, 5, 6);
          CC.text(ctx, 'SAFETY RAILS (NOT ATTACHED)', 0, 0, 26, INK, { font: 'PMarker' });
          ctx.restore();
          CC.callout(ctx, 'TRANSLATION: NO SAFETY RAILS!', 960, 210, lt, 7.5, { bg: PAL.red, col: PAL.white, size: 50 });
        }
      }
    },

    /* 35. 361.16 - 381.45: Stock plunged -> SEC probe? Pension dump? Messy governance? */
    {
      start: 361.16, end: 381.45,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#221C1E');
        const dropU = CC.easeOut(TM.clamp(lt / 2.2, 0, 1));
        P.lineChart(ctx, 220, 180, 720, 520, [[0, 0.92], [0.35, 0.85], [0.55, 0.25], [1, 0.08]], dropU, { col: PAL.red, lw: 14, axisCol: PAL.grey });
        CC.word(ctx, '-$100Bs', 670, 275, 76, PAL.red, lt, 0.8);
        if (lt >= 10.8) CC.callout(ctx, '1. SEC INVESTIGATION?', 1380, 310, lt, 11.0, { bg: PAL.white, size: 38, maxW: 660 });
        if (lt >= 13.5) CC.callout(ctx, '2. PENSION FUND DUMP?', 1380, 510, lt, 13.7, { bg: PAL.gold, size: 38, maxW: 660 });
        if (lt >= 16.4) CC.callout(ctx, '3. MESSY GOVERNANCE?', 1380, 710, lt, 16.6, { bg: PAL.skyLt, size: 38, maxW: 660 });
      }
    },

    /* 36. 381.45 - 402.02: 2001 Flashback: Enron $63B unraveled */
    {
      start: 381.45, end: 402.02, whip: 'right',
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#D8C9AB', { floor: 860, floorCol: '#B09D7C' });
        CC.callout(ctx, '2001 FLASHBACK: ENRON ($63B)', W / 2, 145, lt, 0.2, { bg: PAL.brown, col: PAL.cream, size: 48 });
        P.skyscraper(ctx, 960, 860, { w: 280, h: 520, col: '#7A7264', sign: 'ENRON' });
        CC.actor(ctx, s, TYCOON, { x: 460, y: 860, s: 1.05, expr: 'smug' }, [
          { at: 0.3, pose: 'hips', until: 11.9 }
        ]);
        CC.obj(ctx, s, { x: 1440, y: 820, in: 'pop', at: 5.5, s: 1.35 }, c => P.document(c, 0, 0, { title: 'ANDERSEN OK' }));
        CC.cracks(ctx, s, 960, 360, 12.2, 1.2, { col: PAL.red, len: 420 });
        if (lt >= 14.0) {
          P.puff(ctx, 960, 620, TM.clamp((lt - 14.0) / 1.5, 0, 1), 3.6);
          CC.stamp(ctx, s, 'BANKRUPT', 960, 500, 14.3, { col: PAL.red, size: 92, rot: -0.1 });
        }
      }
    },

    /* 37. 402.02 - 414.29: Not saying Nvidia is Enron -> Real silicon -> Paradox */
    {
      start: 402.02, end: 414.29,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.paper(ctx, { floor: 860 });
        CC.obj(ctx, s, { x: 520, y: 740, in: 'pop', at: 0.2, s: 1.5 }, c => P.document(c, 0, 0, { title: 'ENRON FAKE' }));
        CC.obj(ctx, s, { x: 520, y: 540, in: 'pop', at: 0.45 }, c => P.xmark(c, 0, 0, 120));
        CC.obj(ctx, s, { x: 1400, y: 740, in: 'pop', at: 5.1, s: 1.6 }, c => P.chip(c, 0, 0, { label: 'SILICON' }));
        CC.obj(ctx, s, { x: 1400, y: 455, in: 'pop', at: 5.4 }, c => P.checkmark(c, 0, 0, 110));
        CC.callout(ctx, 'THE PARADOX', W / 2, 195, lt, 8.5, { bg: PAL.navy, col: PAL.white, size: 62 });
      }
    },

    /* 38. 414.29 - 428.37: Big Tech can't boycott -> Cancel? -> "Run our AI on a toaster?" */
    {
      start: 414.29, end: 428.37, whip: 'left',
      cam: (lt) => lt > 8.6 ? CC.cam.zoom(1.06)(lt, (lt - 8.6) / 5) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 8.63) {
          CC.bg(ctx, '#E2EAEF', { floor: 860, floorCol: '#9EB1BE' });
          ['MSFT', 'GOOG', 'META', 'AMZN'].forEach((co, i) => {
            CC.obj(ctx, s, { x: 330 + i * 420, y: 860, in: 'pop', at: 0.2 + i * 0.45, s: 0.9 }, c => P.skyscraper(c, 0, 0, { w: 190, h: 360, sign: co }));
          });
          CC.callout(ctx, 'CANNOT BOYCOTT NVIDIA GPUS', W / 2, 175, lt, 0.3, { bg: NV, col: PAL.white, size: 48 });
        } else {
          CC.paper(ctx, { floor: 860 });
          P.desk(ctx, 960, 860, { w: 520 });
          G.toaster(ctx, 960, 675, lt - 8.63, 1.35);
          CC.actor(ctx, s, BIGTECH, { x: 470, y: 860, s: 1.08, expr: 'curious' }, [
            { at: 8.65, pose: 'hold', hold: c => P.phone(c, 0, 0), s: 0.9, say: 'CANCEL\nNVIDIA?!', side: 1, until: 11.0 }
          ]);
          CC.actor(ctx, s, PWC, { x: 1450, y: 860, s: 1.08, flip: true, expr: 'smug' }, [
            { at: 11.1, pose: 'point', say: 'RUN AI ON\nA TOASTER?!', side: -1, until: 14.0 }
          ]);
        }
      }
    },

    /* 39. 428.37 - 449.11: Weirdest standoff: Profit monopoly vs 4 hazards */
    {
      start: 428.37, end: 449.11,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#D7D2C5', { floor: 860, floorCol: '#9E9788' });
        CC.callout(ctx, 'WALL STREET STANDOFF', W / 2, 130, lt, 0.2, { size: 50 });
        CC.obj(ctx, s, { x: 370, y: 860, in: 'pop', at: 4.9, s: 1.4 }, c => P.trophy(c, 0, 0));
        CC.callout(ctx, 'PROFIT MONOPOLY', 370, 380, lt, 5.2, { bg: NV, col: PAL.white, size: 36, maxW: 480 });
        CC.actor(ctx, s, WALLST, { x: 960, y: 860, s: 1.08, expr: 'worried', fx: 'sweat' }, [
          { at: 0.2, pose: 'shrug' }
        ]);
        const haz = ['DELAYED 10-Q', 'PwC BACKOUT', 'ANGRY CONGRESS', '12-HR OATH'];
        haz.forEach((h, i) => {
          const at = 9.4 + i * 2.1;
          if (lt >= at) CC.callout(ctx, h, 1480, 290 + i * 135, lt, at, { bg: PAL.red, col: PAL.white, size: 34, maxW: 520 });
        });
      }
    },

    /* 40. 449.11 - 471.06: Clean house (Buying Dip) vs Deeper probe (Biggest Scandal) */
    {
      start: 449.11, end: 471.06,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        CC.bg(ctx, '#191C21', { floor: 860, floorCol: '#2A2F36' });
        const open1 = TM.clamp((lt - 0.7) / 1.2, 0, 1);
        const open2 = TM.clamp((lt - 12.0) / 1.2, 0, 1);
        G.door(ctx, 560, 860, '1', NV, open1);
        G.door(ctx, 1360, 860, '2', PAL.red, open2);
        CC.callout(ctx, 'MASSIVE BUYING DIP', 560, 270, lt, 1.0, { bg: NV, col: PAL.white, size: 38, maxW: 520 });
        if (lt >= 12.1) {
          CC.callout(ctx, 'BIGGEST SCANDAL\nOF THE 2020s', 1360, 270, lt, 12.2, { bg: PAL.red, col: PAL.white, size: 38, maxW: 520 });
          CC.obj(ctx, s, { x: 1360, y: 740, in: 'pop', at: 13.0, s: 1.2 }, c => P.handcuffs(c, 0, 0));
        }
      }
    },

    /* 41. 471.06 - 487.00: Funds unsure -> Reading the fine print finale */
    {
      start: 471.06, end: DUR,
      fadeOut: 0.8,
      cam: (lt) => lt >= 7.48 ? CC.cam.push(960, 540, 1.14, 7.6, 5.5)(lt, (lt - 7.6) / 8, 8) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 7.48) {
          CC.spot(ctx, W / 2, 860, { w: 420, alpha: 0.22 });
          CC.actor(ctx, s, TYCOON, { x: W / 2, y: 860, s: 1.12, expr: 'curious' }, [
            { at: 0.2, pose: 'think', say: 'WHICH DOOR?', side: 1, until: 7.2 }
          ]);
        } else {
          CC.bg(ctx, '#EFE7D4');
          CC.obj(ctx, s, { x: 960, y: 890, in: 'pop', at: 7.55, s: 2.35 }, c => P.document(c, 0, 0, { title: '$3T FINE PRINT' }));
          const mx = 740 + Math.sin((lt - 7.5) * 1.4) * 260;
          G.magnify(ctx, mx, 580, 120, 0.55);
          CC.callout(ctx, 'READ THE FINE PRINT', 960, 210, lt, 7.9, { bg: PAL.navy, col: PAL.white, size: 48, maxW: 820 });
        }
      }
    }
  ];

  TM.config({
    fps: 30,
    duration: DUR,
    shots: SHOTS,
    phrases: []
  });
})();
