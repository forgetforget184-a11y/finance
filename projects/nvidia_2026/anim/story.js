/* ============================================================================
 * story.js — Nvidia 2026: The $3T Scandal (Pencil Cartel V3 High-Craft Film)
 * Features: Expressive cel-shaded heroes (sclera+iris+catchlight, leather jacket
 * lapels/zippers, suits/ties, articulated hands), layered environments (grid
 * paper, dark tech candlesticks, Capitol chamber, Wall St ticker, newsprint),
 * dynamic motion & framing, zero template loops, TM.CAPTIONS=false.
 * Audio: projects/nvidia_2026/audio/voice.wav (486.73s) + voice.vtt
 * ==========================================================================*/
(function () {
  const TM = window.TM, CC = TM.CC, PAL = CC.PAL, P = CC.P, W = TM.W, H = TM.H;
  CC.BOIL = false;
  CC.STEP_FPS = 30;
  TM.CAPTIONS = false;
  const DUR = 487.0;
  const INK = '#181A20';
  const NV = '#76B900';

  /* ------------------------------------------------------------------ cast */
  const CAST = {
    jensen: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'leather', col: '#1C1F24', inner: '#2F343C',
      hair: 'pomp', hairCol: '#EAECEF', glasses: 'round', eyes: '#3E556B'
    },
    analyst: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'suit', col: '#8E6D4B', tie: '#C93B32', bowtie: true,
      hair: 'part', hairCol: '#5B3D24', glasses: 'square', eyes: '#3B4856'
    },
    tycoon: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'suit', col: '#2A3346', tie: '#E1B33C',
      hair: 'swept', hairCol: '#D6D9DF', browsThick: true, eyes: '#3A4A5C'
    },
    trader2: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'suit', col: '#4F695B', tie: '#24344D',
      hair: 'curly', hairCol: '#382B24', eyes: '#3A4A5C'
    },
    kevin: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'hoodie', col: '#C9473E',
      hair: 'spiky', hairCol: '#5B3920', headset: true, eyes: '#3E556B'
    },
    mom: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'cardigan', col: '#7A548E',
      hair: 'bun', hairCol: '#4B3222', pearls: true, eyes: '#4C3D52'
    },
    dev26: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'hoodie', col: NV,
      hair: 'tousled', hairCol: '#24262B', shades: true, eyes: '#222'
    },
    senator1: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'suit', col: '#202634', tie: '#9E2A2B', flagPin: true,
      hair: 'sides', hairCol: '#E5E7EB', glasses: 'half', eyes: '#3B4A58'
    },
    senator2: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'suit', col: '#2D3546', tie: '#2E5A88', flagPin: true,
      hair: 'part', hairCol: '#B8BDC4', eyes: '#3B4A58'
    },
    regulator: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'uniform', col: '#213352', tie: '#141A26', badge: true,
      hair: 'short', hairCol: '#2A2C30', cap: 'US', eyes: '#2D3B48'
    },
    smuggler: {
      skin: '#F5EFE2', shadow: '#E0D6C3', outfit: 'trench', col: '#44484E',
      hair: 'none', fedora: true, shades: true, eyes: '#222'
    },
    bigtech: {
      skin: '#FAF6ED', shadow: '#EAE1D0', outfit: 'turtleneck', col: '#23272F',
      hair: 'short', hairCol: '#433831', eyes: '#3E556B'
    }
  };

  /* ------------------------------------------------------------------ V3 environments */
  function drawEnv(ctx, s, mode, o) {
    o = o || {};
    const lt = s.lt;
    if (mode === 'techDark') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0D121B'); g.addColorStop(1, '#17202E');
      ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      // subtle glowing grid + circuit traces
      ctx.save(); ctx.strokeStyle = 'rgba(118,185,0,0.08)'; ctx.lineWidth = 2;
      for (let x = 0; x <= W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y <= H; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      // subtle candlestick silhouettes
      for (let i = 0; i < 18; i++) {
        const cx = 140 + i * 102;
        const up = (i * 7 + (o.crash ? 1 : 0)) % 3 !== 0;
        const bh = 40 + ((i * 53) % 130);
        const by = 580 - (o.crash ? -i * 12 : i * 16) + ((i * 31) % 90);
        ctx.fillStyle = (o.glow === 'red' || (o.crash && i > 10)) ? 'rgba(220,58,50,0.14)' : 'rgba(118,185,0,0.12)';
        ctx.fillRect(cx - 12, by - bh, 24, bh);
        ctx.fillRect(cx - 2, by - bh - 26, 4, bh + 52);
      }
      // ambient center/hero rim glow + subtle vignette
      const gx = o.glowX || W / 2, gy = o.glowY || H * 0.48;
      const rg = ctx.createRadialGradient(gx, gy, 30, gx, gy, 680);
      rg.addColorStop(0, o.glow === 'red' ? 'rgba(235,58,48,0.34)' : 'rgba(118,185,0,0.30)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      const vg = ctx.createRadialGradient(W / 2, H / 2, 340, W / 2, H / 2, 1120);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
      if (o.floor != null) {
        ctx.fillStyle = '#0A0D14'; ctx.fillRect(-500, o.floor, W + 1000, H + 500);
        CC.line(ctx, [-40, o.floor, W + 40, o.floor], 5, '#2A3442');
      }
    } else if (mode === 'gridPaper') {
      ctx.fillStyle = '#F4EFE2'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      ctx.save();
      ctx.strokeStyle = 'rgba(128,142,158,0.18)'; ctx.lineWidth = 2;
      for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y <= H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(204,78,72,0.22)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(155, 0); ctx.lineTo(155, H); ctx.stroke();
      ctx.restore();
      if (o.floor != null) {
        ctx.fillStyle = o.floorCol || '#D4C3A3'; ctx.fillRect(-500, o.floor, W + 1000, H + 500);
        CC.line(ctx, [-40, o.floor, W + 40, o.floor], 5, INK);
      }
    } else if (mode === 'wallstreet') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1B2538'); g.addColorStop(1, '#2D3A4F');
      ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      // trading floor glass windows + skyline
      CC.city(ctx, o.floor || 860, '#151D2B', { xs: [110, 340, 580, 1340, 1580, 1810], lit: true });
      // scrolling ticker strip across top
      ctx.fillStyle = '#0D1117'; ctx.fillRect(0, 0, W, 74);
      CC.line(ctx, [0, 74, W, 74], 4, '#364152');
      const tickTxt = o.crash
        ? 'NVDA ▼ -28.4%   •   FORM 10-Q DELAYED   •   PwC AUDIT WITHDRAWN   •   SEC ALERT   '
        : 'NVDA ▲ +1,040%   •   $3.0 TRILLION CAP   •   CUDA MONOPOLY   •   WALL ST BUY   ';
      const col = o.crash ? '#F05A50' : '#8CE026';
      const off = (lt * 130) % 900;
      CC.text(ctx, tickTxt + tickTxt, 960 - off + 300, 37, 26, col, { font: 'PMarker', safe: false, check: false });
      if (o.floor != null) {
        ctx.fillStyle = '#232B38'; ctx.fillRect(-500, o.floor, W + 1000, H + 500);
        CC.line(ctx, [-40, o.floor, W + 40, o.floor], 5, INK);
      }
    } else if (mode === 'capitol') {
      ctx.fillStyle = '#231B1A'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      // marble columns left & right
      for (const cx of [180, 420, 1500, 1740]) {
        CC.rect(ctx, cx - 55, 40, 110, 780, '#CFC8BA', 5);
        CC.line(ctx, [cx - 24, 60, cx - 24, 800], 3, '#A79F8E');
        CC.line(ctx, [cx + 24, 60, cx + 24, 800], 3, '#A79F8E');
      }
      // dramatic converging spotlight cones
      ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#FFF5D6';
      ctx.beginPath(); ctx.moveTo(780, -40); ctx.lineTo(1140, -40); ctx.lineTo(1460, 880); ctx.lineTo(460, 880); ctx.closePath(); ctx.fill();
      ctx.restore();
      if (o.floor != null) {
        ctx.fillStyle = '#4B3222'; ctx.fillRect(-500, o.floor, W + 1000, H + 500);
        CC.line(ctx, [-40, o.floor, W + 40, o.floor], 5, INK);
      }
    } else if (mode === 'newsprint') {
      ctx.fillStyle = '#EAE2CF'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      CC.rect(ctx, 110, 60, W - 220, H - 120, '#F5EFE0', 6, 4);
      CC.line(ctx, [160, 168, W - 160, 168], 6, INK);
      CC.line(ctx, [160, 180, W - 160, 180], 3, INK);
      CC.text(ctx, o.paper || 'THE WALL STREET CHRONICLE', W / 2, 118, 46, INK, { font: 'PMarker' });
    } else {
      ctx.fillStyle = '#182230'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
      if (o.floor != null) {
        ctx.fillStyle = '#2B3544'; ctx.fillRect(-500, o.floor, W + 1000, H + 500);
        CC.line(ctx, [-40, o.floor, W + 40, o.floor], 5, INK);
      }
    }
  }

  /* ------------------------------------------------------------------ V3 hero character renderer */
  function drawHairV3(ctx, c, R) {
    ctx.save();
    ctx.fillStyle = c.hairCol; ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    if (c.hair === 'pomp') {
      ctx.beginPath();
      ctx.moveTo(-R * 0.98, -R * 0.16);
      ctx.bezierCurveTo(-R * 1.12, -R * 0.98, -R * 0.35, -R * 1.24, R * 0.18, -R * 1.16);
      ctx.bezierCurveTo(R * 0.86, -R * 1.06, R * 1.08, -R * 0.65, R * 0.96, -R * 0.18);
      ctx.bezierCurveTo(R * 0.56, -R * 0.62, -R * 0.42, -R * 0.68, -R * 0.98, -R * 0.16);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      CC.line(ctx, [-R * 0.48, -R * 0.78, R * 0.15, -R * 0.94, R * 0.56, -R * 0.72], 3, 'rgba(130,138,150,0.55)');
    } else if (c.hair === 'part' || c.hair === 'short' || c.hair === 'swept') {
      ctx.beginPath();
      ctx.arc(0, -R * 0.14, R * 1.01, Math.PI * 1.02, Math.PI * 1.98);
      ctx.quadraticCurveTo(R * 0.45, -R * 0.52, -R * 0.12, -R * 0.46);
      ctx.quadraticCurveTo(-R * 0.65, -R * 0.42, -R * 1.01, -R * 0.14);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (c.hair === 'curly' || c.hair === 'spiky' || c.hair === 'tousled') {
      ctx.beginPath();
      ctx.moveTo(-R * 0.98, -R * 0.18);
      const bumps = c.hair === 'spiky' ? [-0.88, -0.78, -0.42, -1.24, 0.02, -1.16, 0.48, -1.22, 0.92, -0.76] : [-0.95, -0.82, -0.5, -1.16, 0.0, -1.12, 0.52, -1.16, 0.96, -0.78];
      for (let i = 0; i < bumps.length; i += 2) ctx.lineTo(R * bumps[i], R * bumps[i + 1]);
      ctx.lineTo(R * 0.98, -R * 0.18);
      ctx.quadraticCurveTo(0, -R * 0.62, -R * 0.98, -R * 0.18);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (c.hair === 'bun') {
      ctx.beginPath(); ctx.arc(0, -R * 1.08, R * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -R * 0.1, R * 1.01, Math.PI * 1.04, Math.PI * 1.96);
      ctx.quadraticCurveTo(0, -R * 0.56, -R * 1.01, -R * 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (c.hair === 'sides') {
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(sx * R * 0.92, -R * 0.12, R * 0.18, R * 0.36, sx * -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    if (c.fedora) {
      CC.poly(ctx, [-R * 1.25, -R * 0.48, R * 1.25, -R * 0.48, R * 1.05, -R * 0.64, -R * 1.05, -R * 0.64], '#25282E', 4.5);
      CC.poly(ctx, [-R * 0.72, -R * 0.64, -R * 0.56, -R * 1.26, R * 0.56, -R * 1.26, R * 0.72, -R * 0.64], '#2E3239', 4.5);
      CC.rect(ctx, -R * 0.64, -R * 0.80, R * 1.28, R * 0.16, '#8F2D27', 3);
    } else if (c.cap) {
      CC.poly(ctx, [-R * 0.98, -R * 0.52, -R * 0.82, -R * 1.15, R * 0.82, -R * 1.15, R * 0.98, -R * 0.52], '#1F2F4B', 4.5);
      CC.rect(ctx, -R * 0.95, -R * 0.56, R * 2.15, R * 0.16, '#141D2E', 4, 6);
      CC.circle(ctx, 0, -R * 0.84, R * 0.16, PAL.gold, 3);
    }
    if (c.headset) {
      ctx.beginPath(); ctx.arc(0, -R * 0.08, R * 1.08, Math.PI * 1.04, Math.PI * 1.96);
      ctx.lineWidth = 11; ctx.strokeStyle = '#1E2228'; ctx.stroke();
      CC.rect(ctx, -R * 1.18, -R * 0.25, R * 0.26, R * 0.56, '#232830', 4, 8);
      CC.rect(ctx, R * 0.92, -R * 0.25, R * 0.26, R * 0.56, '#232830', 4, 8);
      CC.circle(ctx, -R * 1.05, R * 0.02, 7, NV, 0);
      CC.circle(ctx, R * 1.05, R * 0.02, 7, NV, 0);
      CC.line(ctx, [-R * 1.02, R * 0.28, -R * 0.45, R * 0.52], 5, INK);
    }
    ctx.restore();
  }

  function drawFaceV3(ctx, c, R, expr, look, talk, lq) {
    const dx = (look || 0) * R * 0.16;
    const eyeY = -R * 0.02, eo = R * 0.34;
    const blink = ((lq + (c.col || '').length * 0.9) % 3.8) < 0.09;
    // ears
    for (const sx of [-1, 1]) {
      CC.circle(ctx, sx * R * 0.96, R * 0.05, R * 0.17, c.skin, 4);
    }
    // head base + cel shadow crescent
    CC.circle(ctx, 0, 0, R, c.skin, 5);
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, R - 3, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = c.shadow || '#EAE1D0';
    ctx.beginPath(); ctx.arc(R * 0.26, -R * 0.04, R * 1.02, 0, Math.PI * 2);
    ctx.globalCompositeOperation = 'source-over';
    // crisp side-crescent cel shadow
    ctx.beginPath(); ctx.arc(-R * 0.24, 0, R, 0, Math.PI * 2);
    ctx.rect(R, -R, -2 * R, 2 * R);
    ctx.fill('evenodd');
    ctx.restore();
    CC.circle(ctx, 0, 0, R, null, 5);

    if (expr === 'blind') {
      CC.rect(ctx, -R * 1.02, eyeY - R * 0.16, R * 2.04, R * 0.32, '#C93B32', 4, 6);
    } else {
      for (const sx of [-1, 1]) {
        const ex = sx * eo + dx;
        if (c.shades) {
          CC.rect(ctx, ex - R * 0.23, eyeY - R * 0.15, R * 0.46, R * 0.28, '#1B1F26', 4, 6);
          CC.line(ctx, [ex - R * 0.14, eyeY - R * 0.08, ex + R * 0.04, eyeY - R * 0.08], 3, NV);
        } else if (blink) {
          CC.line(ctx, [ex - R * 0.15, eyeY + 2, ex + R * 0.15, eyeY + 2], 4.5, INK);
        } else if (expr === 'joy') {
          ctx.beginPath(); ctx.arc(ex, eyeY + 8, R * 0.16, Math.PI * 1.15, Math.PI * 1.85);
          ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
        } else {
          const wide = (expr === 'shocked' || expr === 'scream' || expr === 'scared') ? 1.24 : (expr === 'smug' ? 0.78 : 1.0);
          ctx.save(); ctx.beginPath();
          ctx.ellipse(ex, eyeY, R * 0.19, R * 0.20 * wide, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF'; ctx.fill();
          ctx.lineWidth = 3.8; ctx.strokeStyle = INK; ctx.stroke();
          // iris + pupil + glint
          const pScale = expr === 'shocked' || expr === 'scream' ? 0.65 : 1.0;
          if (expr === 'greedy') {
            CC.text(ctx, '$', ex, eyeY, R * 0.28, PAL.moneyDk, { font: 'PMarker', check: false });
          } else {
            CC.circle(ctx, ex + dx * 0.2, eyeY, R * 0.105 * pScale, c.eyes || '#3E556B', 0);
            CC.circle(ctx, ex + dx * 0.2, eyeY, R * 0.055 * pScale, '#111', 0);
            CC.circle(ctx, ex - R * 0.04, eyeY - R * 0.05, R * 0.032, '#FFF', 0);
          }
          if (expr === 'smug' || expr === 'bored') {
            CC.rect(ctx, ex - R * 0.20, eyeY - R * 0.20, R * 0.40, R * 0.15, c.skin, 0);
            CC.line(ctx, [ex - R * 0.19, eyeY - R * 0.05, ex + R * 0.19, eyeY - R * 0.05], 4, INK);
          }
          ctx.restore();
        }
        // expressive eyebrows
        const by = eyeY - R * 0.28;
        ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.lineCap = 'round';
        ctx.beginPath();
        if (expr === 'angry' || expr === 'furious') {
          ctx.moveTo(ex - sx * R * 0.18, by - R * 0.08);
          ctx.lineTo(ex + sx * R * 0.16, by + R * 0.08);
        } else if (expr === 'worried' || expr === 'scared' || expr === 'sad') {
          ctx.moveTo(ex - sx * R * 0.18, by + R * 0.07);
          ctx.lineTo(ex + sx * R * 0.16, by - R * 0.07);
        } else if (expr === 'smug' && sx > 0) {
          ctx.moveTo(ex - R * 0.16, by - R * 0.10);
          ctx.quadraticCurveTo(ex, by - R * 0.18, ex + R * 0.16, by - R * 0.06);
        } else {
          ctx.moveTo(ex - R * 0.16, by);
          ctx.quadraticCurveTo(ex, by - R * 0.08, ex + R * 0.16, by);
        }
        ctx.stroke();
      }
      if (c.shades) CC.line(ctx, [-eo + R * 0.22, eyeY - R * 0.05, eo - R * 0.22, eyeY - R * 0.05], 4, INK);
    }

    // forehead worry creases when stressed/shocked
    if (expr === 'worried' || expr === 'scared' || expr === 'shocked') {
      CC.line(ctx, [-R * 0.26, -R * 0.48, 0, -R * 0.52, R * 0.26, -R * 0.48], 2.5, '#A09582');
      CC.line(ctx, [-R * 0.18, -R * 0.58, R * 0.18, -R * 0.58], 2.2, '#A09582');
    }

    // glasses frames
    if (c.glasses === 'round') {
      for (const sx of [-1, 1]) CC.circle(ctx, sx * eo + dx, eyeY, R * 0.25, null, 4, '#2A2F38');
      CC.line(ctx, [-eo + R * 0.25 + dx, eyeY, eo - R * 0.25 + dx, eyeY], 3.5, '#2A2F38');
    } else if (c.glasses === 'square' || c.glasses === 'half') {
      for (const sx of [-1, 1]) CC.rect(ctx, sx * eo + dx - R * 0.24, eyeY - R * 0.19, R * 0.48, R * 0.36, null, 4.5, 6);
      CC.line(ctx, [-eo + R * 0.24 + dx, eyeY - R * 0.04, eo - R * 0.24 + dx, eyeY - R * 0.04], 4, INK);
    }

    // mouth (animated when talk is set)
    const my = R * 0.48;
    const talkOpen = talk ? 0.5 + 0.5 * Math.sin(lq * 18) : 0;
    ctx.lineWidth = 4.5; ctx.strokeStyle = INK;
    if (expr === 'shocked' || expr === 'scream' || (talk && talkOpen > 0.35)) {
      const mh = expr === 'scream' ? R * 0.26 : (expr === 'shocked' ? R * 0.19 : R * (0.10 + 0.10 * talkOpen));
      CC.ellipse(ctx, dx * 0.5, my, R * 0.17, mh, '#5A2128', 4);
    } else if (expr === 'joy' || expr === 'greedy') {
      ctx.beginPath(); ctx.arc(dx * 0.5, my - R * 0.06, R * 0.24, 0.15, Math.PI - 0.15);
      ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    } else if (expr === 'confident' || expr === 'happy' || expr === 'smug') {
      ctx.beginPath(); ctx.moveTo(-R * 0.20, my);
      ctx.quadraticCurveTo(0, my + R * 0.16, R * 0.24, my - (expr === 'smug' ? R * 0.08 : R * 0.02));
      ctx.stroke();
    } else if (expr === 'worried' || expr === 'scared') {
      CC.line(ctx, [-R * 0.20, my + 4, -R * 0.08, my - 4, R * 0.06, my + 5, R * 0.20, my - 2], 4.2, INK);
    } else if (expr === 'angry' || expr === 'furious' || expr === 'sad') {
      ctx.beginPath(); ctx.moveTo(-R * 0.20, my + R * 0.08);
      ctx.quadraticCurveTo(0, my - R * 0.12, R * 0.20, my + R * 0.08); ctx.stroke();
    } else {
      CC.line(ctx, [-R * 0.18, my, R * 0.18, my], 4.2, INK);
    }

    drawHairV3(ctx, c, R);
  }

  function drawBodyV3(ctx, c, pose, lq) {
    // Detailed torso (waist at y=0, shoulders at y=-145)
    ctx.save();
    CC.poly(ctx, [-68, 0, -76, -135, -30, -155, 30, -155, 76, -135, 68, 0], c.col, 5);
    if (c.outfit === 'leather') {
      // Jensen's signature notched biker lapels & diagonal silver zipper
      CC.poly(ctx, [-26, -154, 0, -110, 26, -154], c.inner || '#2D323A', 4);
      CC.poly(ctx, [-42, -148, -14, -108, -32, -88, -56, -115], '#282C33', 4);
      CC.poly(ctx, [42, -148, 14, -108, 32, -88, 56, -115], '#282C33', 4);
      CC.line(ctx, [16, -108, 16, -8], 5, '#C4CBD4');
      CC.rect(ctx, 11, -96, 10, 14, '#E2E8F0', 2.5, 2);
      CC.line(ctx, [-54, -55, -24, -40], 4, '#9AA2AC');
      CC.line(ctx, [54, -55, 24, -40], 4, '#9AA2AC');
    } else if (c.outfit === 'suit' || c.outfit === 'uniform') {
      CC.poly(ctx, [-28, -154, 0, -74, 28, -154], '#FFFFFF', 4);
      if (c.bowtie) {
        CC.poly(ctx, [-22, -144, 0, -134, -22, -124], c.tie || PAL.red, 3.5);
        CC.poly(ctx, [22, -144, 0, -134, 22, -124], c.tie || PAL.red, 3.5);
        CC.circle(ctx, 0, -134, 7, c.tie || PAL.red, 3);
      } else if (c.tie) {
        CC.poly(ctx, [-8, -136, 8, -136, 13, -52, 0, -34, -13, -52], c.tie, 3.5);
      }
      // jacket lapels
      CC.line(ctx, [-30, -152, -14, -76], 4, INK);
      CC.line(ctx, [30, -152, 14, -76], 4, INK);
      if (c.flagPin) {
        CC.rect(ctx, 28, -114, 18, 11, PAL.red, 2, 2);
        CC.rect(ctx, 28, -114, 8, 6, PAL.navy, 0);
      }
      if (c.badge) CC.circle(ctx, 36, -108, 12, PAL.gold, 3);
    } else if (c.outfit === 'hoodie') {
      CC.line(ctx, [-16, -152, -16, -108], 4, '#FAF8F2');
      CC.line(ctx, [16, -152, 16, -108], 4, '#FAF8F2');
      CC.poly(ctx, [-45, -152, 0, -130, 45, -152], '#181A20', 4);
    } else if (c.pearls) {
      for (let i = -3; i <= 3; i++) CC.circle(ctx, i * 11, -138 + Math.abs(i) * 4, 6, '#FFFDF8', 2.5);
    }
    ctx.restore();
  }

  function drawLimbsV3(ctx, c, pose, lq, sxBody, flip) {
    // Articulated shoulder-elbow-hand arms
    const PMap = {
      idle: [[-0.25, 0.25], [0.25, -0.25]],
      hips: [[-0.58, 1.15], [0.58, -1.15]],
      point: [[-0.25, 0.25], [1.45, -0.15]],
      cheer: [[-2.35, 0.2], [2.35, -0.2]],
      shrug: [[-1.15, 1.35], [1.15, -1.35]],
      think: [[-0.4, 1.1], [0.85, 2.0]],
      fist: [[-0.35, 0.3], [2.25, -0.35]],
      cross: [[-0.65, 1.7], [0.65, -1.7]],
      beg: [[-1.4, -0.4], [1.4, 0.4]],
      hold: [[-0.25, 0.25], [0.95, 1.05]]
    };
    const [aL, aR] = PMap[pose] || PMap.idle;
    const osc = Math.sin(lq * 3.5) * 0.05;
    for (const side of [-1, 1]) {
      const [shA, elB] = side < 0 ? aL : aR;
      const sx = side * 72, sy = -132;
      const ex = sx + Math.sin(shA + side * osc) * 64, ey = sy + Math.cos(shA + side * osc) * 64;
      const a2 = shA + elB;
      const hx = ex + Math.sin(a2) * 58, hy = ey + Math.cos(a2) * 58;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = INK; ctx.lineWidth = 34;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.strokeStyle = c.col; ctx.lineWidth = 24;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      // detailed gloved/skin hand
      CC.circle(ctx, hx, hy, 16, c.skin, 4);
      if (pose === 'point' && side > 0) {
        CC.line(ctx, [hx, hy - 3, hx + Math.sin(a2) * 24, hy + Math.cos(a2) * 24], 9, c.skin);
      }
    }
  }

  const PC = {
    hero: (ctx, s, key, base, track) => {
      const c = CAST[key] || CAST.analyst;
      const lq = CC.q(s.lt);
      const st = Object.assign({ x: W / 2, y: 860, s: 1.25, pose: 'idle', expr: 'neutral', flip: false, look: 0, talk: false, legs: true, sweat: false, jumpY: 0 }, base || {});
      let say = null;
      for (const e of track || []) {
        const at = e.at || 0, d = e.dur || 0.45;
        if (e.slideIn || e.slideTo != null) CC.cue('whoosh', at);
        if (e.say || e.popIn) CC.cue('pop', at);
        if (lq < at) continue;
        const k = TM.clamp((lq - at) / d, 0, 1);
        const on = e.until == null ? true : lq < e.until;
        if (e.pose) st.pose = e.pose;
        if (e.expr) st.expr = e.expr;
        if (e.talk != null) st.talk = !!e.talk && on;
        if (e.sweat != null) st.sweat = !!e.sweat && on;
        if (e.slideIn) { const fromX = e.slideIn === 'right' ? W + 320 : -320; st.x = TM.lerp(fromX, st.x, CC.easeOut(k)); }
        if (e.slideTo != null) st.x = TM.lerp(st.x, e.slideTo, TM.smooth(k));
        if (e.jump) { const a = TM.clamp((lq - at) / d, 0, 1); st.jumpY -= (e.jump === true ? 90 : e.jump) * Math.sin(a * Math.PI); }
        if (e.say) say = on ? e : null;
      }
      const breathe = Math.sin(lq * 2.6 + key.length) * 4;
      const hipY = st.y + st.jumpY;
      ctx.save();
      ctx.translate(st.x, hipY);
      ctx.scale(st.s * (st.flip ? -1 : 1), st.s);
      // legs if standing full body
      const bodyY = st.legs ? -105 : 0;
      if (st.legs) {
        CC.ellipse(ctx, 0, 6, 86, 18, 'rgba(0,0,0,0.22)', 0);
        for (const lx of [-30, 30]) {
          CC.line(ctx, [lx, bodyY + 5, lx, -10], 24, '#1D222D');
          CC.rect(ctx, lx - 16, -16, 44, 20, '#14151A', 4, 8);
        }
      }
      ctx.translate(0, bodyY + breathe * 0.5);
      drawBodyV3(ctx, c, st.pose, lq);
      drawLimbsV3(ctx, c, st.pose, lq);
      ctx.translate(0, -238 + breathe * 0.4);
      const R = 92;
      drawFaceV3(ctx, c, R, st.expr, st.look, st.talk, lq);
      if (st.sweat) {
        for (let i = 0; i < 2; i++) {
          const sy = -R * 0.55 + ((lq * 65 + i * 24) % 44);
          const sx = -R * 0.72 + i * 18;
          CC.poly(ctx, [sx, sy - 14, sx + 9, sy + 4, sx, sy + 12, sx - 9, sy + 4], '#5FB0EA', 3);
        }
      }
      if (st.expr === 'shocked' || st.expr === 'scream') {
        CC.text(ctx, '?!', R * 1.15, -R * 0.85, 42, PAL.red, { font: 'PMarker', check: false });
      } else if (st.expr === 'furious') {
        CC.line(ctx, [-R * 0.65, -R * 0.75, -R * 0.48, -R * 0.65], 4, PAL.red);
        CC.line(ctx, [-R * 0.48, -R * 0.75, -R * 0.65, -R * 0.65], 4, PAL.red);
      }
      ctx.restore();
      if (say) {
        const bx = st.x + (say.side || 1) * (120 * st.s);
        const by = hipY - (st.legs ? 430 : 320) * st.s;
        CC.speech(ctx, say.say, bx, Math.max(150, by), s.lt, say.at || 0, { side: say.side || 1, size: say.size || 34 });
      }
    }
  };

  /* ------------------------------------------------------------------ bespoke story props */
  const G = {
    chipHero: (ctx, x, y, s, label, cracked, lt) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      for (let i = -3; i <= 3; i++) {
        CC.rect(ctx, i * 28 - 7, -236, 14, 34, PAL.gold, 3, 3);
        CC.rect(ctx, i * 28 - 7, 2, 14, 34, PAL.gold, 3, 3);
        CC.rect(ctx, -152, -100 + i * 24 - 7, 34, 14, PAL.gold, 3, 3);
        CC.rect(ctx, 118, -100 + i * 24 - 7, 34, 14, PAL.gold, 3, 3);
      }
      CC.rect(ctx, -120, -206, 240, 212, '#1E2429', 6, 16);
      CC.rect(ctx, -96, -182, 192, 164, '#2A3339', 4, 10);
      CC.rect(ctx, -90, -176, 180, 152, null, 4, 8);
      CC.text(ctx, label || 'NVIDIA AI', 0, -100, 32, NV, { font: 'PMarker', maxW: 165 });
      if (cracked) {
        CC.line(ctx, [16, -202, -12, -135, 18, -95, -20, -20], 7, '#B9FF4B');
        CC.line(ctx, [-12, -135, -62, -105], 4, '#B9FF4B');
        CC.line(ctx, [18, -95, 65, -75], 4, '#B9FF4B');
      }
      ctx.restore();
    },
    crown: (ctx, x, y, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-56, 0, -68, -60, -26, -32, 0, -76, 26, -32, 68, -60, 56, 0], PAL.gold, 5);
      CC.circle(ctx, 0, -30, 8, PAL.red, 3); CC.circle(ctx, -34, -22, 7, NV, 3); CC.circle(ctx, 34, -22, 7, PAL.blue, 3);
      ctx.restore();
    },
    bomb: (ctx, x, y, lt, o) => {
      o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(o.s || 1, o.s || 1);
      CC.rect(ctx, -20, -124, 40, 26, '#3A3F45', 5, 5);
      CC.circle(ctx, 0, -52, 64, '#1F2329', 5.5);
      CC.ellipse(ctx, -22, -72, 14, 24, 'rgba(255,255,255,0.18)', 0);
      CC.line(ctx, [0, -124, 28, -155, 52, -140], 6, PAL.brown);
      const sp = 0.75 + 0.35 * Math.sin(lt * 26);
      CC.circle(ctx, 54, -140, 15 * sp, PAL.orange, 3, PAL.red);
      CC.circle(ctx, 54, -140, 7 * sp, PAL.yellow, 0);
      if (o.label) CC.text(ctx, o.label, 0, -48, 26, PAL.white, { font: 'PMarker', check: false });
      ctx.restore();
    },
    car: (ctx, x, y, s, col) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-240, -30, -210, -82, -65, -88, 12, -142, 130, -138, 225, -72, 260, -48, 245, -24], col || NV, 6);
      CC.poly(ctx, [-38, -88, 18, -126, 112, -124, 175, -82], '#C6E7F5', 4.5);
      CC.line(ctx, [30, -124, 65, -84], 3, '#FFFFFF');
      CC.circle(ctx, -142, -30, 42, '#22252A', 6); CC.circle(ctx, -142, -30, 22, '#DCE1E7', 4);
      CC.circle(ctx, 148, -30, 42, '#22252A', 6); CC.circle(ctx, 148, -30, 22, '#DCE1E7', 4);
      CC.rect(ctx, 226, -64, 24, 16, PAL.yellow, 3, 4);
      ctx.restore();
    },
    rack: (ctx, x, y, label, lt, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.rect(ctx, -84, -310, 168, 310, '#272C33', 5.5, 10);
      for (let i = 0; i < 6; i++) {
        const sy = -282 + i * 44;
        CC.rect(ctx, -66, sy, 132, 32, '#3D444E', 3.5, 4);
        const on = Math.sin(lt * 10 + i * 1.9) > 0;
        CC.circle(ctx, -46, sy + 16, 6, on ? NV : '#365820', 0);
        CC.circle(ctx, -26, sy + 16, 6, i % 2 ? '#59C7F5' : PAL.gold, 0);
      }
      if (label) {
        CC.rect(ctx, -80, -360, 160, 42, PAL.white, 4.5, 6);
        CC.text(ctx, label, 0, -339, 24, INK, { font: 'PMarker', maxW: 146 });
      }
      ctx.restore();
    },
    crate: (ctx, x, y, label, s, col) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      CC.rect(ctx, -90, -160, 180, 160, col || '#C89E68', 5.5, 6);
      CC.line(ctx, [-90, -160, 90, 0], 4, '#8A6337'); CC.line(ctx, [90, -160, -90, 0], 4, '#8A6337');
      CC.rect(ctx, -76, -146, 152, 132, null, 3.5);
      if (label) {
        CC.rect(ctx, -72, -104, 144, 48, PAL.cream, 3.5, 4);
        CC.text(ctx, label, 0, -80, 26, INK, { font: 'PMarker', maxW: 132 });
      }
      ctx.restore();
    },
    toaster: (ctx, x, y, lt, s) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      const pop = Math.sin(Math.min(1, lt * 1.5) * Math.PI * 0.5) * 42;
      CC.rect(ctx, -70, -215 - pop, 140, 88, '#464E57', 5, 10);
      CC.rect(ctx, -44, -198 - pop, 88, 54, NV, 4, 6);
      CC.text(ctx, 'AI CHIP', 0, -171 - pop, 22, PAL.white, { font: 'PMarker' });
      CC.rect(ctx, -115, -160, 230, 160, '#D2D8DF', 6, 26);
      CC.rect(ctx, -90, -135, 180, 16, '#2F343A', 3.5, 6);
      CC.rect(ctx, 115, -96, 28, 18, PAL.red, 4, 5);
      CC.circle(ctx, -46, -60, 22, PAL.orange, 4);
      CC.text(ctx, 'TOAST', 38, -60, 28, '#555C64', { font: 'PMarker' });
      ctx.restore();
    },
    printer: (ctx, x, y, lt) => {
      ctx.save(); ctx.translate(x, y);
      CC.rect(ctx, -190, -250, 380, 250, '#3C4652', 6, 16);
      CC.rect(ctx, -155, -210, 310, 90, '#262D35', 4.5, 10);
      CC.circle(ctx, -65, -165, 32, PAL.gold, 4.5); CC.circle(ctx, 65, -165, 32, PAL.gold, 4.5);
      CC.rect(ctx, -120, -92, 240, 52, '#1D2228', 4.5, 6);
      CC.text(ctx, '$$ PRINTER', 0, -66, 28, PAL.money, { font: 'PMarker' });
      for (let i = 0; i < 5; i++) {
        const ph = (lt * 1.35 + i * 0.2) % 1;
        P.bill(ctx, -100 + i * 50 + Math.sin(ph * 6) * 20, -260 - ph * 200, { s: 0.8, rot: (i - 2) * 0.2 });
      }
      ctx.restore();
    },
    gascan: (ctx, x, y, s, rot) => {
      ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s || 1, s || 1);
      CC.poly(ctx, [-70, 0, -70, -155, -18, -192, 70, -192, 70, 0], PAL.red, 5.5);
      CC.rect(ctx, 14, -175, 38, 44, PAL.paper, 4, 6);
      CC.rect(ctx, -64, -222, 28, 36, PAL.yellow, 4, 4);
      CC.text(ctx, 'GAS', 0, -82, 38, PAL.white, { font: 'PMarker' });
      ctx.restore();
    },
    flames: (ctx, x, y, lt, w, h) => {
      ctx.save(); ctx.translate(x, y);
      for (let i = 0; i < 6; i++) {
        const fx = (i - 2.5) * (w / 6);
        const fh = h * (0.7 + 0.3 * Math.sin(lt * 10 + i * 1.7));
        CC.poly(ctx, [fx - w / 9, 0, fx - w / 16, -fh * 0.55, fx, -fh, fx + w / 16, -fh * 0.55, fx + w / 9, 0], i % 2 ? PAL.orange : PAL.red, 4.5);
        CC.poly(ctx, [fx - w / 18, 0, fx, -fh * 0.55, fx + w / 18, 0], PAL.yellow, 0);
      }
      ctx.restore();
    },
    speedSign: (ctx, x, y, lim) => {
      ctx.save(); ctx.translate(x, y);
      CC.line(ctx, [0, 0, 0, -360], 12, '#6E747A');
      CC.rect(ctx, -120, -500, 240, 270, PAL.white, 6, 14);
      CC.rect(ctx, -106, -486, 212, 242, null, 4, 10);
      CC.text(ctx, 'SPEED\nLIMIT', 0, -425, 36, INK, { font: 'PMarker', lh: 1.05 });
      CC.text(ctx, String(lim || '55'), 0, -310, 106, INK, { font: 'PMarker' });
      ctx.restore();
    },
    door: (ctx, x, y, num, col, openU) => {
      ctx.save(); ctx.translate(x, y);
      CC.rect(ctx, -145, -460, 290, 460, '#22262C', 7, 10);
      const wOpen = 266 * (1 - 0.68 * TM.clamp(openU || 0, 0, 1));
      if (openU > 0.05) CC.rect(ctx, -133, -448, 266, 436, col || NV, 0, 6);
      CC.rect(ctx, -133, -448, Math.max(30, wOpen), 436, col === PAL.red ? '#7D2824' : '#3E6B24', 5.5, 6);
      CC.circle(ctx, -133 + Math.max(22, wOpen - 28), -220, 13, PAL.gold, 3);
      CC.text(ctx, num, 0, -340, 60, PAL.white, { font: 'PMarker' });
      ctx.restore();
    },
    magnify: (ctx, x, y, r, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0.62);
      const rr = r || 105;
      CC.line(ctx, [0, rr, 0, rr + 165], 26, PAL.brown);
      CC.circle(ctx, 0, 0, rr, 'rgba(205,238,250,0.28)', 14, '#2A2F36');
      CC.circle(ctx, 0, 0, rr - 10, null, 5, PAL.gold);
      ctx.restore();
    },
    clock: (ctx, x, y, hrText, angle) => {
      ctx.save(); ctx.translate(x, y);
      CC.circle(ctx, 0, 0, 80, PAL.white, 6);
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        CC.line(ctx, [Math.cos(a) * 60, Math.sin(a) * 60, Math.cos(a) * 70, Math.sin(a) * 70], 3.5);
      }
      CC.line(ctx, [0, 0, Math.cos(angle - Math.PI / 2) * 48, Math.sin(angle - Math.PI / 2) * 48], 6, PAL.red);
      CC.line(ctx, [0, 0, Math.cos(angle * 4) * 60, Math.sin(angle * 4) * 60], 4, INK);
      CC.circle(ctx, 0, 0, 8, INK, 0);
      if (hrText) CC.text(ctx, hrText, 0, 114, 34, PAL.red, { font: 'PMarker' });
      ctx.restore();
    },
    nodeWeb: (ctx, cx, cy, nodes, u, pulse) => {
      nodes.forEach((nd, idx) => {
        const x2 = cx + Math.cos(nd.a) * nd.dist, y2 = cy + Math.sin(nd.a) * nd.dist;
        CC.line(ctx, [cx, cy, x2, y2], 9, nd.col || NV, TM.clamp(u * 1.4 - idx * 0.12, 0, 1), false);
        const pop = CC.easeOut(TM.clamp((u - 0.15 - idx * 0.1) * 2.2, 0, 1));
        if (pop > 0) {
          ctx.save(); ctx.translate(x2, y2); ctx.scale(pop, pop);
          CC.rect(ctx, -120, -48, 240, 96, PAL.white, 5.5, 16);
          CC.text(ctx, nd.label, 0, 0, 36, INK, { font: 'PMarker', maxW: 215 });
          ctx.restore();
        }
      });
      ctx.save(); ctx.translate(cx, cy);
      const sc = 1 + 0.04 * Math.sin(pulse * 5);
      ctx.scale(sc, sc);
      CC.rect(ctx, -165, -76, 330, 152, NV, 6, 18);
      CC.text(ctx, 'CUDA\nLOCK-IN', 0, 0, 44, PAL.white, { font: 'PMarker', lh: 1.05 });
      ctx.restore();
    }
  };

  /* ------------------------------------------------------------------ 41 bespoke scenes */
  const SHOTS = [
    /* 1. 0.00 - 8.06: "This is Nvidia." -> "$3T King of AI" (Hero waist-up portrait + crown) */
    {
      start: 0.00, end: 8.06,
      cam: (lt) => lt < 0.88 ? CC.cam.punch(960, 500, 1.12, 0.2)(lt) : CC.cam.zoom(1.05, 960, 500)(lt, lt / 8.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 0.88) {
          drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'green' });
          CC.obj(ctx, s, { x: W / 2, y: 740, in: 'pop', at: 0.04, s: 1.45 }, c => G.chipHero(c, 0, 0, 1.0, 'NVIDIA', false, lt));
          CC.word(ctx, 'THIS IS NVIDIA', W / 2, 200, 82, NV, lt, 0.16);
        } else {
          drawEnv(ctx, s, 'techDark', { floor: 900, glow: 'green', glowX: 640 });
          P.barChart(ctx, s, 1140, 895, 620, 460, [24, 58, 125, 250, 430], 1.1, {
            cols: ['#7BB638', '#83C236', NV, NV, '#9EE030'],
            labels: ['', '', '$1T', '$2T', '$3T'], ls: 34, labelCol: PAL.white, axisCol: '#B8C4D4', gap: 0.42
          });
          PC.hero(ctx, s, 'jensen', { x: 560, y: 900, s: 1.48, legs: false, expr: 'confident' }, [
            { at: 0.9, pose: 'present', say: '$3 TRILLION!', side: 1, until: 4.6 },
            { at: 4.7, pose: 'hips', expr: 'smug' }
          ]);
          G.crown(ctx, 560, 395, 1.12);
          CC.callout(ctx, 'UNDISPUTED KING OF AI', 1320, 175, lt, 1.4, { bg: NV, col: PAL.white, size: 48, maxW: 860 });
        }
      }
    },

    /* 2. 8.06 - 13.37: Fund managers owned it -> Big Tech begged */
    {
      start: 8.06, end: 13.37, whip: 'left',
      cam: CC.cam.pan(860, 540, 1080, 540, 1.04, 2.3, 1.0),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'wallstreet', { floor: 880 });
        PC.hero(ctx, s, 'tycoon', { x: 400, y: 880, s: 1.25, expr: 'greedy' }, [
          { at: 0.2, pose: 'cheer', say: 'ALL IN NVDA!', side: 1, until: 2.5 }
        ]);
        CC.obj(ctx, s, { x: 1120, y: 880, in: 'pop', at: 2.2, s: 1.25 }, c => P.podium(c, 0, 0, { col: '#252B33', label: 'H100' }));
        CC.obj(ctx, s, { x: 1120, y: 550, in: 'drop', at: 2.4, s: 0.65 }, c => G.chipHero(c, 0, 0, 1, 'AI', false, lt));
        PC.hero(ctx, s, 'bigtech', { x: 1520, y: 880, s: 1.25, flip: true, expr: 'worried' }, [
          { at: 2.55, pose: 'beg', say: 'SELL US CHIPS!', side: -1, until: 5.2 }
        ]);
        if (lt < 2.6) CC.callout(ctx, 'WALL STREET OWNED IT', 520, 175, lt, 0.35, { bg: PAL.gold, size: 44, maxW: 650 });
        else CC.callout(ctx, 'BIG TECH BEGGED FOR CHIPS', 1360, 175, lt, 2.75, { bg: NV, col: PAL.white, size: 44, maxW: 720 });
      }
    },

    /* 3. 13.37 - 19.29: SEC Bomb Drop -> 10-Q Overdue */
    {
      start: 13.37, end: 19.29,
      cam: CC.cam.zoom(1.05, 960, 540),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        P.bank(ctx, 960, 620, { s: 0.95, label: 'SEC', col: '#EFE8D6' });
        P.desk(ctx, 960, 880, { w: 780 });
        if (lt < 2.3) {
          CC.obj(ctx, s, { x: 960, y: 695, in: 'drop', at: 0.25, dur: 0.45, s: 1.4 }, c => G.bomb(c, 0, 0, lt, { label: 'DEC 26' }));
          CC.callout(ctx, 'DECEMBER 2026: SEC FILING BOMB', 960, 165, lt, 0.35, { bg: PAL.red, col: PAL.white, size: 48, maxW: 960 });
        } else {
          const puffU = TM.clamp((lt - 2.3) / 0.8, 0, 1);
          if (puffU < 1) P.puff(ctx, 960, 560, puffU, 3.2);
          CC.obj(ctx, s, { x: 800, y: 695, in: 'pop', at: 2.35, rot: -0.07, s: 1.6 }, c => P.document(c, 0, 0, { title: 'FORM 10-Q' }));
          CC.obj(ctx, s, { x: 1140, y: 695, in: 'pop', at: 2.5, rot: 0.12, s: 1.45 }, c => P.document(c, 0, 0, { title: 'UNFILED' }));
          CC.stamp(ctx, s, 'OVERDUE', 980, 520, 2.75, { col: PAL.red, size: 112, rot: -0.14 });
        }
      }
    },

    /* 4. 19.29 - 29.66: Forgot to count money? -> PwC auditor "UNRELIABLE" */
    {
      start: 19.29, end: 29.66, whip: 'right',
      cam: (lt) => lt < 4.79 ? CC.cam.hold(660, 540, 1.05)() : CC.cam.pan(660, 540, 1260, 540, 1.05, 4.7, 0.7)(lt, lt / 10.3, 10.3),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        CC.line(ctx, [960, 80, 960, 880], 6, '#B8AE98');
        P.desk(ctx, 560, 880, { w: 480 });
        CC.obj(ctx, s, { x: 650, y: 695, in: 'pop', at: 0.4, s: 1.25 }, c => P.moneyBag(c, 0, 0, { label: '$3T' }));
        PC.hero(ctx, s, 'tycoon', { x: 380, y: 880, s: 1.25, expr: 'worried' }, [
          { at: 0.2, pose: 'think', say: 'LOST COUNT?!', side: 1, until: 4.6 }
        ]);
        P.desk(ctx, 1380, 880, { w: 480 });
        CC.obj(ctx, s, { x: 1320, y: 695, in: 'pop', at: 4.85, s: 1.5 }, c => P.document(c, 0, 0, { title: 'PwC AUDIT' }));
        PC.hero(ctx, s, 'analyst', { x: 1590, y: 880, s: 1.32, flip: true, expr: 'angry' }, [
          { at: 4.8, slideIn: 'right', pose: 'point', say: 'NOT QUITE.', side: -1, until: 7.4 },
          { at: 7.5, pose: 'hips', expr: 'worried', say: 'UNRELIABLE!', side: -1, until: 10.2 }
        ]);
        CC.callout(ctx, 'PwC AUDITORS', 1240, 155, lt, 5.1, { bg: PAL.orange, col: PAL.white, size: 44, maxW: 480 });
        CC.stamp(ctx, s, 'UNRELIABLE', 1320, 495, 7.6, { col: PAL.red, size: 84, rot: -0.1 });
      }
    },

    /* 5. 29.66 - 39.99: Bow-tie Analyst & Trader Dialogue: Cook books -> Receipt -> Smuggled Chips */
    {
      start: 29.66, end: 39.99,
      cam: CC.cam.zoom(1.04, 960, 560),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'boardroom', { floor: 880 });
        P.desk(ctx, 960, 880, { w: 780, col: '#5E3B26' });
        PC.hero(ctx, s, 'analyst', { x: 470, y: 880, s: 1.34, expr: 'shocked' }, [
          { at: 0.1, pose: 'shrug', say: 'COOK THE\nBOOKS?!', side: 1, until: 2.7 },
          { at: 6.4, pose: 'point', expr: 'angry', say: 'SMUGGLED\nAI CHIPS?!', side: 1, until: 10.1 }
        ]);
        PC.hero(ctx, s, 'trader2', { x: 1450, y: 880, s: 1.34, flip: true, expr: 'smug' }, [
          { at: 2.75, pose: 'hold', say: 'JUST LOST\nA RECEIPT.', side: -1, until: 6.3 },
          { at: 6.6, pose: 'cheer', expr: 'scream' }
        ]);
        CC.obj(ctx, s, { x: 960, y: 695, in: 'drop', at: 6.5, s: 1.2 }, c => G.crate(c, 0, 0, 'SMUGGLED'));
        if (lt >= 6.8) CC.obj(ctx, s, { x: 960, y: 495, in: 'pop', at: 6.85 }, c => P.xmark(c, 0, 0, 110));
      }
    },

    /* 6. 39.99 - 46.24: 3-Panel Montage: Resigned -> Reinstated -> 12 Hrs Grilled */
    {
      start: 39.99, end: 46.24, whip: 'left',
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { glow: 'red' });
        const panels = [
          { t: 0.1, x: 350, title: 'WEEK 1: RESIGNED', bg: '#EBE3D2', fn: (px) => { PC.hero(ctx, s, 'jensen', { x: px, y: 810, s: 1.05, expr: 'sad', pose: 'slump' }, []); } },
          { t: 1.9, x: 960, title: 'WEEK 2: REINSTATED', bg: '#E3ECD9', fn: (px) => { PC.hero(ctx, s, 'jensen', { x: px, y: 810, s: 1.05, expr: 'smug', pose: 'hips' }, []); } },
          { t: 3.7, x: 1570, title: 'WEEK 3: 12 HRS GRILLED', bg: '#F4DFDC', fn: (px) => { PC.hero(ctx, s, 'jensen', { x: px, y: 810, s: 1.05, expr: 'worried', sweat: true, pose: 'hips' }, []); } }
        ];
        panels.forEach(p => {
          if (lt < p.t) return;
          CC.rect(ctx, p.x - 260, 145, 520, 770, p.bg, 7, 18);
          p.fn(p.x);
          CC.callout(ctx, p.title, p.x, 225, lt, p.t + 0.15, { bg: PAL.navy, col: PAL.white, size: 36, maxW: 460 });
        });
      }
    },

    /* 7. 46.24 - 57.34: National Security Crisis -> Leather Jacket & Ego (Hero Close-up) */
    {
      start: 46.24, end: 57.34,
      cam: (lt) => lt < 7.98 ? CC.cam.zoom(1.05)(lt, lt / 8) : CC.cam.punch(960, 500, 1.12, 8.0)(lt),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 7.98) {
          drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'red' });
          P.bank(ctx, 1360, 880, { s: 1.15, label: 'CONGRESS', col: '#DCE2EC' });
          CC.obj(ctx, s, { x: 520, y: 740, in: 'pop', at: 0.3, s: 1.25 }, c => G.chipHero(c, 0, 0, 1, 'USA AI', true, lt));
          CC.callout(ctx, 'NATIONAL SECURITY CRISIS', W / 2, 175, lt, 0.5, { bg: PAL.red, col: PAL.white, size: 54, maxW: 1100 });
        } else {
          drawEnv(ctx, s, 'techDark', { floor: 920, glow: 'green' });
          PC.hero(ctx, s, 'jensen', { x: W / 2, y: 920, s: 1.75, legs: false, expr: 'smug', pose: 'hips' }, []);
          CC.word(ctx, 'LEATHER JACKET\n& MASSIVE EGO', W / 2, 200, 68, PAL.gold, lt, 8.15);
        }
      }
    },

    /* 8. 57.34 - 62.50: Rewind -> Didn't make AI brains */
    {
      start: 57.34, end: 62.50,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 2.75) {
          CC.chapter(ctx, s, 'HOW NVIDIA BEGAN', { kicker: '<< REWIND 1999-2011', at: 0.1, dur: 0.8, size: 90 });
        } else {
          drawEnv(ctx, s, 'gridPaper', { floor: 880 });
          CC.obj(ctx, s, { x: 640, y: 730, in: 'pop', at: 2.8, s: 1.15 }, c => G.chipHero(c, 0, 0, 1, 'GAMING GPU', false, lt));
          CC.obj(ctx, s, { x: 1260, y: 710, in: 'pop', at: 3.1, s: 1.5 }, c => P.document(c, 0, 0, { title: 'AI BRAIN' }));
          CC.obj(ctx, s, { x: 1260, y: 560, in: 'pop', at: 3.4 }, c => P.xmark(c, 0, 0, 130));
          CC.callout(ctx, 'NOT AI BRAINS YET', W / 2, 180, lt, 3.0, { bg: PAL.navy, col: PAL.white, size: 50, maxW: 900 });
        }
      }
    },

    /* 9. 62.50 - 70.62: Kevin playing Call of Duty -> Mom "Go to bed, Kevin." */
    {
      start: 62.50, end: 70.62, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'green', glowX: 1220 });
        P.desk(ctx, 1260, 880, { w: 520, col: '#4F3524' });
        CC.obj(ctx, s, { x: 1260, y: 695, in: 'pop', at: 0.2, s: 1.45 }, c => P.computer(c, 0, 0, { screen: '#9BE0FA', text: 'CALL OF DUTY' }));
        PC.hero(ctx, s, 'kevin', { x: 890, y: 880, s: 1.25, expr: 'joy' }, [
          { at: 0.2, pose: 'cheer' },
          { at: 5.05, say: 'LOOK MOM,\nSHADOWS!', side: -1, until: 6.2 }
        ]);
        if (lt >= 6.0) {
          PC.hero(ctx, s, 'mom', { x: 400, y: 880, s: 1.28, expr: 'angry' }, [
            { at: 6.02, slideIn: 'left', pose: 'point', say: 'GO TO BED,\nKEVIN.', side: 1, until: 8.0 }
          ]);
        }
        CC.callout(ctx, 'GRAPHICS CARDS FOR GAMERS', 560, 165, lt, 0.4, { bg: PAL.gold, size: 42, maxW: 720 });
      }
    },

    /* 10. 70.62 - 81.79: 2012 Breakthrough: 10x faster than CPUs */
    {
      start: 70.62, end: 81.79, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        PC.hero(ctx, s, 'analyst', { x: 340, y: 880, s: 1.32, expr: 'joy' }, [
          { at: 0.7, pose: 'point', say: '10X FASTER?!', side: 1, until: 3.4 }
        ]);
        CC.callout(ctx, '2012 AI BREAKTHROUGH', 1120, 155, lt, 0.2, { bg: PAL.yellow, size: 50 });
        CC.rect(ctx, 640, 310, 1100, 420, PAL.white, 6, 18);
        CC.text(ctx, 'AI TRAINING SPEED', 1190, 370, 40, INK, { font: 'PMarker' });
        const cpuU = TM.clamp((lt - 3.4) / 6.5, 0, 1);
        const gpuU = CC.easeOut(TM.clamp((lt - 3.6) / 2.2, 0, 1));
        CC.text(ctx, 'CPU (1X)', 760, 480, 34, PAL.greyDk, { font: 'PMarker' });
        CC.rect(ctx, 880, 455, 80 + cpuU * 140, 52, PAL.grey, 4, 8);
        CC.text(ctx, 'GPU (10X)', 760, 610, 34, NV, { font: 'PMarker' });
        CC.rect(ctx, 880, 585, 80 + gpuU * 760, 52, NV, 4, 8);
        if (gpuU > 0.95) CC.word(ctx, '10X FASTER!', 1480, 525, 48, NV, lt, 5.4);
      }
    },

    /* 11. 81.79 - 88.74: Jensen spotted wave -> Software moat CUDA */
    {
      start: 81.79, end: 88.74,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 3.54) {
          CC.bg(ctx, PAL.skyLt);
          P.water(ctx, 740, lt, PAL.blue);
          P.mountain(ctx, 460, 1080, { w: 720, h: 380, col: PAL.tanDk, snow: false });
          PC.hero(ctx, s, 'jensen', { x: 470, y: 740, s: 1.15, expr: 'confident' }, [
            { at: 0.2, pose: 'point', say: 'THE AI WAVE!', side: 1, until: 3.4 }
          ]);
          CC.callout(ctx, 'SPOTTED IT FIRST', 1320, 210, lt, 0.4, { bg: NV, col: PAL.white, size: 46 });
        } else {
          drawEnv(ctx, s, 'gridPaper', { floor: 880, floorCol: PAL.water });
          CC.rect(ctx, 640, 510, 640, 370, PAL.slateDk, 6, 10);
          for (let i = 0; i < 6; i++) CC.rect(ctx, 660 + i * 105, 465, 70, 50, PAL.slateDk, 5, 4);
          CC.obj(ctx, s, { x: 960, y: 470, in: 'pop', at: 3.7, s: 1.05 }, c => G.chipHero(c, 0, 0, 1, 'CUDA', false, lt));
          CC.callout(ctx, 'SOFTWARE MOAT: CUDA', 960, 165, lt, 3.85, { bg: NV, col: PAL.white, size: 52 });
        }
      }
    },

    /* 12. 88.74 - 99.06: OpenAI, Google, Meta, Elon -> Write code in Nvidia's language */
    {
      start: 88.74, end: 99.06,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { glow: 'green' });
        G.nodeWeb(ctx, 960, 530, [
          { a: -2.4, dist: 380, label: 'OPENAI', col: PAL.white },
          { a: -0.74, dist: 380, label: 'GOOGLE', col: PAL.blueLt },
          { a: 0.74, dist: 380, label: 'META', col: PAL.sky },
          { a: 2.4, dist: 380, label: 'ELON / xAI', col: PAL.gold }
        ], TM.clamp(lt / 4.2, 0, 1), lt);
        if (lt >= 7.8) {
          CC.callout(ctx, 'WRITE CODE IN NVIDIA LANGUAGE', 960, 920, lt, 7.9, { bg: PAL.gold, col: INK, size: 46, maxW: 1100 });
        } else {
          CC.callout(ctx, 'EVERYONE LOCKED INTO CUDA', 960, 130, lt, 0.3, { bg: '#28362B', col: PAL.white, size: 46 });
        }
      }
    },

    /* 13. 99.06 - 107.44: By 2024: 80-90% AI chip market */
    {
      start: 99.06, end: 107.44, whip: 'right',
      cam: CC.cam.zoom(1.06),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper');
        CC.callout(ctx, '2024 AI CHIP MARKET SHARE', W / 2, 145, lt, 0.2, { bg: PAL.navy, col: PAL.white, size: 50 });
        const rev = CC.easeOut(TM.clamp((lt - 0.5) / 1.4, 0, 1));
        const cx = 640, cy = 590, r = 275;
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
        CC.callout(ctx, 'OTHERS: ~10%', 1350, 750, lt, 2.2, { bg: PAL.grey, col: PAL.white, size: 40 });
      }
    },

    /* 14. 107.44 - 117.08: Printed money -> Hundreds of billions -> Stock went vertical */
    {
      start: 107.44, end: 117.08,
      cam: (lt) => lt > 7.9 ? CC.cam.punch(1380, 480, 1.12, 8.0)(lt) : CC.cam.zoom(1.04)(lt, lt / 8),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'wallstreet', { floor: 880 });
        G.printer(ctx, 430, 880, lt);
        P.barChart(ctx, s, 820, 880, 420, 460, [20, 400], 5.3, {
          cols: [PAL.grey, PAL.money],
          labels: ['$1M', '$100B+'], ls: 36, labelCol: PAL.white, axisCol: '#B8C4D4', gap: 0.45
        });
        const upU = CC.easeOut(TM.clamp((lt - 7.8) / 1.5, 0, 1));
        if (lt >= 7.7) {
          P.lineChart(ctx, 1310, 310, 450, 520, [[0, 0.08], [0.45, 0.14], [0.7, 0.3], [0.95, 0.98]], upU, { col: NV, lw: 14, axisCol: '#B8C4D4' });
          CC.word(ctx, 'VERTICAL!', 1480, 225, 72, NV, lt, 8.1);
        } else {
          CC.callout(ctx, 'DATA CENTERS = MONEY PRINTER', 960, 165, lt, 0.3, { bg: PAL.money, size: 46, maxW: 960 });
        }
      }
    },

    /* 15. 117.08 - 124.72: Overnight millionaires -> "26 y/o engineer?" "Lambo Tuesday." */
    {
      start: 117.08, end: 124.72, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'wallstreet', { floor: 880 });
        const carX = TM.lerp(2200, 1420, CC.easeOut(TM.clamp((lt - 0.6) / 1.1, 0, 1)));
        G.car(ctx, carX, 880, 1.25, NV);
        PC.hero(ctx, s, 'analyst', { x: 400, y: 880, s: 1.32, expr: 'shocked' }, [
          { at: 1.4, pose: 'point', say: '26 YEAR OLD\nENGINEER?!', side: 1, until: 3.15 }
        ]);
        PC.hero(ctx, s, 'dev26', { x: 960, y: 880, s: 1.3, flip: true, expr: 'smug' }, [
          { at: 3.15, pose: 'hips', say: 'BOUGHT A LAMBO\nTUESDAY.', side: -1, until: 7.5 }
        ]);
        CC.callout(ctx, 'OVERNIGHT MULTIMILLIONAIRES', 960, 165, lt, 0.15, { bg: PAL.gold, size: 46, maxW: 900 });
      }
    },

    /* 16. 124.72 - 137.35: Jensen keynote rock star + black leather jacket */
    {
      start: 124.72, end: 137.35,
      cam: CC.cam.zoom(1.06, 960, 500),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { floor: 890, glow: 'green' });
        P.podium(ctx, W / 2, 890, { col: '#242933', label: 'GTC KEYNOTE' });
        PC.hero(ctx, s, 'jensen', { x: W / 2, y: 690, s: 1.35, legs: false, expr: 'joy' }, [
          { at: 0.2, pose: 'cheer', say: 'NEXT INDUSTRIAL\nREVOLUTION!', side: 1, until: 12.2 }
        ]);
        for (let i = 0; i < 6; i++) {
          const cx = 240 + i * 288;
          const by = 940 - Math.abs(Math.sin(lt * 7 + i)) * 28;
          CC.circle(ctx, cx, by, 54, '#0D1017', 4);
        }
        [300, 580, 1340, 1620].forEach((sx, idx) => P.star(ctx, sx, 280 + (idx % 2) * 70, 38, PAL.gold));
        CC.callout(ctx, 'SILICON VALLEY ROCK STAR', 470, 165, lt, 0.3, { bg: PAL.gold, size: 42, maxW: 680 });
      }
    },

    /* 17. 137.35 - 143.76: Stock up 1000%, nobody reads footnotes (Blindfolded Tycoon!) */
    {
      start: 137.35, end: 143.76,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        P.lineChart(ctx, 250, 210, 920, 470, [[0, 0.1], [0.4, 0.22], [0.75, 0.56], [1, 0.98]], 1, { col: NV, lw: 13 });
        CC.word(ctx, '+1,000%!', 760, 270, 82, NV, lt, 0.2);
        PC.hero(ctx, s, 'tycoon', { x: 640, y: 880, s: 1.32, expr: 'blind' }, [
          { at: 0.1, pose: 'cheer' }
        ]);
        CC.obj(ctx, s, { x: 1440, y: 880, in: 'pop', at: 1.5, s: 1.7 }, c => P.document(c, 0, 0, { title: 'FOOTNOTES*' }));
        CC.stamp(ctx, s, 'IGNORED', 1440, 700, 2.5, { col: PAL.red, size: 80, rot: -0.14 });
      }
    },

    /* 18. 143.76 - 147.80: Tiny problem in Asia blew it open */
    {
      start: 143.76, end: 147.80,
      cam: CC.cam.punch(960, 500, 1.12, 2.1),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { glow: 'red' });
        CC.globeSpin(ctx, s, W / 2, 540, { r: 280, speed: 0.65 });
        const pulse = 1 + 0.3 * Math.sin(lt * 14);
        CC.circle(ctx, 1060, 480, 26 * pulse, PAL.red, 4);
        CC.callout(ctx, 'ASIA', 1200, 415, lt, 0.3, { bg: PAL.red, col: PAL.white, size: 42 });
        CC.cracks(ctx, s, 1060, 480, 1.9, 0.7, { col: PAL.red, len: 360 });
      }
    },

    /* 19. 147.80 - 157.03: Banned from selling best AI chips to China */
    {
      start: 147.80, end: 157.03, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'nightPort', { floor: 880 });
        CC.obj(ctx, s, { x: 420, y: 880, in: 'pop', at: 0.2, s: 1.35 }, c => G.crate(c, 0, 0, 'H100 GPU'));
        P.arrow(ctx, 560, 760, 860, 760, TM.clamp(lt / 2.0, 0, 1), NV, 14);
        CC.obj(ctx, s, { x: 960, y: 880, in: 'drop', at: 4.1 }, c => P.bars(c, 0, 0, { w: 220, h: 480, n: 4 }));
        CC.obj(ctx, s, { x: 1560, y: 880, in: 'pop', at: 0.2, s: 1.1 }, c => P.sign(c, 0, 0, { text: 'CHINA', w: 260, size: 48 }));
        PC.hero(ctx, s, 'regulator', { x: 1240, y: 880, s: 1.28, flip: true, expr: 'angry' }, [
          { at: 4.3, pose: 'point', say: 'EXPORT BANNED!', side: -1, until: 9.0 }
        ]);
        CC.stamp(ctx, s, 'EXPORT BAN', 960, 405, 4.7, { col: PAL.red, size: 92, rot: -0.09 });
      }
    },

    /* 20. 157.03 - 166.61: Washington rule -> Nvidia response: slightly slower chips */
    {
      start: 157.03, end: 166.61,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        P.bank(ctx, 520, 880, { s: 0.95, label: 'WASHINGTON' });
        CC.callout(ctx, 'RULE: NO FOREIGN\nMILITARY AI', 520, 260, lt, 0.25, { bg: PAL.navy, col: PAL.white, size: 42, maxW: 540 });
        if (lt >= 6.1) {
          PC.hero(ctx, s, 'jensen', { x: 1300, y: 880, s: 1.32, flip: true, expr: 'smug' }, [
            { at: 6.2, slideIn: 'right', pose: 'hips', say: 'JUST 1% SLOWER!', side: -1, until: 9.4 }
          ]);
          CC.obj(ctx, s, { x: 1020, y: 800, in: 'pop', at: 6.4, s: 0.72 }, c => G.chipHero(c, 0, 0, 1, 'H800 (99%)', false, lt));
          CC.callout(ctx, 'SLIGHTLY SLOWER FOR CHINA', 1380, 250, lt, 6.5, { bg: NV, col: PAL.white, size: 40, maxW: 580 });
        }
      }
    },

    /* 21. 166.61 - 184.99: Speed limit 55, Nvidia drove 54.9 -> Washington annoyed */
    {
      start: 166.61, end: 184.99, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880, floorCol: '#5B626A' });
        for (let i = 0; i < 6; i++) CC.rect(ctx, 80 + i * 320, 955, 150, 18, PAL.yellow, 0);
        G.speedSign(ctx, 1460, 880, '55');
        const raceX = TM.lerp(240, 1120, CC.easeOut(TM.clamp((lt - 1.0) / 7.5, 0, 1)));
        G.car(ctx, raceX, 880, 1.05, NV);
        CC.callout(ctx, 'NVIDIA SPEED: 54.9 MPH', raceX, 645, lt, 7.6, { bg: NV, col: PAL.white, size: 36, maxW: 540 });
        if (lt >= 13.4) {
          PC.hero(ctx, s, 'senator1', { x: 1660, y: 880, s: 1.28, flip: true, expr: 'furious' }, [
            { at: 13.5, jump: 70, pose: 'fist', say: 'NOT FUNNY!', side: -1, until: 18.2 }
          ]);
        }
      }
    },

    /* 22. 184.99 - 196.14: Gray market overseas: Singapore / Malaysia -> Border routes */
    {
      start: 184.99, end: 196.14,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'nightPort', { floor: 880 });
        G.rack(ctx, 360, 880, 'SINGAPORE', lt, 1.0);
        G.rack(ctx, 640, 880, 'MALAYSIA', lt + 1.2, 1.0);
        CC.line(ctx, [1180, 180, 1180, 880], 8, PAL.red);
        CC.text(ctx, 'BORDER', 1180, 145, 34, PAL.red, { font: 'PMarker' });
        PC.hero(ctx, s, 'smuggler', { x: 940, y: 880, s: 1.24, expr: 'smug' }, [
          { at: 0.4, pose: 'hold' },
          { at: 4.5, slideTo: 1460, dur: 3.5 }
        ]);
        P.arrow(ctx, 840, 620, 1480, 620, TM.clamp((lt - 3.5) / 2.2, 0, 1), PAL.gold, 12);
        CC.callout(ctx, 'OVERSEAS GRAY MARKET', W / 2, 195, lt, 0.25, { bg: PAL.charcoal, col: PAL.gold, size: 48 });
      }
    },

    /* 23. 196.14 - 205.28: Tiny warehouse in Malaysia -> "HD Minecraft?" */
    {
      start: 196.14, end: 205.28, whip: 'right',
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        P.house(ctx, 1420, 880, { w: 380, h: 250, col: PAL.cream, roof: PAL.brown });
        CC.callout(ctx, 'TINY MALAYSIA SHED', 1420, 505, lt, 0.2, { size: 34 });
        G.crate(ctx, 1250, 880, 'GPU', 0.65); G.crate(ctx, 1590, 880, 'GPU', 0.65); G.crate(ctx, 1420, 770, '10,000x', 0.62);
        PC.hero(ctx, s, 'regulator', { x: 430, y: 880, s: 1.28, expr: 'shocked' }, [
          { at: 0.25, pose: 'point', say: 'WHY 10,000\nAI SERVERS?!', side: 1, until: 5.15 }
        ]);
        PC.hero(ctx, s, 'smuggler', { x: 900, y: 880, s: 1.26, flip: true, expr: 'scared', sweat: true }, [
          { at: 5.2, pose: 'shrug', say: 'WE LOVE\nHD MINECRAFT?', side: -1, until: 9.0 }
        ]);
        if (lt >= 5.3) {
          CC.rect(ctx, 865, 395, 82, 82, NV, 5, 6);
          CC.rect(ctx, 882, 415, 18, 18, INK, 0); CC.rect(ctx, 914, 415, 18, 18, INK, 0); CC.rect(ctx, 895, 442, 24, 24, INK, 0);
        }
      }
    },

    /* 24. 205.28 - 214.67: Investors shrugged -> Nobody cared who plugged them in */
    {
      start: 205.28, end: 214.67,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'wallstreet', { floor: 880 });
        PC.hero(ctx, s, 'tycoon', { x: 490, y: 880, s: 1.3, expr: 'joy' }, [
          { at: 0.2, pose: 'shrug', say: 'REVENUE UP!', side: 1, until: 4.5 }
        ]);
        P.lineChart(ctx, 250, 210, 440, 250, [[0, 0.2], [0.5, 0.55], [1, 0.95]], TM.clamp(lt / 2.0, 0, 1), { col: NV, lw: 10, axisCol: '#B8C4D4' });
        G.crate(ctx, 1420, 880, '??? BUYER', 1.45, '#3E4348');
        CC.line(ctx, [900, 830, 1080, 775, 1260, 785], 14, '#111', 1, true);
        CC.callout(ctx, 'WHO CARES WHO PLUGS THEM IN?', 1260, 220, lt, 2.1, { bg: PAL.gold, size: 44, maxW: 720 });
      }
    },

    /* 25. 214.67 - 224.93: Nov 2026 -> Soap Opera -> Headlines Exploded */
    {
      start: 214.67, end: 224.93,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 2.61) {
          CC.chapter(ctx, s, 'NOVEMBER 2026', { kicker: 'AND THEN...', at: 0.1, dur: 0.8, size: 96 });
        } else if (lt < 7.53) {
          drawEnv(ctx, s, 'techDark', { glow: 'red' });
          P.heart(ctx, W / 2, 480, 2.4, PAL.red);
          CC.cracks(ctx, s, W / 2, 340, 3.4, 0.7, { col: PAL.white, len: 290 });
          CC.callout(ctx, 'CHIPS  ->  SOAP OPERA', W / 2, 820, lt, 3.1, { bg: PAL.white, size: 54 });
        } else {
          drawEnv(ctx, s, 'newsprint');
          CC.obj(ctx, s, { x: 520, y: 790, in: 'pop', at: 7.55, rot: -0.14, s: 1.35 }, c => P.newspaper(c, 0, 0, { title: 'BREAKING!' }));
          CC.obj(ctx, s, { x: 1400, y: 790, in: 'pop', at: 7.85, rot: 0.14, s: 1.35 }, c => P.newspaper(c, 0, 0, { title: 'SCANDAL!' }));
          CC.word(ctx, 'HEADLINES EXPLODED!', W / 2, 290, 74, PAL.red, lt, 7.7);
        }
      }
    },

    /* 26. 224.93 - 236.05: Stepped down -> Wall St shrug -> Washington hits PANIC */
    {
      start: 224.93, end: 236.05,
      cam: (lt) => lt > 7.4 ? CC.cam.punch(1380, 560, 1.12, 7.45)(lt) : CC.cam.zoom(1.04)(lt, lt / 7),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'newsprint');
        CC.obj(ctx, s, { x: 450, y: 820, in: 'pop', at: 0.2, s: 1.4 }, c => P.newspaper(c, 0, 0, { title: 'CEO QUITS' }));
        PC.hero(ctx, s, 'analyst', { x: 920, y: 900, s: 1.32, expr: 'bored' }, [
          { at: 4.14, pose: 'shrug', say: 'CEOs SURVIVE\nTHIS...', side: 1, until: 7.2 }
        ]);
        CC.rect(ctx, 1230, 770, 320, 120, '#3C4249', 5, 14);
        const btnScale = lt >= 7.42 ? 0.85 : 1;
        CC.ellipse(ctx, 1390, 770 - 45 * btnScale, 110, 58 * btnScale, PAL.red, 5);
        CC.text(ctx, 'PANIC', 1390, 730, 36, PAL.white, { font: 'PMarker' });
        if (lt >= 7.42) CC.stamp(ctx, s, 'RED ALERT', 1390, 440, 7.55, { col: PAL.red, size: 78, rot: -0.08 });
      }
    },

    /* 27. 236.05 - 257.33: Alice Huang Intel Ties -> Compromised from inside? */
    {
      start: 236.05, end: 257.33,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'red' });
        if (lt < 9.6) {
          CC.rect(ctx, 550, 240, 820, 550, '#ECE0C6', 7, 16);
          CC.text(ctx, 'CLASSIFIED BRIEFING', 960, 315, 44, PAL.red, { font: 'PMarker' });
          CC.callout(ctx, 'ALICE HUANG\nSUSPECTED CHINESE INTEL TIES', 960, 515, lt, 0.5, { bg: PAL.white, size: 42, maxW: 740 });
          CC.stamp(ctx, s, 'SECURITY RISK', 960, 695, 5.2, { col: PAL.red, size: 68, rot: -0.06 });
        } else {
          CC.obj(ctx, s, { x: 960, y: 760, in: 'pop', at: 9.65, s: 1.35 }, c => G.chipHero(c, 0, 0, 1, 'USA AI', true, lt));
          const gx = 960 + Math.sin(lt * 2.5) * 140;
          G.magnify(ctx, gx, 520, 125, 0.6);
          CC.callout(ctx, 'COMPROMISED FROM THE INSIDE?', 960, 175, lt, 13.6, { bg: PAL.red, col: PAL.white, size: 50, maxW: 1120 });
        }
      }
    },

    /* 28. 257.33 - 265.27: "Security leak?" "Put him back." "BACK?!" */
    {
      start: 257.33, end: 265.27, whip: 'left',
      cam: (lt) => lt > 6.2 ? CC.cam.punch(540, 560, 1.12, 6.25)(lt) : null,
      draw: (ctx, s) => {
        drawEnv(ctx, s, 'capitol', { floor: 880 });
        PC.hero(ctx, s, 'senator2', { x: 540, y: 880, s: 1.35, expr: 'shocked' }, [
          { at: 0.15, pose: 'point', say: 'A SECURITY\nLEAK?!', side: 1, until: 3.45 },
          { at: 6.25, jump: 90, expr: 'scream', say: 'PUT HIM\nBACK?!', side: 1, until: 7.8 }
        ]);
        PC.hero(ctx, s, 'tycoon', { x: 1360, y: 880, s: 1.35, flip: true, expr: 'smug' }, [
          { at: 3.5, pose: 'hips', say: 'BACK IN\nCHARGE.', side: -1, until: 6.15 }
        ]);
      }
    },

    /* 29. 265.27 - 275.09: Board reinstated him -> Poured gasoline on nuclear fire */
    {
      start: 265.27, end: 275.09,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, lt >= 6.64 ? 'techDark' : 'boardroom', { floor: 880, glow: 'red' });
        if (lt < 6.64) {
          P.desk(ctx, 960, 880, { w: 620 });
          PC.hero(ctx, s, 'jensen', { x: 960, y: 695, s: 1.35, legs: false, expr: 'smug', pose: 'hips' }, []);
          CC.stamp(ctx, s, 'REINSTATED', 960, 230, 1.4, { col: NV, size: 84, rot: -0.05 });
        } else {
          G.flames(ctx, 960, 880, lt, 960, 440);
          G.gascan(ctx, 620, 490, 1.2, 0.65);
          CC.word(ctx, 'GASOLINE ON\nNUCLEAR FIRE!', 1140, 280, 68, PAL.yellow, lt, 6.85);
        }
      }
    },

    /* 30. 275.09 - 296.80: Capitol Hill 12-Hr Senate Hearing (Hero Foreground Witness + Looming Senators!) */
    {
      start: 275.09, end: 296.80,
      cam: CC.cam.zoom(1.03),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'capitol', { floor: 880 });
        CC.rect(ctx, 120, 110, 220, 68, PAL.red, 5, 10);
        CC.text(ctx, 'LIVE TV', 230, 144, 34, PAL.white, { font: 'PMarker' });
        G.clock(ctx, 1720, 195, '12 HRS', lt * 1.4);
        // Elevated dais with 3 stern Senators
        PC.hero(ctx, s, 'senator2', { x: 560, y: 560, s: 1.15, legs: false, expr: 'angry' }, [
          { at: 14.3, pose: 'point', say: 'BLIND SPOT?!', side: 1, until: 16.0 }
        ]);
        PC.hero(ctx, s, 'senator1', { x: 960, y: 560, s: 1.22, legs: false, expr: 'furious' }, [
          { at: 10.7, pose: 'fist', say: 'DIVERTED TO CHINA?', side: -1, until: 14.2 }
        ]);
        PC.hero(ctx, s, 'mom', { x: 1360, y: 560, s: 1.15, legs: false, flip: true, expr: 'angry' }, [
          { at: 16.1, pose: 'point', say: 'WHO KNEW?!', side: -1, until: 21.5 }
        ]);
        CC.rect(ctx, 320, 520, 1280, 120, '#5B3923', 6, 8);
        // Sweating Jensen in foreground witness chair
        P.desk(ctx, 960, 880, { w: 480 });
        PC.hero(ctx, s, 'jensen', { x: 960, y: 880, s: 1.22, legs: false, expr: 'worried', sweat: true, pose: 'hips' }, []);
        CC.callout(ctx, '12 HOURS UNDER OATH ON CAPITOL HILL', 960, 965, lt, 5.2, { bg: PAL.gold, size: 38, maxW: 1100 });
      }
    },

    /* 31. 296.80 - 308.10: Pushed back hard -> Form 10-Q delayed */
    {
      start: 296.80, end: 308.10,
      cam: (lt) => lt > 3.3 ? CC.cam.punch(960, 540, 1.1, 3.4)(lt) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        if (lt < 3.36) {
          PC.hero(ctx, s, 'jensen', { x: 960, y: 880, s: 1.5, legs: false, expr: 'furious' }, [
            { at: 0.1, pose: 'fist', say: 'PUSHED BACK!', side: 1, until: 3.3 }
          ]);
        } else {
          CC.obj(ctx, s, { x: 960, y: 840, in: 'drop', at: 3.4, dur: 0.4, s: 2.35 }, c => P.document(c, 0, 0, { title: 'FORM 10-Q' }));
          CC.stamp(ctx, s, 'DELAYED', 960, 530, 4.9, { col: PAL.red, size: 112, rot: -0.11 });
          CC.callout(ctx, 'EARLY DECEMBER 2026', 960, 175, lt, 4.0, { bg: PAL.navy, col: PAL.white, size: 46 });
        }
      }
    },

    /* 32. 308.10 - 322.19: Theater "FIRE!" -> Printer OK -> Accountants refuse to sign */
    {
      start: 308.10, end: 322.19, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 4.37) {
          drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'red' });
          CC.rect(ctx, 810, 150, 300, 110, PAL.red, 6, 12);
          CC.text(ctx, 'FIRE!!', 960, 205, 58, PAL.yellow, { font: 'PMarker' });
          PC.hero(ctx, s, 'analyst', { x: 640, y: 880, s: 1.3, expr: 'scream' }, [
            { at: 0.1, pose: 'cheer', slideTo: 220, dur: 2.5 }
          ]);
          PC.hero(ctx, s, 'trader2', { x: 1220, y: 880, s: 1.3, expr: 'scared' }, [
            { at: 0.1, pose: 'cheer', slideTo: 1680, dur: 2.5 }
          ]);
        } else if (lt < 8.37) {
          drawEnv(ctx, s, 'gridPaper', { floor: 880 });
          P.desk(ctx, 960, 880, { w: 560 });
          CC.obj(ctx, s, { x: 960, y: 695, in: 'pop', at: 4.4, s: 1.45 }, c => P.computer(c, 0, 0, { screen: '#D8F5D0', text: 'PRINTER OK' }));
          CC.obj(ctx, s, { x: 1320, y: 600, in: 'pop', at: 5.0 }, c => P.checkmark(c, 0, 0, 120));
          CC.callout(ctx, 'THE PRINTER WAS NOT JAMMED', 960, 175, lt, 4.6, { bg: PAL.white, size: 48 });
        } else {
          drawEnv(ctx, s, 'boardroom', { floor: 880 });
          CC.obj(ctx, s, { x: 960, y: 820, in: 'pop', at: 8.4, s: 1.6 }, c => P.document(c, 0, 0, { title: '10-Q' }));
          PC.hero(ctx, s, 'analyst', { x: 520, y: 880, s: 1.32, expr: 'angry' }, [
            { at: 8.45, pose: 'cross', say: 'REFUSE TO SIGN!', side: 1, until: 13.8 }
          ]);
          PC.hero(ctx, s, 'senator1', { x: 1400, y: 880, s: 1.32, flip: true, expr: 'angry' }, [
            { at: 8.45, pose: 'cross' }
          ]);
        }
      }
    },

    /* 33. 322.19 - 339.56: Macro SEC Filing with Animated Highlighter Sweeps */
    {
      start: 322.19, end: 339.56,
      cam: CC.cam.zoom(1.05),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { glow: 'red' });
        CC.rect(ctx, 350, 110, 1220, 860, '#F6F0E0', 8, 12);
        CC.text(ctx, 'NVIDIA SEC FILING — OFFICIAL ADMISSIONS', 960, 185, 40, INK, { font: 'PMarker' });
        CC.callout(ctx, '"MATERIAL WEAKNESSES" IN INTERNAL CONTROLS', 960, 340, lt, 0.4, { bg: PAL.yellow, size: 38, maxW: 1100 });
        if (lt >= 5.8) CC.callout(ctx, 'FAILED TO SET "APPROPRIATE TONE"', 960, 515, lt, 5.9, { bg: PAL.orange, col: PAL.white, size: 38, maxW: 1100 });
        if (lt >= 10.2) CC.callout(ctx, 'CONFLICTS OF INTEREST NOT DISCLOSED', 960, 690, lt, 10.3, { bg: PAL.red, col: PAL.white, size: 38, maxW: 1100 });
        if (lt >= 15.6) CC.stamp(ctx, s, 'KNOCKOUT', 960, 855, 15.75, { col: PAL.red, size: 80, rot: -0.05 });
      }
    },

    /* 34. 339.56 - 361.16: PwC "No longer relied upon" -> Safety Rails Detached */
    {
      start: 339.56, end: 361.16, whip: 'left',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 5.28) {
          drawEnv(ctx, s, 'newsprint');
          CC.obj(ctx, s, { x: 640, y: 800, in: 'pop', at: 0.2, s: 1.75 }, c => P.document(c, 0, 0, { title: 'PwC PAST' }));
          CC.stamp(ctx, s, 'NO LONGER RELIED ON', 1020, 490, 1.3, { col: PAL.red, size: 70, rot: -0.1 });
        } else {
          drawEnv(ctx, s, 'techDark', { glow: 'red' });
          CC.rect(ctx, 180, 700, 1560, 90, '#6E747A', 6, 8);
          CC.rect(ctx, 180, 790, 1560, 290, '#2C313A', 0);
          G.crate(ctx, 960, 700, '$3T TRUCK', 1.45, NV);
          const fallY = CC.easeIn(TM.clamp((lt - 12.0) / 1.5, 0, 1)) * 420;
          const rotR = TM.clamp((lt - 12.0) / 1.5, 0, 1) * 0.38;
          ctx.save(); ctx.translate(960, 742 + fallY); ctx.rotate(rotR);
          CC.rect(ctx, -640, -18, 1280, 36, PAL.yellow, 5, 6);
          CC.text(ctx, 'SAFETY RAILS (NOT ATTACHED)', 0, 0, 26, INK, { font: 'PMarker' });
          ctx.restore();
          CC.callout(ctx, 'TRANSLATION: NO SAFETY RAILS!', 960, 195, lt, 7.5, { bg: PAL.red, col: PAL.white, size: 50 });
        }
      }
    },

    /* 35. 361.16 - 381.45: Stock Plunged -> 3 Huge Questions */
    {
      start: 361.16, end: 381.45,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'wallstreet', { floor: 900, crash: true });
        const dropU = CC.easeOut(TM.clamp(lt / 2.2, 0, 1));
        P.lineChart(ctx, 210, 200, 740, 520, [[0, 0.92], [0.35, 0.85], [0.55, 0.25], [1, 0.08]], dropU, { col: PAL.red, lw: 14, axisCol: PAL.grey });
        CC.word(ctx, '-$100Bs', 670, 285, 76, PAL.red, lt, 0.8);
        if (lt >= 10.8) CC.callout(ctx, '1. SEC INVESTIGATION?', 1380, 320, lt, 11.0, { bg: PAL.white, size: 38, maxW: 660 });
        if (lt >= 13.5) CC.callout(ctx, '2. PENSION FUND DUMP?', 1380, 515, lt, 13.7, { bg: PAL.gold, size: 38, maxW: 660 });
        if (lt >= 16.4) CC.callout(ctx, '3. MESSY GOVERNANCE?', 1380, 710, lt, 16.6, { bg: PAL.skyLt, size: 38, maxW: 660 });
      }
    },

    /* 36. 381.45 - 402.02: 2001 Flashback: Enron $63B Unraveled */
    {
      start: 381.45, end: 402.02, whip: 'right',
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'newsprint', { paper: '2001 FLASHBACK — ENRON ($63B)' });
        P.skyscraper(ctx, 960, 880, { w: 280, h: 520, col: '#696256', sign: 'ENRON' });
        PC.hero(ctx, s, 'tycoon', { x: 460, y: 880, s: 1.3, expr: 'smug' }, [
          { at: 0.3, pose: 'hips', until: 11.9 }
        ]);
        CC.obj(ctx, s, { x: 1460, y: 840, in: 'pop', at: 5.5, s: 1.45 }, c => P.document(c, 0, 0, { title: 'ANDERSEN OK' }));
        CC.cracks(ctx, s, 960, 380, 12.2, 1.2, { col: PAL.red, len: 420 });
        if (lt >= 14.0) {
          P.puff(ctx, 960, 620, TM.clamp((lt - 14.0) / 1.5, 0, 1), 3.6);
          CC.stamp(ctx, s, 'BANKRUPT', 960, 515, 14.3, { col: PAL.red, size: 96, rot: -0.1 });
        }
      }
    },

    /* 37. 402.02 - 414.29: Not saying Nvidia is Enron -> Real Silicon -> Paradox */
    {
      start: 402.02, end: 414.29,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'gridPaper', { floor: 880 });
        CC.obj(ctx, s, { x: 520, y: 760, in: 'pop', at: 0.2, s: 1.55 }, c => P.document(c, 0, 0, { title: 'ENRON FAKE' }));
        CC.obj(ctx, s, { x: 520, y: 550, in: 'pop', at: 0.45 }, c => P.xmark(c, 0, 0, 120));
        CC.obj(ctx, s, { x: 1400, y: 760, in: 'pop', at: 5.1, s: 1.15 }, c => G.chipHero(c, 0, 0, 1, 'REAL SILICON', false, lt));
        CC.obj(ctx, s, { x: 1400, y: 470, in: 'pop', at: 5.4 }, c => P.checkmark(c, 0, 0, 110));
        CC.callout(ctx, 'THE PARADOX', W / 2, 185, lt, 8.5, { bg: PAL.navy, col: PAL.white, size: 60 });
      }
    },

    /* 38. 414.29 - 428.37: Big Tech Can't Boycott -> Run AI on a Toaster? */
    {
      start: 414.29, end: 428.37, whip: 'left',
      cam: (lt) => lt > 8.6 ? CC.cam.zoom(1.05)(lt, (lt - 8.6) / 5) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 8.63) {
          drawEnv(ctx, s, 'wallstreet', { floor: 880 });
          ['MSFT', 'GOOG', 'META', 'AMZN'].forEach((co, i) => {
            CC.obj(ctx, s, { x: 330 + i * 420, y: 880, in: 'pop', at: 0.2 + i * 0.45, s: 0.9 }, c => P.skyscraper(c, 0, 0, { w: 190, h: 360, sign: co }));
          });
          CC.callout(ctx, 'CANNOT BOYCOTT NVIDIA GPUS', W / 2, 165, lt, 0.3, { bg: NV, col: PAL.white, size: 48 });
        } else {
          drawEnv(ctx, s, 'gridPaper', { floor: 880 });
          P.desk(ctx, 960, 880, { w: 540 });
          G.toaster(ctx, 960, 695, lt - 8.63, 1.38);
          PC.hero(ctx, s, 'bigtech', { x: 460, y: 880, s: 1.3, expr: 'curious' }, [
            { at: 8.65, pose: 'hips', say: 'CANCEL\nNVIDIA?!', side: 1, until: 11.0 }
          ]);
          PC.hero(ctx, s, 'analyst', { x: 1460, y: 880, s: 1.32, flip: true, expr: 'smug' }, [
            { at: 11.1, pose: 'point', say: 'RUN AI ON\nA TOASTER?!', side: -1, until: 14.0 }
          ]);
        }
      }
    },

    /* 39. 428.37 - 449.11: Weirdest Standoff: Monopoly Trophy vs 4 Storm Hazards */
    {
      start: 428.37, end: 449.11,
      cam: CC.cam.zoom(1.04),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'red' });
        CC.callout(ctx, 'THE WEIRDEST STANDOFF IN HISTORY', W / 2, 130, lt, 0.2, { bg: PAL.white, size: 44 });
        CC.obj(ctx, s, { x: 370, y: 880, in: 'pop', at: 4.9, s: 1.4 }, c => P.trophy(c, 0, 0));
        CC.callout(ctx, 'PROFIT MONOPOLY', 370, 380, lt, 5.2, { bg: NV, col: PAL.white, size: 36, maxW: 480 });
        PC.hero(ctx, s, 'tycoon', { x: 960, y: 880, s: 1.32, expr: 'worried', sweat: true }, [
          { at: 0.2, pose: 'shrug' }
        ]);
        const haz = ['DELAYED 10-Q', 'PwC BACKOUT', 'ANGRY CONGRESS', '12-HR OATH'];
        haz.forEach((h, i) => {
          const at = 9.4 + i * 2.1;
          if (lt >= at) CC.callout(ctx, h, 1480, 290 + i * 135, lt, at, { bg: PAL.red, col: PAL.white, size: 34, maxW: 520 });
        });
      }
    },

    /* 40. 449.11 - 471.06: Clean House (Buying Dip) vs Biggest Corporate Scandal */
    {
      start: 449.11, end: 471.06,
      cam: CC.cam.static(),
      draw: (ctx, s) => {
        const lt = s.lt;
        drawEnv(ctx, s, 'techDark', { floor: 880 });
        G.door(ctx, 560, 880, '1', NV, TM.clamp((lt - 0.7) / 1.2, 0, 1));
        G.door(ctx, 1360, 880, '2', PAL.red, TM.clamp((lt - 12.0) / 1.2, 0, 1));
        CC.callout(ctx, 'MASSIVE BUYING DIP', 560, 260, lt, 1.0, { bg: NV, col: PAL.white, size: 40, maxW: 520 });
        if (lt >= 12.1) {
          CC.callout(ctx, 'BIGGEST SCANDAL\nOF THE 2020s', 1360, 260, lt, 12.2, { bg: PAL.red, col: PAL.white, size: 40, maxW: 520 });
          CC.obj(ctx, s, { x: 1360, y: 760, in: 'pop', at: 13.0, s: 1.2 }, c => P.handcuffs(c, 0, 0));
        }
      }
    },

    /* 41. 471.06 - 487.00: Unsure Which Door -> Fine Print Ledger Magnifier Finale */
    {
      start: 471.06, end: DUR,
      fadeOut: 0.8,
      cam: (lt) => lt >= 7.48 ? CC.cam.push(960, 540, 1.12, 7.6, 5.5)(lt, (lt - 7.6) / 8, 8) : null,
      draw: (ctx, s) => {
        const lt = s.lt;
        if (lt < 7.48) {
          drawEnv(ctx, s, 'techDark', { floor: 880, glow: 'green' });
          PC.hero(ctx, s, 'tycoon', { x: W / 2, y: 880, s: 1.42, expr: 'worried' }, [
            { at: 0.2, pose: 'think', say: 'WHICH DOOR\nOPENS NEXT?', side: 1, until: 7.2 }
          ]);
        } else {
          drawEnv(ctx, s, 'newsprint', { paper: 'EVERYBODY READS THE FINE PRINT' });
          CC.obj(ctx, s, { x: 960, y: 920, in: 'pop', at: 7.55, s: 2.35 }, c => P.document(c, 0, 0, { title: '$3T FINE PRINT' }));
          const mx = 740 + Math.sin((lt - 7.5) * 1.4) * 260;
          G.magnify(ctx, mx, 600, 125, 0.55);
          CC.callout(ctx, 'READ THE FINE PRINT', 960, 250, lt, 7.9, { bg: PAL.navy, col: PAL.white, size: 48, maxW: 820 });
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
