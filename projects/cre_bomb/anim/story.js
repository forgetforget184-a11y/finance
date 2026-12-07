// Crayon Capital style animated explainer: The $1.5 Trillion Commercial Real Estate Bomb
// Style reference: PJ4QiFvgr6E (clean crisp ink, hard cuts 2.5-5s, black title cards, top-down desk shots,
// 3D scale-comparison blocks, chalkboard briefings, spotlight cones, bow-tie mascot, no burned-in captions).

(function () {
  const TM = window.TM, CC = TM.CC, PAL = CC.PAL, P = CC.P, W = TM.W, H = TM.H;
  CC.BOIL = false;
  CC.STEP_FPS = 30;
  TM.CAPTIONS = false;

  const DUR = 429.04;

// Muted earthy documentary palette
const COL = {
  cream: '#EAE2CF',
  paper: '#F4EFE2',
  ink: '#1D2532',
  red: '#B83B28',
  green: '#1E4631',
  gold: '#C99738',
  slate: '#3A4659',
  woodDark: '#4A3228',
  woodLight: '#7A5645',
  black: '#0E1116',
  white: '#F7F4EB',
  blue: '#2C5282'
};

function mascot(x, y, s, expr, pose) {
  return {
    type: 'char', x, y, s: s || 1.0,
    expr: expr || 'neutral', pose: pose || 'idle',
    outfit: 'suit', glasses: true, bowtie: true, hair: 'neat',
    coat: '#4A382B', tie: '#B83B28'
  };
}

function deskBg(ctx, w, h) {
  ctx.fillStyle = COL.woodDark;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#36231B';
  ctx.lineWidth = 4;
  for (let y = 90; y < h; y += 140) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

function chalkboard(ctx, x, y, w, h, lines) {
  ctx.save();
  ctx.fillStyle = '#6D4C3D';
  ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
  ctx.fillStyle = COL.green;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#143021';
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = COL.white;
  ctx.font = 'bold 42px "Patrick Hand", sans-serif';
  ctx.textAlign = 'left';
  lines.forEach((ln, i) => {
    ctx.fillText(ln, x + 48, y + 82 + i * 68);
  });
  ctx.restore();
}

function block3D(ctx, x, y, w, h, depth, frontCol, topCol, sideCol, label, sub) {
  ctx.save();
  // Front face
  ctx.fillStyle = frontCol;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COL.ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  // Top face
  ctx.fillStyle = topCol;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + depth, y - depth * 0.6);
  ctx.lineTo(x + w + depth, y - depth * 0.6);
  ctx.lineTo(x + w, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Side face
  ctx.fillStyle = sideCol;
  ctx.beginPath();
  ctx.moveTo(x + w, y);
  ctx.lineTo(x + w + depth, y - depth * 0.6);
  ctx.lineTo(x + w + depth, y + h - depth * 0.6);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = COL.white;
    ctx.font = 'bold 44px "Patrick Hand", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + h / 2 + 10);
  }
  if (sub) {
    ctx.fillStyle = COL.ink;
    ctx.font = 'bold 34px "Patrick Hand", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(sub, x + w / 2, y + h + 48);
  }
  ctx.restore();
}

const SCENES = [
  // 0.00 - 4.00: Title card
  {
    s: 0.0, e: 4.0,
    draw: (ctx, t) => {
      CC.BOIL = false; CC.STEP_FPS = 30;
      CC.chapter(ctx, 'THE $1.5 TRILLION', 'COMMERCIAL REAL ESTATE BOMB');
    }
  },
  // 4.00 - 11.00: Empty downtown Class-A office towers
  {
    s: 4.0, e: 11.0,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.skyscraper(ctx, 420, 620, 220, 560, { windows: true, empty: true });
      P.skyscraper(ctx, 760, 580, 260, 640, { windows: true, empty: true });
      P.skyscraper(ctx, 1140, 630, 220, 540, { windows: true, empty: true });
      CC.stamp(ctx, 960, 220, 'CLASS-A OFFICE: HOLLOW', COL.red, -4);
      CC.word(ctx, 960, 920, 'MANHATTAN  •  CHICAGO  •  SAN FRANCISCO', 38, COL.ink);
    },
    track: (t) => [mascot(1520, 820, 0.95, 'worried', 'pointLeft')]
  },
  // 11.00 - 17.05: Crime scene tape + empty desks
  {
    s: 11.0, e: 17.05,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      P.desk(ctx, 640, 760, 320, 140);
      P.desk(ctx, 1160, 760, 320, 140);
      ctx.save();
      ctx.translate(960, 420);
      ctx.rotate(-0.08);
      ctx.fillStyle = COL.gold;
      ctx.fillRect(-700, -34, 1400, 68);
      ctx.strokeStyle = COL.ink;
      ctx.lineWidth = 4;
      ctx.strokeRect(-700, -34, 1400, 68);
      ctx.fillStyle = COL.ink;
      ctx.font = 'bold 38px "Patrick Hand", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ECONOMIC CRIME SCENE  •  DO NOT CROSS  •  VACANT', 0, 14);
      ctx.restore();
    },
    track: (t) => [mascot(320, 820, 0.95, 'shocked', 'explain')]
  },
  // 17.05 - 20.50: Title card - Wall Street secret
  {
    s: 17.05, e: 20.50,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'THE WALL STREET SECRET', "IT'S NOT REMOTE WORK");
    }
  },
  // 20.50 - 27.30: Top-down desk shot: newspaper + coffee cup
  {
    s: 20.50, e: 27.30,
    draw: (ctx, t) => {
      deskBg(ctx, W, H);
      P.newspaper(ctx, 840, 540, 560, 680, 'EMPTY DESKS', 'HEADLINES');
      // Coffee mug top-down
      ctx.save();
      ctx.fillStyle = COL.white;
      ctx.beginPath(); ctx.arc(1460, 380, 95, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#3B2314';
      ctx.beginPath(); ctx.arc(1460, 380, 72, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      CC.stamp(ctx, 840, 760, 'NOT THE REAL TRIGGER', COL.red, -6);
    }
  },
  // 27.30 - 34.50: Mortgage maturity wall
  {
    s: 27.30, e: 34.50,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.document(ctx, 560, 520, 340, 440, 'MORTGAGE');
      CC.stamp(ctx, 560, 540, 'MATURES NOW', COL.red, -8);
      CC.word(ctx, 1240, 360, '$1.5 TRILLION', 92, COL.red);
      CC.word(ctx, 1240, 470, 'WALL OF DEBT', 52, COL.ink);
      CC.word(ctx, 1240, 560, 'DUE IN 24 MONTHS', 42, COL.slate);
    },
    track: (t) => [mascot(1460, 840, 0.9, 'worried', 'pointUp')]
  },
  // 34.50 - 42.19: Hurtling toward regional banks
  {
    s: 34.50, e: 42.19,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      P.bank(ctx, 1380, 660, 360, 280, 'REGIONAL BANK');
      CC.word(ctx, 560, 340, '$1.5T DEBT', 68, COL.red);
      CC.callout(ctx, 560, 500, 'PAYROLL & CHECKING ACCOUNTS', COL.ink);
      // Arrow
      ctx.save();
      ctx.strokeStyle = COL.red; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(760, 420); ctx.lineTo(1140, 560); ctx.stroke();
      ctx.restore();
    },
    track: (t) => [mascot(320, 820, 0.95, 'shocked', 'pointRight')]
  },
  // 42.19 - 45.50: Title card - Home vs Commercial
  {
    s: 42.19, e: 45.50,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'HOME MORTGAGE vs.', 'COMMERCIAL BALLOON LOAN');
    }
  },
  // 45.50 - 56.56: 30-year fixed residential house
  {
    s: 45.50, e: 56.56,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.house(ctx, 640, 620, 360, 280);
      CC.word(ctx, 1280, 320, '30-YEAR FIXED', 64, COL.green);
      CC.word(ctx, 1280, 420, 'PAY PRINCIPAL MONTHLY', 42, COL.ink);
      CC.stamp(ctx, 1280, 580, 'YEAR 30: OWNED FREE', COL.green, -3);
    },
    track: (t) => [mascot(300, 820, 0.9, 'happy', 'explain')]
  },
  // 56.56 - 69.00: Commercial 5-7 year interest-only balloon
  {
    s: 56.56, e: 69.00,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      P.skyscraper(ctx, 560, 640, 240, 500, { windows: true });
      CC.word(ctx, 1260, 300, '5–7 YEAR BALLOON', 64, COL.red);
      CC.word(ctx, 1260, 400, 'INTEREST-ONLY', 48, COL.ink);
      CC.word(ctx, 1260, 490, '$0 PRINCIPAL PAID OFF', 42, COL.slate);
      CC.stamp(ctx, 1260, 640, 'REFINANCE OR BUST', COL.red, -5);
    },
    track: (t) => [mascot(1580, 830, 0.9, 'skeptical', 'explain')]
  },
  // 69.00 - 81.05: The 3 fragile assumptions
  {
    s: 69.00, e: 81.05,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      chalkboard(ctx, 360, 160, 1200, 560, [
        'THE FRAGILE ASSUMPTION:',
        '1. Building worth MORE at maturity',
        '2. Interest rates stay LOW',
        '3. Bank gladly ROLLS the loan'
      ]);
    },
    track: (t) => [mascot(260, 840, 0.95, 'neutral', 'pointRight')]
  },
  // 81.05 - 84.50: Title card - 2019 -> Today
  {
    s: 81.05, e: 84.50,
    draw: (ctx, t) => {
      CC.chapter(ctx, '2019  →  TODAY', 'THE $100M TOWER MATH');
    }
  },
  // 84.50 - 102.67: 2019 deal math
  {
    s: 84.50, e: 102.67,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      chalkboard(ctx, 320, 150, 1280, 580, [
        '2019: $100M OFFICE TOWER',
        '• Borrowed: $75M @ 3% interest',
        '• Annual Interest: $2.3M / yr',
        '• Occupancy: 92%  →  CLEAN CASH FLOW'
      ]);
    },
    track: (t) => [mascot(1640, 840, 0.9, 'happy', 'pointLeft')]
  },
  // 102.67 - 122.62: Today 3D scale comparison ($75M loan vs $45M value)
  {
    s: 102.67, e: 122.62,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      CC.word(ctx, 960, 150, 'TODAY: LOAN MATURITY', 62, COL.red);
      block3D(ctx, 480, 320, 260, 440, 60, COL.red, '#D45A46', '#8E2B1C', '$75M', 'LOAN BALANCE');
      block3D(ctx, 1020, 500, 260, 260, 60, COL.slate, '#55657D', '#27303D', '$45M', 'NEW VALUE (60% OCC)');
      CC.stamp(ctx, 960, 250, '-$30M UNDERWATER  •  7%+ RATES', COL.red, -2);
    },
    track: (t) => [mascot(1560, 840, 0.9, 'shocked', 'pointLeft')]
  },
  // 122.62 - 136.65: Handing back the keys — bank refuses
  {
    s: 122.62, e: 136.65,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.bank(ctx, 1260, 660, 380, 300, 'LENDER');
      CC.word(ctx, 540, 340, '2x INTEREST COST', 56, COL.red);
      CC.word(ctx, 540, 430, 'ON HALF THE RENT', 46, COL.ink);
      CC.stamp(ctx, 540, 600, 'BANK REFUSES KEYS', COL.red, -6);
    },
    track: (t) => [mascot(320, 830, 0.95, 'worried', 'explain')]
  },
  // 136.65 - 140.00: Title card - Extend & Pretend
  {
    s: 136.65, e: 140.00,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'EXTEND AND PRETEND', 'THE HIGH-STAKES SHELL GAME');
    }
  },
  // 140.00 - 157.08: Foreclose = $30M write-down
  {
    s: 140.00, e: 157.08,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      P.document(ctx, 640, 520, 360, 460, 'BALANCE SHEET');
      CC.stamp(ctx, 640, 540, '-$30M LOSS', COL.red, -10);
      CC.word(ctx, 1280, 380, 'FORECLOSURE =', 50, COL.ink);
      CC.word(ctx, 1280, 470, 'CAPITAL EROSION', 54, COL.red);
    },
    track: (t) => [mascot(1560, 840, 0.9, 'worried', 'explain')]
  },
  // 157.08 - 176.72: 18-month extension, kicking the can
  {
    s: 157.08, e: 176.72,
    draw: (ctx, t) => {
      deskBg(ctx, W, H);
      P.document(ctx, 960, 520, 480, 600, 'LOAN EXTENSION');
      CC.stamp(ctx, 960, 460, '+18 MONTHS', COL.gold, -5);
      CC.stamp(ctx, 960, 620, 'PRAYING FOR FED CUTS', COL.red, 4);
    }
  },
  // 176.72 - 180.00: Title card - Not 2008
  {
    s: 176.72, e: 180.00,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'NOT 2008.', 'WHO ACTUALLY HOLDS THE BOMB?');
    }
  },
  // 180.00 - 204.05: Mega-banks fortified
  {
    s: 180.00, e: 204.05,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.bank(ctx, 640, 650, 420, 320, 'MEGA-BANKS');
      CC.stamp(ctx, 640, 400, 'FORTIFIED', COL.green, -4);
      CC.word(ctx, 1320, 340, 'TINY CRE SLIVER', 54, COL.green);
      CC.word(ctx, 1320, 430, 'CARDS • TRADING • WEALTH', 38, COL.ink);
    },
    track: (t) => [mascot(1580, 840, 0.9, 'neutral', 'pointLeft')]
  },
  // 204.05 - 223.28: Regional banks hold 70% CRE (3D scale blocks)
  {
    s: 204.05, e: 223.28,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      CC.word(ctx, 960, 150, 'FEDERAL RESERVE DATA', 54, COL.ink);
      block3D(ctx, 480, 540, 260, 220, 60, COL.slate, '#55657D', '#27303D', '<15%', 'MEGA-BANKS');
      block3D(ctx, 1020, 280, 260, 480, 60, COL.red, '#D45A46', '#8E2B1C', '~70%', 'REGIONAL BANKS');
      CC.stamp(ctx, 960, 240, '3–4x RISK-BASED CAPITAL', COL.red, -2);
    },
    track: (t) => [mascot(1560, 840, 0.9, 'shocked', 'pointLeft')]
  },
  // 223.28 - 226.50: Title card - Urban Doom Loop
  {
    s: 223.28, e: 226.50,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'THE URBAN DOOM LOOP', 'HOW ONE AUCTION CRASHES A CITY');
    }
  },
  // 226.50 - 242.88: $200M -> $70M fire-sale benchmark
  {
    s: 226.50, e: 242.88,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.gavel(ctx, 560, 460, 1.3);
      CC.word(ctx, 1220, 320, '$200M  →  $70M', 68, COL.red);
      CC.word(ctx, 1220, 420, 'FIRE-SALE BENCHMARK', 44, COL.ink);
      CC.word(ctx, 1220, 500, '2-MILE RADIUS RE-PRICED', 40, COL.slate);
    },
    track: (t) => [mascot(300, 830, 0.95, 'worried', 'explain')]
  },
  // 242.88 - 257.07: Regulators demand capital
  {
    s: 242.88, e: 257.07,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      P.bank(ctx, 640, 660, 380, 280, 'REGIONAL');
      CC.cracks(ctx, 640, 600, 1.2);
      CC.stamp(ctx, 1280, 400, 'MARK DOWN PORTFOLIOS', COL.red, -4);
      CC.word(ctx, 1280, 540, 'NO FRESH EQUITY AVAILABLE', 40, COL.ink);
    },
    track: (t) => [mascot(1560, 840, 0.9, 'shocked', 'explain')]
  },
  // 257.07 - 286.71: 30-second digital bank run (SVB / Signature / First Republic)
  {
    s: 257.07, e: 286.71,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.black);
      CC.spot(ctx, 960, 540, 520, 'rgba(244,239,226,0.16)');
      CC.word(ctx, 960, 240, '30-SECOND DIGITAL BANK RUN', 60, COL.white);
      CC.word(ctx, 960, 360, 'SVB  •  SIGNATURE  •  FIRST REPUBLIC', 42, COL.gold);
      CC.word(ctx, 960, 500, 'ANCHORED IN CONCRETE & STEEL', 44, COL.red);
    },
    track: (t) => [mascot(1540, 840, 0.9, 'worried', 'pointLeft')]
  },
  // 286.71 - 290.00: Title card - Main Street
  {
    s: 286.71, e: 290.00,
    draw: (ctx, t) => {
      CC.chapter(ctx, 'WHY YOU SHOULD CARE', 'MAIN STREET IN THE ER');
    }
  },
  // 290.00 - 301.51: Regional banks catch pneumonia -> Main Street ER
  {
    s: 290.00, e: 301.51,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      CC.word(ctx, 960, 360, 'REGIONAL BANKS CATCH PNEUMONIA', 52, COL.ink);
      CC.stamp(ctx, 960, 520, 'MAIN STREET → EMERGENCY ROOM', COL.red, -3);
    },
    track: (t) => [mascot(320, 840, 0.95, 'worried', 'explain')]
  },
  // 301.51 - 341.08: Small business credit freeze (80% ag, 60% SMB)
  {
    s: 301.51, e: 341.08,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      chalkboard(ctx, 320, 150, 1280, 580, [
        '1. SMALL BUSINESS CREDIT FREEZE',
        '• 80% of Agricultural Loans',
        '• 60% of Small Business Financing',
        '• Plumbers, Restaurants, Payrolls → FROZEN'
      ]);
    },
    track: (t) => [mascot(1620, 840, 0.9, 'worried', 'pointLeft')]
  },
  // 341.08 - 381.02: Municipal tax shockwave (20-40% city budgets)
  {
    s: 341.08, e: 381.02,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.cream);
      P.house(ctx, 560, 640, 320, 260);
      CC.word(ctx, 1240, 280, '2. MUNICIPAL TAX SHOCKWAVE', 50, COL.red);
      CC.word(ctx, 1240, 380, '20–40% OF CITY BUDGETS', 44, COL.ink);
      CC.word(ctx, 1240, 470, 'SCHOOLS • POLICE • ROADS', 40, COL.slate);
      CC.stamp(ctx, 1240, 610, 'HOMEOWNER TAXES UP', COL.red, -4);
    },
    track: (t) => [mascot(280, 840, 0.9, 'shocked', 'explain')]
  },
  // 381.02 - 384.50: Title card - Fed cornered
  {
    s: 381.02, e: 384.50,
    draw: (ctx, t) => {
      CC.chapter(ctx, "THE FED'S IMPOSSIBLE TRAP", 'INFLATION vs. BANK COLLAPSE');
    }
  },
  // 384.50 - 400.86: Cut rates -> Inflation vs Keep rates -> Detonate $1.5T bomb
  {
    s: 384.50, e: 400.86,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.paper);
      CC.word(ctx, 560, 340, 'CUT RATES', 56, COL.gold);
      CC.word(ctx, 560, 430, '→ SECOND INFLATION WAVE', 38, COL.ink);
      CC.word(ctx, 1360, 340, 'KEEP RATES HIGH', 56, COL.red);
      CC.word(ctx, 1360, 430, '→ DETONATE $1.5T BOMB', 38, COL.ink);
      CC.stamp(ctx, 960, 620, 'BACKED INTO A CORNER', COL.red, -2);
    },
    track: (t) => [mascot(960, 860, 0.9, 'worried', 'explain')]
  },
  // 400.86 - 429.04: Outro — bailout or face the music?
  {
    s: 400.86, e: 429.04,
    draw: (ctx, t) => {
      CC.bg(ctx, COL.black);
      CC.spot(ctx, 960, 500, 560, 'rgba(244,239,226,0.14)');
      CC.word(ctx, 960, 300, 'BAILOUT OR COLLAPSE?', 72, COL.white);
      CC.word(ctx, 960, 420, 'DROP YOUR PERSPECTIVE BELOW', 44, COL.gold);
      CC.word(ctx, 960, 540, 'SUBSCRIBE  •  RING THE BELL', 40, COL.cream);
    },
    track: (t) => [mascot(1540, 840, 0.9, 'neutral', 'pointUp')]
  }
];

TM.config({
  fps: 30,
  duration: DUR,
  shots: SCENES,
  phrases: []
});
})();
