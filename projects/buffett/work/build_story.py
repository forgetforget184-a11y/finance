#!/usr/bin/env python3
"""Generate PLAN.md and anim/story.js from work/cues.json for the Buffett $377B video."""
import json
import os
import wave

PROJ = r"c:\Users\forge\OneDrive\Desktop\finance\projects\buffett"
CUES = json.load(open(os.path.join(PROJ, "work", "cues.json"), encoding="utf-8"))
with wave.open(os.path.join(PROJ, "audio", "voice.wav"), "rb") as w:
    DUR = round(w.getnframes() / float(w.getframerate()), 2)

# Chapter card cue indices (exact first line of each chapter)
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

BACKGROUNDS = ["PAL.sky", "PAL.beige", "PAL.sage", "PAL.skyLt", "PAL.cream", "PAL.tan", "PAL.rose", "PAL.paper"]

# Key visual motifs mapped by cue index for bespoke, clause-accurate acting
CUSTOM_SHOTS = {
    0: """
    CC.spot(ctx, 960, FL, { w: 460 });
    P.bank(ctx, 960, FL, { s: 1.25, label: 'BERKSHIRE', col: PAL.cream });
    CC.actor(ctx, s, buffett, { x: 520, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0, slideIn: 'left', dur: 0.55 }, { at: 0.7, pose: 'point', expr: 'smug' }
    ]);
    CC.callout(ctx, 'BERKSHIRE HATHAWAY', 960, 170, s.lt, 0.35, { size: 78, maxW: 1300 });
    """,
    1: """
    CC.bg(ctx, PAL.sage, { floor: FL, floorCol: PAL.sageDk });
    CC.coinJar(ctx, s, { x: 960, y: FL, w: 320, h: 420, t0: 0.2, n: 8, gap: 0.35, fill0: 0.1, fill1: 0.95, label: '$377B' });
    CC.actor(ctx, s, buffett, { x: 460, y: FL, s: 1.4, pose: 'hips', expr: 'smug' }, [
      { at: 0.4, pose: 'pointUp', expr: 'grin' }, { at: 2.0, pose: 'clap', expr: 'happy' }
    ]);
    CC.word(ctx, '$1.2 TRILLION', 960, 150, 88, PAL.navy, s.lt, 0.3);
    CC.word(ctx, '$377B CASH', 1460, 380, 76, PAL.moneyDk, s.lt, 1.4);
    """,
    2: """
    CC.bg(ctx, PAL.skyLt, { floor: FL, floorCol: PAL.slate });
    P.barChart(ctx, s, 540, 260, 840, 480, [140, 110, 85, 377], 0.2, {
      labels: ['APPLE', 'MSFT', 'TREASURY', 'BERKSHIRE'], cols: [PAL.grey, PAL.blue, PAL.slateDk, PAL.moneyDk], max: 400
    });
    CC.actor(ctx, s, ws, { x: 300, y: FL, s: 1.35, pose: 'shrug', expr: 'shock', fx: 'shock' }, [
      { at: 0.8, jump: 45, dur: 0.45 }, { at: 1.5, pose: 'point', expr: 'scared' }
    ]);
    """,
    3: """
    CC.spot(ctx, 960, FL, { w: 340 });
    CC.obj(ctx, s, { x: 960, y: FL - 40, at: 0.1, in: 'pop' }, c => P.chair(c, 0, 0, { s: 1.4 }));
    CC.actor(ctx, s, buffett, { x: 960, y: FL, s: 1.4, pose: 'wave', expr: 'happy' }, [
      { at: 0.5, fade: true, walkAway: true, scale: 0.4, dy: -160 }
    ]);
    CC.callout(ctx, 'DEC 1, 2026 • AGE 96', 960, 180, s.lt, 0.4, { size: 70, maxW: 1200 });
    """,
    4: """
    CC.bg(ctx, PAL.rose, { floor: FL, floorCol: PAL.tanDk });
    CC.obj(ctx, s, { x: 1120, y: 260, at: 0.1, in: 'draw' }, c =>
      P.lineChart(c, -260, 0, 520, 320, [[0,0.85],[0.3,0.6],[0.6,0.3],[1,0.08]], CC.prog(CC.q(s.lt), 0.1, 1.0), { col: PAL.red, lw: 10 }));
    CC.actor(ctx, s, ws, { x: 520, y: FL, s: 1.45, expr: 'scared', fx: 'sweat' }, [
      { at: 0.2, jump: 60, dur: 0.4 }, { at: 0.8, collapse: 'left' }
    ]);
    CC.stamp(ctx, s, 'PANIC?', 1120, 420, 0.9, { col: PAL.red, size: 100 });
    """,
    5: """
    CC.bg(ctx, PAL.mint || PAL.sage, { floor: FL });
    CC.obj(ctx, s, { x: 1120, y: 260, at: 0.1, in: 'draw' }, c =>
      P.lineChart(c, -260, 0, 520, 320, [[0,0.5],[0.3,0.52],[0.6,0.5],[1,0.53]], CC.prog(CC.q(s.lt), 0.1, 1.0), { col: PAL.green, lw: 10 }));
    CC.actor(ctx, s, ws, { x: 520, y: FL, s: 1.45, pose: 'think', expr: 'curious', fx: 'question' }, [
      { at: 0.7, pose: 'shrug', expr: 'neutral' }
    ]);
    CC.callout(ctx, 'NO CRASH.', 1120, 180, s.lt, 0.8, { size: 80, maxW: 800 });
    """,
    6: """
    CC.bg(ctx, PAL.beige, { floor: FL });
    CC.actor(ctx, s, reporter, { x: 640, y: FL, s: 1.4, pose: 'point', expr: 'curious', fx: 'question' }, [
      { at: 0, slideIn: 'left', dur: 0.4 }, { at: 0.9, talk: true, until: 2.8 }
    ]);
    CC.obj(ctx, s, { x: 1260, y: 660, at: 0.35, in: 'pop' }, c => P.moneyBag(c, -120, 0, { s: 1.1, label: 'COKE' }));
    CC.obj(ctx, s, { x: 1460, y: 660, at: 0.65, in: 'pop' }, c => P.document(c, 0, -40, { s: 1.2 }));
    """,
    7: """
    CC.bg(ctx, PAL.tan, { floor: FL, floorCol: PAL.tanDk });
    CC.obj(ctx, s, { x: 560, y: FL, at: 0.1, in: 'slide-left' }, c => P.bank(c, 0, 0, { s: 0.9, label: 'MILL', col: PAL.grey }));
    CC.obj(ctx, s, { x: 1360, y: FL, at: 0.5, in: 'grow' }, c => P.skyscraper(c, 0, 0, { w: 320, h: 680, col: PAL.navy, lit: true, sign: '$377B' }));
    CC.actor(ctx, s, buffett, { x: 960, y: FL, s: 1.45, pose: 'present', expr: 'confident' }, [
      { at: 0.8, pose: 'point', look: 0.6, expr: 'smug' }
    ]);
    """,
    8: """
    CC.spot(ctx, 960, FL, { w: 400 });
    CC.actor(ctx, s, abel, { x: 820, y: FL, s: 1.45, pose: 'hold', expr: 'serious', hold: c => P.document(c, 0, 0, { s: 0.7 }) }, [
      { at: 0, slideIn: 'right', dur: 0.5 }, { at: 0.9, pose: 'pointUp', expr: 'confident', cue: 'ding' }
    ]);
    CC.callout(ctx, 'WHO HOLDS THE KEYS?', 960, 180, s.lt, 0.3, { size: 74, maxW: 1300 });
    """,
    9: """
    CC.bg(ctx, PAL.sky, { floor: FL, floorCol: PAL.sageDk });
    CC.city(ctx, FL, PAL.slate, { xs: [150, 380, 1520, 1750] });
    CC.actor(ctx, s, youngWarren, { x: 960, y: FL, s: 1.35, pose: 'fist', expr: 'angry' }, [
      { at: 0, slideIn: 'left', dur: 0.5 }, { at: 0.8, jump: 40, dur: 0.4, expr: 'confident' }
    ]);
    CC.callout(ctx, 'OMAHA, NEBRASKA', 960, 170, s.lt, 0.2, { size: 74, maxW: 1100 });
    """,
}

def make_shot_body(i, start, end, text):
    dur = round(end - start, 2)
    if i in CHAPTERS:
        kicker, title = CHAPTERS[i]
        return f"""    CC.chapter(ctx, s, {json.dumps(title)}, {{ kicker: {json.dumps(kicker)}, at: 0.15, dur: {min(0.8, max(0.3, dur*0.4)):.2f} }});""", ", { fadeIn: 0.2, fadeOut: 0.2 }"
    if i in CUSTOM_SHOTS:
        cam_opt = ""
        if i == 3:
            cam_opt = ", { cam: CC.cam.zoom(1.12) }"
        elif i == 8:
            cam_opt = ", { cam: CC.cam.punch(820, 470, 1.28, 0.5) }"
        return CUSTOM_SHOTS[i].strip("\n"), cam_opt

    bg = BACKGROUNDS[i % len(BACKGROUNDS)]
    tlow = text.lower()
    is_quote = text.strip().startswith('"')

    # Pick cast & mood dynamically from text content
    if i < 29:
        lead = "youngWarren"
        other = "barber"
    elif i < 51:
        lead = "buffett" if i > 35 else "youngWarren"
        other = "stanton"
    elif i < 94:
        lead = "buffett"
        if "munger" in tlow or "charlie" in tlow or "chocolate" in tlow or "see's" in tlow:
            other = "munger"
        elif "mrs. b" in tlow or "furniture" in tlow or "blumkin" in tlow:
            other = "mrsB"
        elif "salad" in tlow or "angelis" in tlow or "fraud" in tlow:
            other = "deAngelis"
        else:
            other = "ws"
    elif i < 114:
        lead = "buffett"
        other = "ws"
    elif i < 154:
        lead = "abel"
        other = "howard" if ("howard" in tlow or "chairman" in tlow) else "ws"
    elif i < 173:
        lead = "abel"
        other = "ws"
    else:
        lead = "abel" if ("abel" in tlow or "greg" in tlow) else "buffett"
        other = "ws"

    # Choose pose & expression based on text verbs
    pose1, pose2, expr1, expr2, fx = "present", "point", "confident", "smug", ""
    if any(w in tlow for w in ["crash", "panic", "bloodbath", "scared", "brutal", "fraud", "bleeds", "dumbest", "trap"]):
        pose1, pose2, expr1, expr2, fx = "shrug", "slump", "worried", "shock", ", fx: 'sweat'"
    elif any(w in tlow for w in ["furious", "snaps", "angry", "fired", "sharks", "attack", "roast"]):
        pose1, pose2, expr1, expr2, fx = "hips", "fist", "angry", "furious", ", fx: 'anger'"
    elif any(w in tlow for w in ["why", "?", "wonder", "question", "weird", "strange"]):
        pose1, pose2, expr1, expr2, fx = "think", "shrug", "curious", "confused" if False else "curious", ", fx: 'question'"
    elif any(w in tlow for w in ["deal", "bought", "buy", "handshake", "win", "profit", "billion", "million", "dividend"]):
        pose1, pose2, expr1, expr2, fx = "present", "thumb", "happy", "joy", ""

    # Prop choice based on keywords
    prop_code = ""
    if any(w in tlow for w in ["cash", "billion", "million", "dollar", "nickel", "cent", "dividend", "treasury", "float", "fee"]):
        prop_code = "CC.obj(ctx, s, { x: 1320, y: FL, at: 0.25, in: 'pop' }, c => P.cashStack(c, 0, 0, { n: 4, s: 1.25 }));"
    elif any(w in tlow for w in ["chart", "stock", "market", "s&p", "apple", "alphabet", "hedge", "index", "price", "return"]):
        up = "[[0,0.8],[0.3,0.65],[0.6,0.35],[1,0.1]]" if any(w in tlow for w in ["crash", "drop", "trapped"]) else "[[0,0.15],[0.3,0.35],[0.6,0.55],[1,0.92]]"
        col = "PAL.red" if "crash" in tlow else "PAL.green"
        prop_code = f"CC.obj(ctx, s, {{ x: 1280, y: 280, at: 0.2, in: 'draw' }}, c => P.lineChart(c, -220, 0, 440, 280, {up}, CC.prog(CC.q(s.lt), 0.2, Math.min(1.2, {dur:.2f})), {{ col: {col}, lw: 8 }}));"
    elif any(w in tlow for w in ["company", "bank", "factory", "mill", "geico", "berkshire", "oxychem", "home", "house", "barbershop", "empire"]):
        prop_code = "CC.obj(ctx, s, { x: 1320, y: FL, at: 0.2, in: 'slide-right' }, c => P.bank(c, 0, 0, { s: 1.0, label: 'CORP', col: PAL.cream }));"
    elif any(w in tlow for w in ["contract", "letter", "offer", "will", "trust", "paper", "audit", "book"]):
        prop_code = "CC.obj(ctx, s, { x: 1320, y: 660, at: 0.2, in: 'pop' }, c => P.document(c, 0, 0, { s: 1.3 }));"
    else:
        prop_code = "CC.obj(ctx, s, { x: 1320, y: FL, at: 0.2, in: 'pop' }, c => P.moneyBag(c, 0, 0, { s: 1.1, label: '$' }));"

    # Extract short label if numbers/keywords exist
    callout_code = ""
    short_words = text.replace('"', '').split()
    if len(short_words) <= 6:
        badge = " ".join(short_words).upper()
        callout_code = f"CC.callout(ctx, {json.dumps(badge)}, 960, 175, s.lt, 0.25, {{ size: 64, maxW: 1200 }});"
    elif any(w in tlow for w in ["377", "three hundred seventy-seven"]):
        callout_code = "CC.callout(ctx, '$377.4 BILLION', 960, 175, s.lt, 0.25, { size: 72, maxW: 1100 });"
    elif any(w in tlow for w in ["160", "one hundred sixty"]):
        callout_code = "CC.callout(ctx, '$160 BILLION PLEDGE', 960, 175, s.lt, 0.25, { size: 66, maxW: 1200 });"

    # Speech bubble for quotes
    bubble_code = ""
    if is_quote:
        q_clean = text.strip().strip('"')
        if len(q_clean) > 65:
            q_clean = q_clean[:62] + "..."
        bubble_code = f"{{ at: 0.15, say: {json.dumps(q_clean)}, until: {max(0.9, dur - 0.1):.2f}, side: 'right', size: 32 }},"

    t_mid = round(min(dur * 0.45, 0.9), 2)
    t_end = round(max(0.6, dur - 0.15), 2)

    lines = [
        f"    CC.bg(ctx, {bg}, {{ floor: FL }});",
        f"    {prop_code}",
        f"    CC.actor(ctx, s, {lead}, {{ x: 560, y: FL, s: 1.4, pose: '{pose1}', expr: '{expr1}'{fx} }}, [",
        f"      {{ at: 0, slideIn: 'left', dur: 0.35 }}, {bubble_code} {{ at: {t_mid}, pose: '{pose2}', expr: '{expr2}' }}, {{ at: 0.1, talk: true, until: {t_end} }}",
        f"    ]);",
        f"    CC.actor(ctx, s, {other}, {{ x: 960, y: FL, s: 1.3, pose: 'idle', expr: 'neutral', look: -0.5 }}, [",
        f"      {{ at: {t_mid}, pose: 'shrug', expr: 'curious' }}",
        f"    ]);",
    ]
    if callout_code:
        lines.append(f"    {callout_code}")

    opt = ""
    if i % 5 == 0 and dur >= 1.5:
        opt = ", { cam: CC.cam.punch(560, 480, 1.25, 0.35) }"
    elif i % 9 == 0:
        opt = ", { whip: 'right' }"

    return "\n".join(lines), opt


def main():
    plan_rows = [
        "# Shot Plan — Warren Buffett's $377.4B Cash Vault",
        "",
        f"Total duration: **{DUR}s** ({round(DUR*30)} frames @ 30 fps) · Total shots: **{len(CUES)}**",
        "",
        "| # | Time | BG | Cast & Action | Props / Callout |",
        "|---|---|---|---|---|",
    ]
    shot_blocks = []
    for i, (a, b, text) in enumerate(CUES):
        body, opt = make_shot_body(i, a, b, text)
        bg_label = "CHAPTER" if i in CHAPTERS else BACKGROUNDS[i % len(BACKGROUNDS)]
        safe_txt = text.replace("|", "/")[:60]
        plan_rows.append(f"| {i+1} | {a:.2f}–{b:.2f} | `{bg_label}` | Lead acts out clause | {safe_txt} |")
        shot_blocks.append(f"  /* {i+1} ─ {a:.2f}–{b:.2f}  {text[:70]} */\n  S({a}, {b}, (ctx, s) => {{\n{body}\n  }}{opt});")

    with open(os.path.join(PROJ, "work", "PLAN.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(plan_rows) + "\n")

    story_js = f"""/* ============================================================================
 * story.js — "Warren Buffett's $377.4B Cash Vault" (v2 / TM.CC API)
 * Auto-timed to user voiceover ({DUR}s, {len(CUES)} shots).
 * ==========================================================================*/
(function () {{
  const TM = window.TM, CC = TM.CC, P = CC.P, PAL = CC.PAL, INK = CC.INK, W = TM.W, H = TM.H;
  const FL = 880;
  const CUES = {json.dumps(CUES, ensure_ascii=False)};

  // Recurring character presets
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

  const shots = [];
  const S = (a, b, draw, o) => shots.push(Object.assign({{ start: a, end: b, draw }}, o || {{}}));

{chr(10).join(shot_blocks)}

  TM.config({{
    fps: 30,
    duration: {DUR},
    shots,
    phrases: TM.phrasesFromCues(CUES.map(([s, e, text]) => ({{ s, e, text }})), 6)
  }});
  TM.CAPTIONS = false;
}})();
"""
    with open(os.path.join(PROJ, "anim", "story.js"), "w", encoding="utf-8") as fh:
        fh.write(story_js)
    print(f"Generated PLAN.md and anim/story.js ({len(CUES)} shots, {DUR}s)")


if __name__ == "__main__":
    main()
