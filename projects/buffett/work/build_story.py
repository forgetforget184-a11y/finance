#!/usr/bin/env python3
"""Generate H5GYXhpE5yI (Crayon Capital)-style PLAN.md and anim/story.js from work/cues.json."""
import json
import os
import wave

PROJ = r"c:\Users\forge\OneDrive\Desktop\finance\projects\buffett"
CUES = json.load(open(os.path.join(PROJ, "work", "cues.json"), encoding="utf-8"))
with wave.open(os.path.join(PROJ, "audio", "voice.wav"), "rb") as w:
    DUR = round(w.getnframes() / float(w.getframerate()), 2)

CHAPTERS = {
    10: ("PART ONE", "The Kid Who Invented a Boss"),
    29: ("PART TWO", "The Twelve-Cent Grudge"),
    51: ("PART THREE", "The Magic Piggy Bank"),
    94: ("PART FOUR", "Filling the Vault"),
    114: ("PART FIVE", "The Quiet Operator"),
    133: ("PART SIX", "The First Moves"),
    154: ("PART SEVEN", "The Billion-Dollar Clock"),
    173: ("PART EIGHT", "What Happens Next"),
}

STARK_BLACK = {4, 15, 21, 26, 27, 46, 80, 96, 113, 132, 153, 165, 191, 192}


def pick_scene_theme(i, text):
    t = text.lower()
    if i < 10:
        return "hook"
    if i < 29:
        return "pinball"
    if i < 39:
        return "geico"
    if i < 51:
        return "mill"
    if i < 62:
        return "saladoil"
    if i < 71:
        return "sees_coke"
    if i < 82:
        return "mrsb_bathtub"
    if i < 94:
        return "hedge_bet"
    if i < 114:
        return "vault"
    if i < 133:
        return "abel_intro"
    if i < 154:
        return "first_moves"
    if i < 173:
        return "clock"
    return "ending"


def make_shot_body(i, start, end, text):
    dur = max(0.35, round(end - start, 2))
    t = text.lower()
    is_quote = text.strip().startswith('"')
    theme = pick_scene_theme(i, text)

    if i in CHAPTERS:
        kicker, title = CHAPTERS[i]
        return f"""    CC.chapter(ctx, s, {json.dumps(title)}, {{ kicker: {json.dumps(kicker)}, at: 0.15, dur: {min(0.8, max(0.3, dur*0.4)):.2f} }});""", ", { fadeIn: 0.2, fadeOut: 0.2 }"

    # Stark black emphasis screens (signature H5GYXhpE5yI dramatic beat)
    if i in STARK_BLACK and not is_quote:
        words = text.strip().upper()
        if len(words) > 48:
            words = " ".join(words.split()[:5]) + "..."
        return f"""    CC.spot(ctx, 960, FL, {{ w: 380 }});
    CC.write(ctx, {json.dumps(words)}, 960, 520, 86, PAL.white, s.lt, 0.08, {min(0.65, dur*0.55):.2f}, {{ font: 'PMarker', maxW: 1550 }});""", ", { sfx: [[0.08, 'thud']] }"

    # Bespoke opening hook shots (0..9)
    if i == 0:
        return """    CC.bg(ctx, PAL.paper, { floor: FL, floorCol: PAL.tanDk });
    drawGrid(ctx);
    P.bank(ctx, 1280, FL, { s: 1.15, label: 'BERKSHIRE', col: PAL.cream });
    CC.actor(ctx, s, buffett, { x: 520, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0, slideIn: 'left', dur: 0.5 }, { at: 0.7, pose: 'point', expr: 'smug' }
    ]);
    CC.callout(ctx, 'BERKSHIRE HATHAWAY', 620, 175, s.lt, 0.25, { size: 74, maxW: 1100 });""", ""
    if i == 1:
        return """    CC.bg(ctx, PAL.beige, { floor: FL });
    drawSplit(ctx, PAL.tan, PAL.sage);
    CC.coinJar(ctx, s, { x: 1400, y: FL, w: 300, h: 420, t0: 0.2, n: 8, gap: 0.35, fill0: 0.1, fill1: 0.95, label: '$377B' });
    CC.actor(ctx, s, buffett, { x: 460, y: FL, s: 1.4, pose: 'hips', expr: 'smug' }, [
      { at: 0.4, pose: 'pointUp', expr: 'grin' }, { at: 2.0, pose: 'clap', expr: 'happy' }
    ]);
    CC.callout(ctx, '$1.2 TRILLION EMPIRE', 480, 180, s.lt, 0.2, { size: 64, maxW: 820 });""", ""
    if i == 2:
        return """    CC.bg(ctx, PAL.paper, { floor: FL, floorCol: PAL.slate });
    drawGrid(ctx);
    P.barChart(ctx, s, 540, 260, 860, 480, [140, 110, 85, 377], 0.2, {
      labels: ['APPLE', 'MSFT', 'TREASURY', 'BERKSHIRE'], cols: [PAL.grey, PAL.blue, PAL.slateDk, PAL.moneyDk], max: 400
    });
    CC.actor(ctx, s, ws, { x: 260, y: FL, s: 1.35, pose: 'shrug', expr: 'shock', fx: 'shock' }, [
      { at: 0.8, jump: 45, dur: 0.45 }, { at: 1.5, pose: 'point', expr: 'scared' }
    ]);""", ""
    if i == 3:
        return """    CC.spot(ctx, 960, FL, { w: 360 });
    CC.obj(ctx, s, { x: 960, y: FL - 40, at: 0.1, in: 'pop' }, c => P.chair(c, 0, 0, { s: 1.4 }));
    CC.actor(ctx, s, buffett, { x: 960, y: FL, s: 1.4, pose: 'wave', expr: 'happy' }, [
      { at: 0.5, fade: true, walkAway: true, scale: 0.4, dy: -160 }
    ]);
    CC.callout(ctx, 'DEC 1, 2026 • AGE 96', 960, 175, s.lt, 0.3, { size: 68, maxW: 1200 });""", ", { cam: CC.cam.zoom(1.1) }"
    if i == 5:
        return """    CC.bg(ctx, PAL.paper, { floor: FL });
    drawGrid(ctx);
    CC.obj(ctx, s, { x: 1120, y: 260, at: 0.1, in: 'draw' }, c =>
      P.lineChart(c, -260, 0, 520, 320, [[0,0.5],[0.3,0.52],[0.6,0.5],[1,0.53]], CC.prog(CC.q(s.lt), 0.1, 1.0), { col: PAL.green, lw: 10 }));
    CC.actor(ctx, s, ws, { x: 480, y: FL, s: 1.45, pose: 'think', expr: 'curious', fx: 'question' }, [
      { at: 0.7, pose: 'shrug', expr: 'neutral' }
    ]);
    CC.callout(ctx, 'MARKET BARELY FLINCHED', 1120, 175, s.lt, 0.4, { size: 62, maxW: 900 });""", ""
    if i == 8:
        return """    CC.spot(ctx, 960, FL, { w: 420 });
    CC.actor(ctx, s, abel, { x: 820, y: FL, s: 1.45, pose: 'hold', expr: 'confident' }, [
      { at: 0, slideIn: 'right', dur: 0.45, hold: c => P.document(c, 0, 0, { s: 0.75 }) }, { at: 0.85, pose: 'pointUp', hold: null, cue: 'ding' }
    ]);
    CC.callout(ctx, 'WHO HOLDS THE KEYS?', 960, 175, s.lt, 0.3, { size: 70, maxW: 1300 });""", ", { cam: CC.cam.punch(820, 470, 1.28, 0.45) }"

    # Determine characters by theme
    lead, other = "buffett", "ws"
    if theme == "pinball":
        lead, other = "youngWarren", "barber"
    elif theme == "geico":
        lead, other = "youngWarren", "stanton"
    elif theme == "mill":
        lead, other = ("buffett" if i > 42 else "youngWarren"), "stanton"
    elif theme == "saladoil":
        lead = "buffett"
        other = "deAngelis" if i < 57 else "ws"
    elif theme == "sees_coke":
        lead = "buffett"
        other = "munger" if i < 67 else "ws"
    elif theme == "mrsb_bathtub":
        lead = "buffett"
        other = "mrsB" if i < 77 else "ws"
    elif theme == "hedge_bet":
        lead, other = "buffett", "ws"
    elif theme == "vault":
        lead, other = "buffett", "ws"
    elif theme == "abel_intro":
        lead = "abel"
        other = "howard" if ("howard" in t or "chairman" in t) else ("munger" if "munger" in t else "buffett")
    elif theme == "first_moves":
        lead, other = "abel", "ws"
    elif theme == "clock":
        lead = "abel" if i > 162 else "buffett"
        other = "ws"
    elif theme == "ending":
        lead = "abel" if ("abel" in t or "greg" in t or "phone" in t) else "buffett"
        other = "ws" if lead == "abel" else "munger"

    # Pose & expression
    pose1, pose2, expr1, expr2, fx = "present", "point", "confident", "smug", ""
    if any(w in t for w in ["crash", "panic", "bloodbath", "scared", "brutal", "fraud", "bleeds", "dumbest", "trap", "crushed", "flood"]):
        pose1, pose2, expr1, expr2, fx = "shrug", "slump", "worried", "shock", ", fx: 'sweat'"
    elif any(w in t for w in ["furious", "snaps", "angry", "fired", "sharks", "attack", "roast", "dump"]):
        pose1, pose2, expr1, expr2, fx = "hips", "fist", "angry", "furious", ", fx: 'anger'"
    elif any(w in t for w in ["why", "?", "wonder", "question", "weird", "strange", "wait"]):
        pose1, pose2, expr1, expr2, fx = "think", "shrug", "curious", "curious", ", fx: 'question'"
    elif any(w in t for w in ["deal", "bought", "buy", "handshake", "win", "profit", "billion", "million", "dividend", "nickel"]):
        pose1, pose2, expr1, expr2, fx = "present", "thumb", "happy", "joy", ""

    # Scene layout rotation matching H5GYXhpE5yI:
    # 0 = grid paper + chart/newspaper, 1 = split screen, 2 = office desk w/ nameplate, 3 = pastel wave / flat backdrop
    mode = i % 4
    bg_parts = []
    if theme == "first_moves" and ("alphabet" in t or "ai" in t or "data center" in t or "tech" in t):
        bg_parts.append("    drawServers(ctx);")
    elif mode == 0:
        bg_parts.append("    CC.bg(ctx, PAL.paper, { floor: FL, floorCol: PAL.tanDk });")
        bg_parts.append("    drawGrid(ctx);")
    elif mode == 1:
        c1 = ["PAL.tan", "PAL.beige", "PAL.cream", "PAL.skyLt"][i % 4]
        c2 = ["PAL.sage", "PAL.paper", "PAL.rose", "PAL.sky"][i % 4]
        bg_parts.append(f"    drawSplit(ctx, {c1}, {c2});")
    elif mode == 2:
        bg_parts.append("    CC.bg(ctx, PAL.beige, { floor: FL, floorCol: PAL.tanDk });")
        plate = "GREG ABEL" if lead == "abel" else ("WARREN BUFFETT" if lead == "buffett" else "OMAHA, NE")
        bg_parts.append(f"    drawOffice(ctx, {json.dumps(plate)});")
    else:
        bg_col = ["PAL.skyLt", "PAL.sage", "PAL.tan", "PAL.rose"][i % 4]
        bg_parts.append(f"    CC.bg(ctx, {bg_col}, {{ floor: FL }});")
        bg_parts.append("    drawWave(ctx);")

    # Props matched to H5GYXhpE5yI & script context
    prop_code = ""
    if "newspaper" in t or "headline" in t or "letter" in t or "report" in t or "mail" in t or "offer" in t:
        hl = "BERKSHIRE NEWS" if i > 50 else "OFFER: $11.375"
        prop_code = f"CC.obj(ctx, s, {{ x: 1380, y: 520, at: 0.15, in: 'pop' }}, c => P.newspaper(c, 0, 0, {{ s: 1.35, headline: {json.dumps(hl)} }}));"
    elif any(w in t for w in ["chart", "stock", "market", "s&p", "apple", "hedge", "index", "price", "return", "twenty-two", "hundred twenty-five"]):
        pts = "[[0,0.85],[0.3,0.65],[0.6,0.35],[1,0.1]]" if any(w in t for w in ["crash", "drop", "dump", "crushed"]) else "[[0,0.15],[0.35,0.38],[0.7,0.62],[1,0.95]]"
        col = "PAL.red" if any(w in t for w in ["crash", "drop", "dump", "crushed"]) else "PAL.green"
        prop_code = f"CC.obj(ctx, s, {{ x: 1340, y: 270, at: 0.15, in: 'draw' }}, c => P.lineChart(c, -240, 0, 480, 290, {pts}, CC.prog(CC.q(s.lt), 0.15, Math.min(1.2, {dur:.2f})), {{ col: {col}, lw: 9 }}));"
    elif any(w in t for w in ["salad oil", "tank", "seawater"]):
        prop_code = "CC.obj(ctx, s, { x: 1360, y: FL, at: 0.15, in: 'pop' }, c => P.jar(c, 0, 0, { w: 280, h: 380, fill: 0.85, label: 'OIL?' }));"
    elif any(w in t for w in ["coke", "coca-cola", "globe", "country", "countries", "world"]):
        prop_code = "CC.globeSpin(ctx, s, 1380, 540, { r: 170, building: true, buildingLabel: 'COKE' });"
    elif any(w in t for w in ["cash", "billion", "million", "dollar", "nickel", "cent", "dividend", "treasury", "float", "fee", "vault"]):
        prop_code = "CC.coinJar(ctx, s, { x: 1380, y: FL, w: 240, h: 320, t0: 0.15, n: 4, gap: 0.25, fill0: 0.2, fill1: 0.85, label: '$$$' });"
    elif any(w in t for w in ["company", "bank", "factory", "mill", "geico", "berkshire", "oxychem", "home", "house", "barbershop", "empire"]):
        prop_code = "CC.obj(ctx, s, { x: 1380, y: FL, at: 0.2, in: 'slide-right' }, c => P.bank(c, 0, 0, { s: 1.0, label: 'CORP', col: PAL.cream }));"
    elif any(w in t for w in ["contract", "will", "trust", "book", "audit", "rule", "pledge"]):
        prop_code = "CC.obj(ctx, s, { x: 1380, y: 620, at: 0.2, in: 'pop' }, c => P.document(c, 0, 0, { s: 1.35 }));"
    else:
        prop_code = "CC.obj(ctx, s, { x: 1380, y: FL, at: 0.2, in: 'pop' }, c => P.cashStack(c, 0, 0, { n: 4, s: 1.2 }));"

    # Kinetic white-outlined text or callout box
    callout_code = ""
    short_words = text.replace('"', '').split()
    if any(w in t for w in ["377", "three hundred seventy-seven"]):
        callout_code = "CC.callout(ctx, '$377.4 BILLION', 960, 175, s.lt, 0.2, { size: 70, maxW: 1100 });"
    elif any(w in t for w in ["160", "one hundred sixty"]):
        callout_code = "CC.callout(ctx, '$160 BILLION PLEDGE', 960, 175, s.lt, 0.2, { size: 66, maxW: 1200 });"
    elif any(w in t for w in ["fraud", "fired", "scam", "deepfake"]):
        lbl = "FIRED!" if "fired" in t else ("SCAM!" if ("scam" in t or "deepfake" in t) else "FRAUD")
        callout_code = f"CC.stamp(ctx, s, {json.dumps(lbl)}, 1380, 440, 0.35, {{ col: PAL.red, size: 100 }});"
    elif len(short_words) <= 6 and not is_quote:
        badge = " ".join(short_words).upper()
        callout_code = f"drawKinetic(ctx, {json.dumps(badge)}, 960, 180, s.lt, 0.15);"

    # Speech bubble on quotes
    bubble_code = ""
    if is_quote:
        q_clean = text.strip().strip('"')
        if len(q_clean) > 64:
            q_clean = q_clean[:61] + "..."
        bubble_code = f"{{ at: 0.15, say: {json.dumps(q_clean)}, until: {max(0.85, dur - 0.1):.2f}, side: 'right', size: 32 }},"

    t_mid = round(min(dur * 0.45, 0.85), 2)
    t_end = round(max(0.55, dur - 0.15), 2)

    lines = bg_parts + [
        f"    {prop_code}",
        f"    CC.actor(ctx, s, {lead}, {{ x: 480, y: FL, s: 1.4, pose: '{pose1}', expr: '{expr1}'{fx} }}, [",
        f"      {{ at: 0, slideIn: 'left', dur: 0.35 }}, {bubble_code} {{ at: {t_mid}, pose: '{pose2}', expr: '{expr2}' }}, {{ at: 0.1, talk: true, until: {t_end} }}",
        f"    ]);",
        f"    CC.actor(ctx, s, {other}, {{ x: 860, y: FL, s: 1.3, pose: 'idle', expr: 'neutral', look: -0.5 }}, [",
        f"      {{ at: {t_mid}, pose: 'shrug', expr: 'curious' }}",
        f"    ]);",
    ]
    if callout_code:
        lines.append(f"    {callout_code}")

    opt = ""
    if i % 6 == 0 and dur >= 1.5 and "CC.coinJar" not in prop_code:
        opt = ", { cam: CC.cam.punch(480, 480, 1.26, 0.35) }"
    elif i % 10 == 0:
        opt = ", { whip: 'right' }"

    return "\n".join(lines), opt


def main():
    plan_rows = [
        "# Shot Plan — Warren Buffett's $377.4B Cash Vault (H5GYXhpE5yI Style)",
        "",
        f"Total duration: **{DUR}s** ({round(DUR*30)} frames @ 30 fps) · Total shots: **{len(CUES)}**",
        "",
        "| # | Time | Theme | Text |",
        "|---|---|---|---|",
    ]
    shot_blocks = []
    for i, (a, b, text) in enumerate(CUES):
        if i == len(CUES) - 1 and b < DUR:
            b = DUR
        body, opt = make_shot_body(i, a, b, text)
        theme = "CHAPTER" if i in CHAPTERS else ("BLACK_BEAT" if i in STARK_BLACK else pick_scene_theme(i, text))
        plan_rows.append(f"| {i+1} | {a:.2f}–{b:.2f} | `{theme}` | {text.replace('|', '/')[:64]} |")
        shot_blocks.append(f"  /* {i+1} ─ {a:.2f}–{b:.2f}  {text[:70]} */\n  S({a}, {b}, (ctx, s) => {{\n{body}\n  }}{opt});")

    with open(os.path.join(PROJ, "work", "PLAN.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(plan_rows) + "\n")

    helpers_js = """
  // H5GYXhpE5yI (Crayon Capital) visual helpers
  function drawGrid(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FL); ctx.stroke(); }
    for (let y = 0; y <= FL; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
  }
  function drawSplit(ctx, colL, colR) {
    CC.bg(ctx, colL, { floor: FL, floorCol: PAL.tanDk });
    ctx.save();
    ctx.fillStyle = colR;
    ctx.fillRect(W * 0.52, -100, W * 0.55, FL + 100);
    CC.line(ctx, [W * 0.52, -20, W * 0.52, FL], 7, INK);
    ctx.restore();
  }
  function drawWave(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.moveTo(0, FL);
    ctx.bezierCurveTo(480, FL - 240, 1240, FL - 40, W, FL - 180);
    ctx.lineTo(W, FL);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawOffice(ctx, nameplate) {
    P.desk(ctx, 560, FL, { s: 1.15 });
    CC.rect(ctx, 390, FL - 125, 340, 56, PAL.white, 4, 6);
    CC.text(ctx, nameplate, 560, FL - 95, 30, INK, { font: 'PMarker', maxW: 310 });
  }
  function drawServers(ctx) {
    CC.bg(ctx, PAL.slateDk, { floor: FL, floorCol: PAL.charcoal });
    for (let i = 0; i < 5; i++) {
      const rx = 220 + i * 360;
      CC.rect(ctx, rx, 200, 180, FL - 200, '#2B303A', 5, 6);
      for (let r = 0; r < 6; r++) {
        CC.rect(ctx, rx + 20, 240 + r * 95, 140, 50, '#1B1F26', 3, 4);
        CC.circle(ctx, rx + 42, 265 + r * 95, 7, r % 2 === 0 ? PAL.green : PAL.blue, 2);
      }
    }
  }
  function drawKinetic(ctx, txt, x, y, lt, t0) {
    const k = CC.pop(CC.q(lt), t0 || 0.1, 0.25);
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.font = "68px 'PMarker', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 14;
    ctx.strokeStyle = INK;
    ctx.strokeText(txt, 0, 0, 1400);
    ctx.fillStyle = PAL.white;
    ctx.fillText(txt, 0, 0, 1400);
    ctx.restore();
  }
"""

    story_js = f"""/* ============================================================================
 * story.js — "Warren Buffett's $377.4B Cash Vault" (H5GYXhpE5yI / Crayon Capital)
 * Auto-timed to user voiceover ({DUR}s, {len(CUES)} shots).
 * ==========================================================================*/
(function () {{
  const TM = window.TM, CC = TM.CC, P = CC.P, PAL = CC.PAL, INK = CC.INK, W = TM.W, H = TM.H;
  const FL = 880;
  const CUES = {json.dumps(CUES, ensure_ascii=False)};

  const buffett     = CC.char('tycoon',    {{ shirt: PAL.navy, tie: PAL.red, hair: 'short', hairCol: '#EAEAEA', glasses: 'round', hat: 'none' }});
  const youngWarren = CC.char('kid',       {{ shirt: PAL.blue, hair: 'parted', hairCol: '#5A3A22' }});
  const abel        = CC.char('analyst',   {{ shirt: PAL.slateDk, tie: PAL.blue, hair: 'short', hairCol: '#888888', glasses: 'square' }});
  const munger      = CC.char('tycoon',    {{ shirt: PAL.greyDk, tie: PAL.navy, hair: 'sides', hairCol: '#DCDCDC', glasses: 'square', hat: 'none' }});
  const stanton     = CC.char('banker',    {{ shirt: PAL.cream, tie: PAL.brown, hair: 'swept', hairCol: '#777777', mustache: 'thin' }});
  const barber      = CC.char('worker',    {{ shirt: PAL.white, tie: PAL.red, mustache: 'handlebar', hair: 'short', hairCol: '#333333' }});
  const deAngelis   = CC.char('crook',     {{ shirt: PAL.charcoal, hat: 'fedora' }});
  const mrsB        = CC.char('grandma',   {{ shirt: PAL.purple, hair: 'bun', hairCol: '#DDDDDD', glasses: 'round' }});
  const ws          = CC.char('investor',  {{ shirt: PAL.white, tie: PAL.red, hair: 'spiky', hairCol: '#222222' }});
  const reporter    = CC.char('reporter',  {{ shirt: PAL.blue, hair: 'bob', hairCol: '#4A2C18' }});
  const howard      = CC.char('investor2', {{ shirt: PAL.sageDk, tie: PAL.gold, hair: 'short', hairCol: '#B89B72', mustache: 'thin' }});
{helpers_js}
  const shots = [];
  const S = (a, b, draw, o) => shots.push(Object.assign({{ start: a, end: b, draw }}, o || {{}}));

{chr(10).join(shot_blocks)}

  TM.config({{
    fps: 30,
    duration: {DUR},
    shots,
    phrases: TM.phrasesFromCues(CUES.map(([s, e, text]) => ({{ s, e, text }})), 6)
  }});
  TM.CAPTIONS = true;
}})();
"""
    with open(os.path.join(PROJ, "anim", "story.js"), "w", encoding="utf-8") as fh:
        fh.write(story_js)
    print(f"Upgraded PLAN.md and anim/story.js ({len(CUES)} shots, {DUR}s)")


if __name__ == "__main__":
    main()
