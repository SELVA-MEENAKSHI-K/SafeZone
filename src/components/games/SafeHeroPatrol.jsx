import React, { useState, useEffect, useRef, useCallback } from "react";

// ---------------------------------------------------------------------------
// DATA
// ---------------------------------------------------------------------------

const ZONES = [
  { id: "gate", name: "Main Gate", x: 3, y: 40, w: 16, h: 22, kind: "gate" },
  { id: "academic", name: "Academic Building", x: 6, y: 4, w: 30, h: 26, kind: "tower" },
  { id: "corridor", name: "Classroom Corridor", x: 38, y: 4, w: 24, h: 20, kind: "lowblock" },
  { id: "canteen", name: "Canteen", x: 64, y: 6, w: 32, h: 26, kind: "canteen" },
  { id: "open", name: "Open Campus Area", x: 30, y: 36, w: 36, h: 26, kind: "turf" },
  { id: "playground", name: "Playground", x: 68, y: 38, w: 29, h: 26, kind: "court" },
  { id: "library", name: "Library", x: 4, y: 66, w: 28, h: 28, kind: "library" },
  { id: "help", name: "Help & Support Point", x: 68, y: 68, w: 29, h: 27, kind: "help" },
];

const SITUATIONS = [
  {
    id: "s1",
    stage: 1,
    zone: "academic",
    x: 22,
    y: 15,
    npc: "🧑‍🏫",
    title: "AN ACADEMIC DOUBT",
    location: "Academic Building",
    text: "A student is asking a faculty member a question about an upcoming assignment.",
    category: "safe",
    options: [
      { text: "Interrupt them", correct: false },
      { text: "Report them", correct: false },
      { text: "Leave them and continue", correct: true },
      { text: "Confront the faculty member", correct: false },
    ],
    correctMsg: "The student is simply asking for academic help. No intervention is needed.",
    wrongMsg: "The student was only asking a faculty member an academic question. There was no reason to intervene.",
  },
  {
    id: "s2",
    stage: 1,
    zone: "corridor",
    x: 48,
    y: 14,
    npc: "😟",
    title: "THE PRESSURE",
    location: "Classroom Corridor",
    text: "A senior is pressuring a junior to perform an uncomfortable activity in front of others.",
    category: "unsafe",
    tags: ["ragging", "support"],
    options: [
      { text: "Ignore the situation", correct: false },
      { text: "Join them", correct: false },
      { text: "Help the student seek appropriate support", correct: true },
      { text: "Confront the senior", correct: false },
    ],
    correctMsg: "This may be a form of ragging or harassment. Supporting the student and seeking appropriate help is the safer response.",
    wrongMsg: "A junior was being pressured into something uncomfortable. Walking away or confronting the senior directly both leave the student without support — the safer move is guiding them toward help.",
  },
  {
    id: "s3",
    stage: 1,
    zone: "playground",
    x: 80,
    y: 58,
    npc: "⚽",
    title: "A FRIENDLY MATCH",
    location: "Playground",
    text: "A group of students is playing a casual game of football between classes.",
    category: "safe",
    options: [
      { text: "Stop the game", correct: false },
      { text: "Continue your patrol", correct: true },
      { text: "Report the group", correct: false },
      { text: "Ask them to leave", correct: false },
    ],
    correctMsg: "Students playing sports is completely normal campus activity.",
    wrongMsg: "A group of students was just enjoying a game. Not every gathering needs your attention.",
  },
  {
    id: "s4",
    stage: 1,
    zone: "canteen",
    x: 76,
    y: 16,
    npc: "😅",
    title: "\"IT'S ONLY A JOKE\"",
    location: "Canteen",
    text: "A group is repeatedly mocking a student, laughing and insisting it's harmless fun.",
    category: "unsafe",
    tags: ["ragging"],
    options: [
      { text: "Laugh along", correct: false },
      { text: "Recognize it as harmful and seek support for the student", correct: true },
      { text: "Ignore it — it's just a joke", correct: false },
      { text: "Record it and confront them later", correct: false },
    ],
    correctMsg: "Calling something a joke doesn't make harmful or humiliating behavior acceptable.",
    wrongMsg: "Repeated mocking that humiliates someone isn't harmless, even if it's framed as a joke. The student needed support, not a bystander.",
  },
  {
    id: "s5",
    stage: 2,
    zone: "canteen",
    x: 70,
    y: 26,
    npc: "🧃",
    title: "SNACK BREAK",
    location: "Canteen",
    text: "A student is buying snacks between classes and chatting with the vendor.",
    category: "safe",
    options: [
      { text: "Continue your patrol", correct: true },
      { text: "Stop them", correct: false },
      { text: "Ask why they're eating", correct: false },
      { text: "Report them", correct: false },
    ],
    correctMsg: "Normal campus activity — nothing here needs a response.",
    wrongMsg: "A student buying a snack is an everyday moment, not a situation that calls for action.",
  },
  {
    id: "s6",
    stage: 2,
    zone: "open",
    x: 46,
    y: 50,
    npc: "🚬",
    title: "\"JUST TRY IT ONCE\"",
    location: "Open Campus Area",
    text: "A student is pressuring a classmate to try a substance, saying it's no big deal.",
    category: "unsafe",
    tags: ["drug", "support"],
    options: [
      { text: "Try it yourself to blend in", correct: false },
      { text: "Walk past — it's their choice", correct: false },
      { text: "Support the student in stepping away and seek help", correct: true },
      { text: "Publicly call them out", correct: false },
    ],
    correctMsg: "Recognizing peer pressure and helping the student step away safely is the right call.",
    wrongMsg: "Peer pressure toward substance use is a real risk. The student needed a way out and trusted support, not silence or a scene.",
  },
  {
    id: "s7",
    stage: 2,
    zone: "library",
    x: 20,
    y: 80,
    npc: "📚",
    title: "PROJECT PLANNING",
    location: "Library",
    text: "Two students are quietly discussing their upcoming academic project.",
    category: "safe",
    options: [
      { text: "Continue your patrol", correct: true },
      { text: "Interrupt to ask what they're doing", correct: false },
      { text: "Report the gathering", correct: false },
      { text: "Separate them", correct: false },
    ],
    correctMsg: "Two students collaborating on schoolwork is exactly what a library is for.",
    wrongMsg: "This was just academic collaboration — nothing about it needed intervention.",
  },
  {
    id: "s8",
    stage: 2,
    zone: "help",
    x: 78,
    y: 80,
    npc: "📱",
    title: "THE THREAT",
    location: "Help & Support Point",
    text: "A student shows you threatening messages they've been receiving from a group of seniors.",
    category: "unsafe",
    tags: ["ragging", "support"],
    options: [
      { text: "Tell them to ignore it", correct: false },
      { text: "Confront the seniors yourself", correct: false },
      { text: "Guide them toward reporting it through proper support channels", correct: true },
      { text: "Tell them to send threats back", correct: false },
    ],
    correctMsg: "Guiding the student toward trusted, appropriate support is safer than confrontation or silence.",
    wrongMsg: "Threats deserve to be taken seriously and reported through the right channels — not ignored, and not met with more conflict.",
  },
  {
    id: "s9",
    stage: 3,
    zone: "open",
    x: 58,
    y: 58,
    npc: "🗣️",
    title: "RAISED VOICES",
    location: "Open Campus Area",
    text: "Two students are arguing loudly. It isn't clear yet whether this is a normal disagreement or something more serious.",
    category: "ambiguous",
    options: [
      { text: "Observe calmly, and step in only if a real safety concern appears", correct: true },
      { text: "Immediately assume the worst and intervene", correct: false },
      { text: "Walk away without a second look", correct: false },
      { text: "Record it for evidence", correct: false },
    ],
    correctMsg: "Don't jump to conclusions. Understanding a situation before acting is part of being a Safe Hero.",
    wrongMsg: "Not every disagreement is harassment — but ignoring people entirely isn't right either. The wiser move was to observe first.",
  },
  {
    id: "s10",
    stage: 3,
    zone: "help",
    x: 88,
    y: 90,
    npc: "💭",
    title: "WORRIED ABOUT A FRIEND",
    location: "Help & Support Point",
    text: "A student approaches you, worried that their friend has been withdrawn and may be involved with something harmful.",
    category: "unsafe",
    tags: ["drug", "support"],
    options: [
      { text: "Tell them it's none of their business", correct: false },
      { text: "Guide them to encourage their friend toward trusted, appropriate support", correct: true },
      { text: "Tell them to diagnose the friend themselves", correct: false },
      { text: "Ignore the concern", correct: false },
    ],
    correctMsg: "You don't need to diagnose anyone — pointing a worried friend toward trusted support is the safest, most helpful step.",
    wrongMsg: "A friend reaching out for guidance deserved a path toward real support, not dismissal or amateur diagnosis.",
  },
];

// Purely cosmetic — how each situation's characters are drawn on the campus.
// Kept separate from SITUATIONS so none of the gameplay data changes.
const NPC_VISUALS = {
  s1: { cast: 2, accents: ["#8FB6FF", "#3D4C74"], poses: ["gesture", "idle"], cue: "calm" },
  s2: { cast: 2, accents: ["#FFC77D", "#7FA6C9"], poses: ["lean", "idle"], cue: "tense", gaps: [0, 22], flips: [false, true] },
  s3: { cast: 3, accents: ["#8FE0D6", "#B892FF", "#FFC77D"], poses: ["gesture", "idle", "gesture"], cue: "calm" },
  s4: { cast: 3, accents: ["#E39BD6", "#8FB6FF", "#B892FF"], poses: ["gesture", "lean", "idle"], cue: "tense", gaps: [0, -6, 26], flips: [false, false, true] },
  s5: { cast: 2, accents: ["#9AD1FF", "#FFC77D"], poses: ["idle", "gesture"], cue: "calm" },
  s6: { cast: 2, accents: ["#B892FF", "#8FE0D6"], poses: ["lean", "idle"], cue: "tense", gaps: [0, 20], flips: [false, true] },
  s7: { cast: 2, accents: ["#8FB6FF", "#E39BD6"], poses: ["idle", "idle"], cue: "calm" },
  s8: { cast: 1, accents: ["#9AD1FF"], poses: ["idle"], cue: "tense" },
  s9: { cast: 2, accents: ["#FFC77D", "#8FE0D6"], poses: ["gesture", "gesture"], cue: "tense" },
  s10: { cast: 1, accents: ["#B892FF"], poses: ["lean"], cue: "calm" },
};

// Purely decorative background life — never interactive, never affects state.
const AMBIENT_WALKERS = [
  { id: "w1", path: "a", accent: "#7FA6C9", delay: "0s", duration: "16s" },
  { id: "w2", path: "b", accent: "#8FE0D6", delay: "-4s", duration: "19s" },
  { id: "w3", path: "c", accent: "#E39BD6", delay: "-9s", duration: "14s" },
];
const AMBIENT_SITTERS = [
  { id: "st1", x: 40, y: 52, accents: ["#FFC77D", "#B892FF"] },
  { id: "st2", x: 14, y: 88, accents: ["#8FB6FF"] },
];
const AMBIENT_PLAYER = { id: "ap1", x: 74, y: 62 };

const GROUND_PROPS = [
  { id: "t1", type: "tree", x: 47, y: 30 },
  { id: "t2", type: "tree", x: 20, y: 58 },
  { id: "t3", type: "tree", x: 58, y: 92 },
  { id: "b1", type: "bench", x: 40, y: 58 },
  { id: "b2", type: "bench", x: 13, y: 84 },
];

// Building footprints used for lightweight collision (approximate, not pixel-exact).
const SOLID_ZONE_KINDS = new Set(["tower", "lowblock", "canteen", "library", "help"]);
const COLLIDERS = ZONES.filter((z) => SOLID_ZONE_KINDS.has(z.kind)).map((z) => ({
  x1: z.x + z.w * 0.24,
  y1: z.y + z.h * 0.32,
  x2: z.x + z.w * 0.76,
  y2: z.y + z.h * 0.94,
}));
const TREE_COLLIDERS = GROUND_PROPS.filter((p) => p.type === "tree").map((p) => ({ x: p.x, y: p.y, r: 3.4 }));

function isBlocked(x, y) {
  for (const c of COLLIDERS) {
    if (x > c.x1 && x < c.x2 && y > c.y1 && y < c.y2) return true;
  }
  for (const t of TREE_COLLIDERS) {
    if (Math.hypot(x - t.x, y - t.y) < t.r) return true;
  }
  return false;
}

const STAGE_NAMES = { 1: "LOOK", 2: "THINK", 3: "DECIDE" };

const ACHIEVEMENT_DEFS = [
  { id: "firstStep", icon: "🛡️", name: "First Step", desc: "Complete your first situation." },
  { id: "observer", icon: "👁️", name: "Observer", desc: "Correctly recognize 4 safe or ambiguous situations." },
  { id: "smartDecision", icon: "🎯", name: "Smart Decision", desc: "Make 5 correct decisions." },
  { id: "supporter", icon: "🤝", name: "Supporter", desc: "Correctly handle 3 situations where a student needed help." },
  { id: "raggingAware", icon: "🚫", name: "Ragging Aware", desc: "Complete all ragging-related scenarios." },
  { id: "drugAware", icon: "💊", name: "Drug Aware", desc: "Complete all anti-drug scenarios." },
  { id: "safeHero", icon: "🏆", name: "Safe Hero", desc: "Complete the full prototype." },
];

const QUOTES = [
  "Being a senior gives you responsibility, not the right to make someone feel small.",
  "A tradition that hurts someone isn't a tradition worth continuing.",
  "Saying no doesn't make you weak.",
  "Real courage is knowing when to ask for help.",
  "Not every situation needs intervention. Wisdom knows the difference.",
  "Real heroes protect without creating more harm.",
];

const CAMPUS_W = 900;
const CAMPUS_H = 560;
const PLAYER_SIZE = 34;
const INTERACT_RADIUS = 55;
const MOVE_SPEED = 3.4;

const MOTES = [
  { x: 18, y: 70, d: "7s", delay: "0s" }, { x: 34, y: 50, d: "8.4s", delay: "-2s" },
  { x: 52, y: 65, d: "6.6s", delay: "-4s" }, { x: 70, y: 45, d: "9s", delay: "-1s" },
  { x: 85, y: 72, d: "7.6s", delay: "-3s" }, { x: 10, y: 30, d: "8.2s", delay: "-5s" },
];

const STAR_FIELD = [
  { x: 4, y: 8, s: 1.6, d: "3.4s" }, { x: 12, y: 22, s: 1.1, d: "4.1s" }, { x: 21, y: 6, s: 1.4, d: "2.8s" },
  { x: 33, y: 14, s: 1, d: "3.9s" }, { x: 44, y: 5, s: 1.7, d: "3.1s" }, { x: 55, y: 18, s: 1.2, d: "4.5s" },
  { x: 63, y: 9, s: 1.5, d: "2.6s" }, { x: 72, y: 24, s: 1, d: "3.7s" }, { x: 81, y: 7, s: 1.6, d: "3.3s" },
  { x: 90, y: 16, s: 1.1, d: "4.2s" }, { x: 96, y: 28, s: 1.4, d: "2.9s" }, { x: 8, y: 34, s: 1, d: "4.4s" },
  { x: 27, y: 40, s: 1.3, d: "3.2s" }, { x: 48, y: 36, s: 1.6, d: "3.8s" }, { x: 68, y: 42, s: 1.1, d: "2.7s" },
  { x: 86, y: 38, s: 1.5, d: "4.0s" }, { x: 15, y: 60, s: 1, d: "3.5s" }, { x: 38, y: 66, s: 1.3, d: "3.0s" },
  { x: 60, y: 62, s: 1.4, d: "4.3s" }, { x: 78, y: 68, s: 1.2, d: "2.5s" }, { x: 92, y: 58, s: 1.6, d: "3.6s" },
  { x: 5, y: 80, s: 1.1, d: "4.6s" }, { x: 24, y: 88, s: 1.5, d: "3.1s" }, { x: 46, y: 82, s: 1, d: "2.9s" },
  { x: 66, y: 90, s: 1.3, d: "3.9s" }, { x: 88, y: 84, s: 1.6, d: "3.4s" },
];

// ---------------------------------------------------------------------------
// STYLES
// ---------------------------------------------------------------------------

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap');

.sh-root {
  --navy: #060B18;
  --navy-2: #0C1630;
  --blue: #2F6FED;
  --cyan: #35E4E0;
  --white: #F4F8FF;
  --muted: #8CA0C7;
  --green: #3BE0A0;
  --red: #FF5C72;
  --gold: #F6C453;
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
  color: var(--white);
  background: radial-gradient(circle at 20% 0%, #12204a 0%, var(--navy) 55%);
  min-height: 100%;
  width: 100%;
  position: relative;
  overflow: hidden;
  border-radius: 18px;
  isolation: isolate;
}
.sh-root * { box-sizing: border-box; }
.sh-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }

.sh-glow-a {
  position:absolute; width:520px; height:520px; border-radius:50%;
  background:radial-gradient(circle, rgba(53,228,224,0.16), transparent 70%);
  top:-180px; right:-120px; pointer-events:none;
  animation: sh-aurora-a 9s ease-in-out infinite;
}
.sh-glow-b {
  position:absolute; width:420px; height:420px; border-radius:50%;
  background:radial-gradient(circle, rgba(47,111,237,0.18), transparent 70%);
  bottom:-140px; left:-100px; pointer-events:none;
  animation: sh-aurora-b 11s ease-in-out infinite;
}
@keyframes sh-aurora-a { 0%,100% { transform: translate(0,0) scale(1); opacity: 0.9; } 50% { transform: translate(-24px,18px) scale(1.12); opacity: 1; } }
@keyframes sh-aurora-b { 0%,100% { transform: translate(0,0) scale(1); opacity: 0.85; } 50% { transform: translate(20px,-16px) scale(1.1); opacity: 1; } }

.sh-stars { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
.sh-star {
  position:absolute; border-radius:50%; background:#EAF3FF;
  box-shadow: 0 0 6px rgba(200,225,255,0.9);
  animation: sh-twinkle ease-in-out infinite;
}
@keyframes sh-twinkle { 0%,100% { opacity: 0.15; } 50% { opacity: 0.95; } }

.sh-mote {
  position:absolute; width:4px; height:4px; border-radius:50%;
  background: radial-gradient(circle, rgba(140,220,255,0.9), rgba(140,220,255,0));
  animation: sh-mote-rise ease-in-out infinite;
  pointer-events:none;
}
@keyframes sh-mote-rise {
  0% { transform: translateY(0) scale(0.6); opacity: 0; }
  15% { opacity: 0.8; }
  85% { opacity: 0.5; }
  100% { transform: translateY(-46px) scale(1); opacity: 0; }
}

.sh-star-icon { display:inline-block; animation: sh-star-pulse 2.4s ease-in-out infinite; filter: drop-shadow(0 0 4px rgba(246,196,83,0.7)); }
@keyframes sh-star-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }

.sh-glass {
  background: linear-gradient(160deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 18px;
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12);
  position: relative;
}

.sh-btn {
  font-family: 'Sora', sans-serif;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: 0.02em;
  padding: 13px 26px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  color: var(--white);
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.sh-btn:hover { background: rgba(255,255,255,0.11); transform: translateY(-1px); }
.sh-btn:active { transform: translateY(0px); }
.sh-btn:focus-visible { outline: 2px solid var(--cyan); outline-offset: 2px; }

.sh-btn-primary {
  background: linear-gradient(135deg, var(--blue), var(--cyan));
  border: none;
  color: #04101f;
  box-shadow: 0 10px 30px rgba(53,228,224,0.25);
}
.sh-btn-primary:hover { box-shadow: 0 14px 36px rgba(53,228,224,0.38); }

.sh-btn-danger { border-color: rgba(255,92,114,0.4); }
.sh-btn-danger:hover { background: rgba(255,92,114,0.14); }

.sh-eyebrow {
  font-family: 'Sora', sans-serif;
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--cyan);
}

.sh-scene { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; padding: 32px; }

.sh-campus {
  position: absolute;
  inset: 60px;
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 30% 0%, rgba(80,110,180,0.16), transparent 60%),
    linear-gradient(175deg, #182848 0%, #0A1226 65%, #060A17 100%);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: inset 0 0 90px rgba(0,0,0,0.55);
  transition: transform 0.55s cubic-bezier(.2,.7,.3,1), filter 0.55s ease;
}
.sh-campus-focus { transform: scale(1.035); filter: blur(5px) brightness(0.5) saturate(0.85); }

.sh-sky-glow { position:absolute; top:-40%; left:10%; width:60%; height:80%; background: radial-gradient(ellipse, rgba(120,160,255,0.10), transparent 70%); pointer-events:none; }

.sh-zone { position:absolute; z-index: 2; }
.sh-zone-ground {
  position:absolute; inset:0; border-radius:16px;
  box-shadow: inset 0 0 32px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.05);
}
.sh-zone-tag {
  position:absolute; bottom:6px; left:8px;
  font-family:'Sora', sans-serif; font-size: 9.5px; font-weight:600;
  letter-spacing: 0.05em; text-transform: uppercase;
  white-space: nowrap;
  color: var(--white); background: rgba(6,10,20,0.68);
  border: 1px solid rgba(255,255,255,0.14);
  padding: 3px 9px; border-radius: 999px;
  backdrop-filter: blur(4px);
  z-index: 3;
}

.sh-npc-wrap { position:absolute; transform: translate(-50%, -50%); }
.sh-npc-inner { position:relative; animation: sh-bob 2.4s ease-in-out infinite; }
.sh-npc-inner.sh-npc-alert { filter: drop-shadow(0 0 12px rgba(53,228,224,0.85)); }

.sh-spotlight {
  position:absolute; left:50%; bottom:-6px; transform: translateX(-50%);
  width: 64px; height: 20px; border-radius: 50%;
  background: radial-gradient(ellipse, rgba(53,228,224,0.55), rgba(53,228,224,0) 72%);
  opacity: 0; transition: opacity 0.25s ease;
  animation: sh-ring-pulse 1.6s ease-in-out infinite;
}
.sh-spotlight.sh-spotlight-on { opacity: 1; }
@keyframes sh-ring-pulse { 0%,100% { transform: translateX(-50%) scale(0.9); } 50% { transform: translateX(-50%) scale(1.15); } }

.sh-interact-chip {
  position:absolute; top:-30px; left:50%; transform:translateX(-50%);
  font-family:'Sora',sans-serif; font-size: 10px; font-weight:700;
  background: linear-gradient(135deg, var(--blue), var(--cyan));
  color:#04101f; padding:3px 9px; border-radius:8px; white-space:nowrap;
  box-shadow: 0 6px 16px rgba(53,228,224,0.4);
}

@keyframes sh-pop { from { opacity:0; transform: translateY(6px) scale(0.97);} to {opacity:1; transform: translateY(0) scale(1);} }
.sh-pop { animation: sh-pop 0.22s ease; }

@keyframes sh-cine-in {
  from { opacity:0; transform: perspective(900px) rotateX(6deg) scale(0.92); }
  to { opacity:1; transform: perspective(900px) rotateX(0deg) scale(1); }
}
.sh-cine-in { animation: sh-cine-in 0.38s cubic-bezier(.2,.7,.3,1); }

.sh-letterbox {
  position:absolute; left:0; right:0; height:0; background:#02040a;
  opacity:0; transition: height 0.4s ease, opacity 0.4s ease; z-index: 35; pointer-events:none;
}
.sh-letterbox-on { height: 34px; opacity: 1; }
.sh-letterbox-top { top:0; }
.sh-letterbox-bottom { bottom:0; }

@keyframes sh-bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-5px);} }

@keyframes sh-walkL { 0%,100% { transform: rotate(20deg);} 50% { transform: rotate(-20deg);} }
@keyframes sh-walkR { 0%,100% { transform: rotate(-20deg);} 50% { transform: rotate(20deg);} }
.sh-leg-l { transform-origin: 14px 44px; animation: sh-walkL 0.46s ease-in-out infinite; }
.sh-leg-r { transform-origin: 26px 44px; animation: sh-walkR 0.46s ease-in-out infinite; }
.sh-leg-still { transform-origin: 14px 44px; }

.sh-hero {
  position:absolute;
  width: 36px; height: 56px;
  transform: translate(-50%, -78%);
  z-index: 6;
}
.sh-hero-inner { position:relative; }
.sh-hero-inner.sh-hero-outline svg { filter: drop-shadow(0 0 3px rgba(53,228,224,0.6)) drop-shadow(0 3px 6px rgba(0,0,0,0.4)); }
@keyframes sh-walk-bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-2px);} }
.sh-hero-inner.sh-hero-walking { animation: sh-walk-bob 0.46s ease-in-out infinite; }
.sh-hero-glow {
  position:absolute; left:50%; bottom:-3px; transform:translateX(-50%);
  width: 30px; height: 10px; border-radius: 50%;
  background: radial-gradient(ellipse, rgba(53,228,224,0.4), rgba(53,228,224,0) 75%);
  z-index: 0;
}
.sh-hero-tag {
  position:absolute; top:-16px; left:50%; transform:translateX(-50%);
  font-family:'Sora',sans-serif; font-size: 8px; font-weight: 800; letter-spacing: 0.04em;
  background: linear-gradient(135deg, var(--blue), var(--cyan));
  color:#04101f; padding: 2px 5px; border-radius: 6px;
  box-shadow: 0 4px 10px rgba(53,228,224,0.35);
}

.sh-progress-track { width:100%; height:8px; border-radius:99px; background:rgba(255,255,255,0.09); overflow:hidden; }
.sh-progress-fill { height:100%; border-radius:99px; transition: width 0.35s ease; position:relative; overflow:hidden; }
.sh-progress-fill::after {
  content:""; position:absolute; inset:0;
  background: linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.55) 45%, transparent 70%);
  background-size: 220% 100%;
  animation: sh-shimmer 2.6s linear infinite;
}
@keyframes sh-shimmer { 0% { background-position: 140% 0; } 100% { background-position: -60% 0; } }

.sh-badge-locked { opacity: 0.35; filter: grayscale(1); }

.sh-prop { position:absolute; transform: translate(-50%, -50%); z-index: 2; }
.sh-tree {
  width: 30px; height: 30px; border-radius: 50% 50% 45% 55%;
  background: radial-gradient(circle at 35% 30%, #2E7A62, #163A2E);
  box-shadow: 0 8px 14px rgba(0,0,0,0.35);
}
.sh-tree::after {
  content: ""; position:absolute; bottom:-9px; left:50%; transform: translateX(-50%);
  width: 4px; height: 11px; background: #4A3826; border-radius: 2px;
}
.sh-bench {
  width: 30px; height: 9px; border-radius: 3px;
  background: linear-gradient(180deg, #2E3A5C, #1A233E);
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
}

.sh-walker { position:absolute; z-index: 2; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
@keyframes sh-path-a { 0% { left: 45%; top: 47%; } 100% { left: 15%; top: 50%; } }
@keyframes sh-path-b { 0% { left: 50%; top: 45%; } 100% { left: 78%; top: 21%; } }
@keyframes sh-path-c { 0% { left: 44%; top: 55%; } 100% { left: 20%; top: 77%; } }
.sh-walker-a { animation-name: sh-path-a; }
.sh-walker-b { animation-name: sh-path-b; }
.sh-walker-c { animation-name: sh-path-c; }

.sh-sitter { position:absolute; transform: translate(-50%, -50%); z-index: 2; }
.sh-sitter-inner { animation: sh-bob 3.2s ease-in-out infinite; transform: scaleY(0.86); transform-origin: bottom center; }

.sh-ambient-paused, .sh-ambient-paused * { animation-play-state: paused !important; }

.sh-warn-pulse {
  position:absolute; top:-18px; left:50%; transform:translateX(-50%);
  width: 16px; height: 16px; border-radius: 50%;
  display:flex; align-items:center; justify-content:center;
  font-family:'Sora',sans-serif; font-size: 10px; font-weight:700;
  background: rgba(30,20,8,0.5); color: var(--gold);
  border: 1px solid rgba(246,196,83,0.4);
  animation: sh-warn-fade 1.8s ease-in-out infinite;
}
@keyframes sh-warn-fade { 0%,100% { opacity: 0.35; transform: translateX(-50%) scale(0.92); } 50% { opacity: 0.9; transform: translateX(-50%) scale(1.05); } }

.sh-campus-approach { transform: scale(1.012); filter: brightness(1.03); }

.sh-points-hint {
  margin-top: 16px; text-align: right; font-family:'Sora',sans-serif;
  font-size: 11px; letter-spacing: 0.06em; color: var(--gold); opacity: 0.85;
}
`;

// ---------------------------------------------------------------------------
// SMALL COMPONENTS
// ---------------------------------------------------------------------------

function Meter({ value, color }) {
  return (
    <div className="sh-progress-track">
      <div className="sh-progress-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

function useBeep(soundOn) {
  const ctxRef = useRef(null);
  return useCallback(
    (kind) => {
      if (!soundOn) return;
      try {
        if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = ctxRef.current;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        const now = ctx.currentTime;
        if (kind === "correct") {
          o.frequency.setValueAtTime(520, now);
          o.frequency.exponentialRampToValueAtTime(880, now + 0.15);
        } else if (kind === "wrong") {
          o.frequency.setValueAtTime(300, now);
          o.frequency.exponentialRampToValueAtTime(120, now + 0.3);
        } else if (kind === "click") {
          o.frequency.setValueAtTime(700, now);
        } else if (kind === "achievement") {
          o.frequency.setValueAtTime(660, now);
          o.frequency.exponentialRampToValueAtTime(990, now + 0.2);
        }
        g.gain.setValueAtTime(0.06, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        o.start(now);
        o.stop(now + 0.36);
      } catch (e) {
        /* audio unsupported — ignore silently */
      }
    },
    [soundOn]
  );
}

// ---------------------------------------------------------------------------
// MAIN APP
// ---------------------------------------------------------------------------

export default function SafeHeroGame({ onBack }) {
  const [screen, setScreen] = useState("landing");
  const [soundOn, setSoundOn] = useState(true);
  const beep = useBeep(soundOn);

  // game state
  const [pos, setPos] = useState({ x: 11, y: 50 }); // percent within campus
  const [completed, setCompleted] = useState([]); // situation ids done correctly
  const [nearId, setNearId] = useState(null);
  const [activeSituation, setActiveSituation] = useState(null);
  const [result, setResult] = useState(null); // { correct, msg, gainedPoints }
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [safety, setSafety] = useState(50);
  const [achievements, setAchievements] = useState({});
  const [unlockToast, setUnlockToast] = useState(null);
  const [gameOverInfo, setGameOverInfo] = useState(null);
  const [stageToast, setStageToast] = useState(null);
  const [quote, setQuote] = useState(null);
  const [heroMoving, setHeroMoving] = useState(false);
  const [heroFacing, setHeroFacing] = useState(1);

  const keys = useRef({});
  const campusRef = useRef(null);
  const rafRef = useRef(null);
  const posRef = useRef(pos);
  posRef.current = pos;

  const remaining = SITUATIONS.filter((s) => !completed.includes(s.id));
  const currentStage = remaining.length ? remaining[0].stage : 3;

  // ---- keyboard movement -----------------------------------------------
  useEffect(() => {
    if (screen !== "playing" || activeSituation) return;
    const down = (e) => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) {
        keys.current[k] = true;
        e.preventDefault();
      }
      if (k === "e") {
        if (nearId) openSituation(nearId);
      }
    };
    const up = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, activeSituation, nearId]);

  useEffect(() => {
    if (screen !== "playing" || activeSituation) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const step = () => {
      let { x, y } = posRef.current;
      const k = keys.current;
      let dx = 0,
        dy = 0;
      if (k["arrowup"] || k["w"]) dy -= 1;
      if (k["arrowdown"] || k["s"]) dy += 1;
      if (k["arrowleft"] || k["a"]) dx -= 1;
      if (k["arrowright"] || k["d"]) dx += 1;
      const rawDx = dx,
        rawDy = dy;
      const moving = rawDx !== 0 || rawDy !== 0;
      if (moving) {
        const len = Math.sqrt(rawDx * rawDx + rawDy * rawDy);
        dx = (rawDx / len) * MOVE_SPEED;
        dy = (rawDy / len) * MOVE_SPEED;
        const nx = Math.min(97, Math.max(3, x + (dx / CAMPUS_W) * 100));
        const ny = Math.min(95, Math.max(6, y + (dy / CAMPUS_H) * 100));
        // slide collision: try each axis independently so the player glides
        // along a building edge instead of sticking
        if (!isBlocked(nx, y)) x = nx;
        if (!isBlocked(x, ny)) y = ny;
        const next = { x, y };
        posRef.current = next;
        setPos(next);
      }
      setHeroMoving((prev) => (prev !== moving ? moving : prev));
      if (rawDx !== 0) {
        const facing = rawDx > 0 ? 1 : -1;
        setHeroFacing((prev) => (prev !== facing ? facing : prev));
      }
      // proximity check
      let closest = null;
      let closestDist = Infinity;
      remaining.forEach((s) => {
        const px = (posRef.current.x / 100) * CAMPUS_W;
        const py = (posRef.current.y / 100) * CAMPUS_H;
        const sx = (s.x / 100) * CAMPUS_W;
        const sy = (s.y / 100) * CAMPUS_H;
        const d = Math.hypot(px - sx, py - sy);
        if (d < INTERACT_RADIUS && d < closestDist) {
          closest = s.id;
          closestDist = d;
        }
      });
      setNearId((prev) => (prev !== closest ? closest : prev));
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, activeSituation, remaining.length]);

  // ---- helpers -----------------------------------------------------------

  function openSituation(id) {
    const sit = SITUATIONS.find((s) => s.id === id);
    if (!sit) return;
    beep("click");
    setActiveSituation(sit);
  }

  function unlock(id) {
    setAchievements((prev) => {
      if (prev[id]) return prev;
      beep("achievement");
      setUnlockToast(id);
      setTimeout(() => setUnlockToast(null), 2600);
      return { ...prev, [id]: true };
    });
  }

  function checkAchievements(newCompleted, newCorrectCount, tagCounts) {
    if (newCompleted.length >= 1) unlock("firstStep");
    const safeLike = SITUATIONS.filter(
      (s) => newCompleted.includes(s.id) && (s.category === "safe" || s.category === "ambiguous")
    ).length;
    if (safeLike >= 4) unlock("observer");
    if (newCorrectCount >= 5) unlock("smartDecision");
    if ((tagCounts.support || 0) >= 3) unlock("supporter");
    const raggingTotal = SITUATIONS.filter((s) => (s.tags || []).includes("ragging")).length;
    const raggingDone = SITUATIONS.filter((s) => (s.tags || []).includes("ragging") && newCompleted.includes(s.id)).length;
    if (raggingDone >= raggingTotal) unlock("raggingAware");
    const drugTotal = SITUATIONS.filter((s) => (s.tags || []).includes("drug")).length;
    const drugDone = SITUATIONS.filter((s) => (s.tags || []).includes("drug") && newCompleted.includes(s.id)).length;
    if (drugDone >= drugTotal) unlock("drugAware");
    if (newCompleted.length >= SITUATIONS.length) unlock("safeHero");
  }

  const tagCountsRef = useRef({});

  function chooseOption(option) {
    const sit = activeSituation;
    if (!sit) return;
    if (option.correct) {
      beep("correct");
      const gained = 10;
      const newCompleted = [...completed, sit.id];
      const newCorrect = correctCount + 1;
      const newStreak = streak + 1;
      const newScore = score + gained + (newStreak > 0 && newStreak % 4 === 0 ? 20 : 0);
      const bonus = newStreak > 0 && newStreak % 4 === 0;
      (sit.tags || []).forEach((t) => {
        tagCountsRef.current[t] = (tagCountsRef.current[t] || 0) + 1;
      });
      setCompleted(newCompleted);
      setCorrectCount(newCorrect);
      setStreak(newStreak);
      setScore(newScore);
      setSafety((s) => Math.min(100, s + 6));
      setResult({ correct: true, msg: sit.correctMsg, gained: gained + (bonus ? 20 : 0), bonus });
      checkAchievements(newCompleted, newCorrect, tagCountsRef.current);

      // stage transition toast
      const finishedStage = sit.stage;
      const stageItems = SITUATIONS.filter((s) => s.stage === finishedStage);
      const stageDoneNow = stageItems.every((s) => newCompleted.includes(s.id));
      if (stageDoneNow && finishedStage < 3) {
        setTimeout(() => {
          setStageToast(finishedStage + 1);
          setTimeout(() => setStageToast(null), 2200);
        }, 900);
      }
      if (Math.random() < 0.5) {
        setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
      } else {
        setQuote(null);
      }
    } else {
      beep("wrong");
      setStreak(0);
      setResult({ correct: false, msg: sit.wrongMsg });
    }
  }

  function closeResult() {
    const wasWrong = result && !result.correct;
    const finishedAll = completed.length >= SITUATIONS.length;
    setActiveSituation(null);
    if (wasWrong) {
      setGameOverInfo({
        score,
        completedCount: completed.length,
        correctCount,
      });
      setScreen("gameover");
    } else if (finishedAll) {
      setScreen("complete");
    }
    setResult(null);
  }

  function resetGame() {
    setPos({ x: 11, y: 50 });
    setCompleted([]);
    setNearId(null);
    setActiveSituation(null);
    setResult(null);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setSafety(50);
    setGameOverInfo(null);
    setQuote(null);
    tagCountsRef.current = {};
    posRef.current = { x: 11, y: 50 };
    setScreen("playing");
  }

  // -------------------------------------------------------------------------
  // RENDER — SCREENS
  // -------------------------------------------------------------------------

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        minHeight: 480,
        background: "#03060f",
        boxSizing: "border-box",
      }}
    >
      <div className="sh-root" style={{ width: "100%", height: "100%", borderRadius: 0 }}>
        <style>{CSS}</style>
        <div className="sh-stars">
          {STAR_FIELD.map((s, i) => (
            <div
              key={i}
              className="sh-star"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.s,
                height: s.s,
                animationDuration: s.d,
                animationDelay: `${(i % 7) * 0.4}s`,
              }}
            />
          ))}
        </div>
        <div className="sh-glow-a" />
        <div className="sh-glow-b" />

      {screen === "landing" && (
        <LandingScreen
          onStart={() => {
            resetGame();
          }}
          onHowTo={() => setScreen("howto")}
          onAchievements={() => setScreen("achievements")}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
          onBack={onBack}
        />
      )}

      {screen === "howto" && <HowToScreen onBack={() => setScreen("landing")} />}

      {screen === "achievements" && (
        <AchievementsScreen achievements={achievements} onBack={() => setScreen("landing")} />
      )}

      {screen === "playing" && (
        <PlayScreen
          pos={pos}
          remaining={remaining}
          completed={completed}
          nearId={nearId}
          onInteract={() => nearId && openSituation(nearId)}
          score={score}
          streak={streak}
          safety={safety}
          currentStage={currentStage}
          totalDone={completed.length}
          total={SITUATIONS.length}
          activeSituation={activeSituation}
          onChoose={chooseOption}
          result={result}
          onCloseResult={closeResult}
          unlockToast={unlockToast}
          stageToast={stageToast}
          quote={quote}
          heroMoving={heroMoving}
          heroFacing={heroFacing}
        />
      )}

      {screen === "gameover" && (
        <GameOverScreen info={gameOverInfo} onRetry={resetGame} onMenu={() => setScreen("landing")} />
      )}

      {screen === "complete" && (
        <CompleteScreen
          score={score}
          correctCount={correctCount}
          total={SITUATIONS.length}
          onPlayAgain={resetGame}
          onMenu={() => setScreen("landing")}
        />
      )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// LANDING
// ---------------------------------------------------------------------------

function LandingScreen({ onStart, onHowTo, onAchievements, soundOn, setSoundOn, onBack }) {
  return (
    <div className="sh-scene">
      <div style={{ position: "absolute", top: 22, right: 22, display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>SOUND</span>
        <button
          className="sh-btn"
          style={{ padding: "6px 14px", fontSize: 12 }}
          onClick={() => setSoundOn((v) => !v)}
        >
          {soundOn ? "ON 🔊" : "OFF 🔈"}
        </button>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 18, alignItems: "center" }}>
        {["🚶", "🧑‍🎓", "🧑‍🏫", "🧃", "⚽"].map((e, i) => (
          <span key={i} style={{ fontSize: 20, opacity: 0.5 }}>
            {e}
          </span>
        ))}
      </div>

      <div style={{ fontSize: 64, marginBottom: 4 }}>🛡️</div>
      <div className="sh-eyebrow" style={{ marginBottom: 10 }}>
        Anti-Ragging &amp; Anti-Drug Awareness
      </div>
      <h1 className="sh-display" style={{ fontSize: 52, fontWeight: 800, margin: 0, letterSpacing: "-0.02em", textAlign: "center" }}>
        SAFE HERO
      </h1>
      <div className="sh-display" style={{ fontSize: 15, color: "var(--cyan)", letterSpacing: "0.15em", marginBottom: 6 }}>
        PROTECT THE CAMPUS
      </div>
      <p style={{ color: "var(--muted)", fontStyle: "italic", marginBottom: 34 }}>"See It. Think. Choose Wisely."</p>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <button className="sh-btn sh-btn-primary" onClick={onStart}>
          ▶ START GAME
        </button>
        <button className="sh-btn" onClick={onHowTo}>
          HOW TO PLAY
        </button>
        <button className="sh-btn" onClick={onAchievements}>
          🏆 ACHIEVEMENTS
        </button>
        {onBack && (
          <button className="sh-btn" onClick={onBack}>
            🔙 BACK TO MENU
          </button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HOW TO PLAY
// ---------------------------------------------------------------------------

function HowToScreen({ onBack }) {
  const steps = [
    { icon: "🕹️", text: "Explore the campus using WASD or arrow keys." },
    { icon: "👀", text: "Observe the situation you come across." },
    { icon: "🤔", text: "Decide whether action is really needed." },
    { icon: "✅", text: "Choose the safest response." },
    { icon: "💥", text: "A wrong decision ends the run." },
    { icon: "🛡️", text: "Complete every situation to become a Safe Hero." },
  ];
  return (
    <div className="sh-scene">
      <div className="sh-eyebrow" style={{ marginBottom: 8 }}>
        How To Play
      </div>
      <h2 className="sh-display" style={{ fontSize: 30, marginTop: 0, marginBottom: 24 }}>
        Observe. Think. Choose.
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 620, width: "100%" }}>
        {steps.map((s, i) => (
          <div key={i} className="sh-glass" style={{ padding: "16px 18px", display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 24 }}>{s.icon}</span>
            <span style={{ fontSize: 14, color: "var(--white)" }}>{s.text}</span>
          </div>
        ))}
      </div>
      <button className="sh-btn sh-btn-primary" style={{ marginTop: 28 }} onClick={onBack}>
        BACK TO MENU
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ACHIEVEMENTS
// ---------------------------------------------------------------------------

function AchievementsScreen({ achievements, onBack }) {
  return (
    <div className="sh-scene">
      <div className="sh-eyebrow" style={{ marginBottom: 8 }}>
        Badge Case
      </div>
      <h2 className="sh-display" style={{ fontSize: 30, marginTop: 0, marginBottom: 24 }}>
        Achievements
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 640, width: "100%", maxHeight: 320, overflowY: "auto" }}>
        {ACHIEVEMENT_DEFS.map((a) => {
          const unlocked = !!achievements[a.id];
          return (
            <div
              key={a.id}
              className={`sh-glass ${unlocked ? "" : "sh-badge-locked"}`}
              style={{ padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}
            >
              <span style={{ fontSize: 26 }}>{a.icon}</span>
              <div>
                <div className="sh-display" style={{ fontSize: 14, fontWeight: 700, color: unlocked ? "var(--gold)" : "var(--white)" }}>
                  {a.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{a.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
      <button className="sh-btn sh-btn-primary" style={{ marginTop: 24 }} onClick={onBack}>
        BACK TO MENU
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CHARACTER SPRITE — simple flat, animated student figure (no emoji)
// ---------------------------------------------------------------------------

function StudentCharacter({ accent = "#8FB6FF", pose = "idle", flip = false, scale = 1, hero = false, walking = false }) {
  const armL = pose === "gesture" ? "rotate(-32deg)" : pose === "lean" ? "rotate(8deg)" : undefined;
  const armR = pose === "lean" ? "rotate(24deg)" : pose === "gesture" ? "rotate(10deg)" : undefined;
  return (
    <svg
      viewBox="0 0 40 62"
      width={36 * scale}
      height={56 * scale}
      style={{ display: "block", transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}
    >
      {hero && (
        <path
          d="M13 21 Q2 33 9 53 L18 45 Q11 32 20 23 Z"
          fill="url(#sh-cape-grad)"
          opacity="0.9"
        />
      )}
      <defs>
        <linearGradient id="sh-cape-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#35E4E0" />
          <stop offset="100%" stopColor="#2F6FED" />
        </linearGradient>
      </defs>
      {/* legs */}
      <rect x="10" y="42" width="7" height="17" rx="3.5" fill="#1B2438" className={walking ? "sh-leg-l" : "sh-leg-still"} />
      <rect x="23" y="42" width="7" height="17" rx="3.5" fill="#222C46" className={walking ? "sh-leg-r" : "sh-leg-still"} />
      {/* torso */}
      <rect x="9" y="20" width="22" height="25" rx="9" fill={accent} />
      {hero && <circle cx="20" cy="27" r="3.6" fill="#F6C453" stroke="#04101f" strokeWidth="1.2" />}
      {/* arms */}
      <rect x="3.5" y="22" width="7" height="15.5" rx="3.5" fill={accent} opacity="0.88" transform={armL} style={{ transformOrigin: "7px 23px" }} />
      <rect x="29.5" y="22" width="7" height="15.5" rx="3.5" fill={accent} opacity="0.88" transform={armR} style={{ transformOrigin: "33px 23px" }} />
      {/* head */}
      <circle cx="20" cy="12" r="9.5" fill="#F1C9A6" />
      <path d="M10.3 10.5 Q20 -2 29.7 10.5 Q29.5 4 20 3 Q10.5 4 10.3 10.5 Z" fill="#2B2438" />
      <circle cx="16.3" cy="12.4" r="1.1" fill="#2B2438" />
      <circle cx="23.7" cy="12.4" r="1.1" fill="#2B2438" />
    </svg>
  );
}

function NPCCast({ situationId }) {
  const v = NPC_VISUALS[situationId] || { cast: 1, accents: ["#8FB6FF"], poses: ["idle"] };
  const defaultSpread = v.cast === 3 ? [-15, 0, 15] : v.cast === 2 ? [-9, 9] : [0];
  const gaps = v.gaps || (v.cast === 3 ? [0, -6, -6] : v.cast === 2 ? [0, -6] : [0]);
  const flips = v.flips || defaultSpread.map((o) => o > 0);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "flex-end" }}>
      {defaultSpread.map((offset, i) => (
        <div key={i} style={{ marginLeft: gaps[i], transform: `translateY(${offset < 0 ? 2 : 0}px)` }}>
          <StudentCharacter accent={v.accents[i] || "#8FB6FF"} pose={v.poses[i] || "idle"} flip={flips[i]} scale={0.86} />
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CAMPUS STRUCTURES — stylized 2.5D buildings replacing wireframe boxes
// ---------------------------------------------------------------------------

function ZoneEnvironment({ zone }) {
  const grounds = {
    gate: "linear-gradient(160deg, rgba(120,130,165,0.28), rgba(18,24,42,0.4))",
    tower: "linear-gradient(160deg, rgba(90,105,150,0.26), rgba(14,20,38,0.4))",
    lowblock: "linear-gradient(160deg, rgba(90,105,150,0.24), rgba(14,20,38,0.4))",
    canteen: "linear-gradient(160deg, rgba(150,110,70,0.26), rgba(30,20,14,0.38))",
    turf: "linear-gradient(160deg, rgba(52,130,104,0.30), rgba(10,28,22,0.4))",
    court: "linear-gradient(160deg, rgba(52,120,110,0.28), rgba(10,26,24,0.4))",
    library: "linear-gradient(160deg, rgba(110,95,150,0.26), rgba(20,16,36,0.4))",
    help: "linear-gradient(160deg, rgba(70,150,155,0.28), rgba(10,26,28,0.38))",
  };
  return (
    <div className="sh-zone" style={{ left: `${zone.x}%`, top: `${zone.y}%`, width: `${zone.w}%`, height: `${zone.h}%` }}>
      <div className="sh-zone-ground" style={{ background: grounds[zone.kind] }} />
      <Structure kind={zone.kind} />
      <div className="sh-zone-tag">{zone.name}</div>
    </div>
  );
}

function Structure({ kind }) {
  const wrap = { position: "absolute", left: "50%", bottom: "12%", transform: "translateX(-50%)" };
  if (kind === "gate") {
    return (
      <div style={{ ...wrap, bottom: "8%", display: "flex", alignItems: "flex-end", gap: 22 }}>
        <div style={{ width: 14, height: 62, background: "linear-gradient(180deg,#7C8BB8,#3E4A72)", borderRadius: "4px 4px 0 0" }} />
        <div style={{ position: "absolute", top: -14, left: 4, right: 4, height: 16, background: "linear-gradient(90deg,#8FA0D6,#5A6BA0)", borderRadius: 8 }} />
        <div style={{ width: 14, height: 62, background: "linear-gradient(180deg,#7C8BB8,#3E4A72)", borderRadius: "4px 4px 0 0" }} />
      </div>
    );
  }
  if (kind === "tower") {
    return (
      <div style={{ ...wrap, bottom: "6%", width: "62%" }}>
        <div style={{ clipPath: "polygon(0% 100%, 50% 0%, 100% 100%)", height: 18, background: "#4A5A8A", margin: "0 8%" }} />
        <div style={{ height: 92, background: "linear-gradient(180deg,#3C4A78,#232E52)", borderRadius: 4, boxShadow: "0 10px 22px rgba(0,0,0,0.4)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 5, padding: 10 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ aspectRatio: "1", background: i % 3 === 0 ? "#F6C453" : "#7FD4E8", opacity: 0.85, borderRadius: 2 }} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (kind === "lowblock") {
    return (
      <div style={{ ...wrap, bottom: "10%", width: "78%", height: 58, background: "linear-gradient(180deg,#3C4A78,#232E52)", borderRadius: "10px 10px 4px 4px", boxShadow: "0 10px 20px rgba(0,0,0,0.4)", display: "flex", alignItems: "flex-end", justifyContent: "space-evenly", padding: "0 6px 6px" }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} style={{ width: 16, height: 30, background: "#0E1730", borderRadius: "6px 6px 0 0", border: "1px solid rgba(255,255,255,0.08)" }} />
        ))}
      </div>
    );
  }
  if (kind === "canteen") {
    return (
      <div style={{ ...wrap, bottom: "10%", width: "70%" }}>
        <div style={{ height: 14, borderRadius: "8px 8px 0 0", background: "repeating-linear-gradient(90deg, #E86A6A 0 10px, #F4F0E6 10px 20px)" }} />
        <div style={{ height: 46, background: "linear-gradient(180deg,#6E5238,#42301F)", borderRadius: "0 0 6px 6px", boxShadow: "0 10px 18px rgba(0,0,0,0.4)" }} />
        <div style={{ position: "absolute", bottom: -8, left: "20%", width: 10, height: 18, background: "#8A6A48" }} />
        <div style={{ position: "absolute", bottom: 8, left: "12%", width: 26, height: 8, borderRadius: 4, background: "rgba(0,0,0,0.25)" }} />
      </div>
    );
  }
  if (kind === "library") {
    return (
      <div style={{ ...wrap, bottom: "8%", width: "70%" }}>
        <div style={{ clipPath: "polygon(0% 100%, 50% 0%, 100% 100%)", height: 16, background: "#8477B8", margin: "0 6%" }} />
        <div style={{ height: 24, background: "linear-gradient(180deg,#3C3260,#241C42)", borderRadius: "2px 2px 0 0" }} />
        <div style={{ display: "flex", justifyContent: "space-evenly", height: 30, background: "#1C1638" }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ width: 6, background: "#C9BFE8", opacity: 0.8 }} />
          ))}
        </div>
      </div>
    );
  }
  if (kind === "help") {
    return (
      <div style={{ ...wrap, bottom: "10%", width: "56%" }}>
        <div style={{ height: 44, background: "linear-gradient(180deg,#2E6E72,#173B3E)", borderRadius: "8px 8px 4px 4px", boxShadow: "0 0 22px rgba(80,200,200,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative", width: 16, height: 16 }}>
            <div style={{ position: "absolute", left: 6, top: 0, width: 4, height: 16, background: "#F4F8FF", borderRadius: 2 }} />
            <div style={{ position: "absolute", top: 6, left: 0, width: 16, height: 4, background: "#F4F8FF", borderRadius: 2 }} />
          </div>
        </div>
      </div>
    );
  }
  if (kind === "turf") {
    return (
      <div style={wrap}>
        <div style={{ width: 60, height: 60, borderRadius: "50% 50% 45% 55%", background: "linear-gradient(160deg,#3E8F6E,#245842)", boxShadow: "0 10px 18px rgba(0,0,0,0.3)" }} />
        <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", width: 6, height: 20, background: "#6E5238" }} />
      </div>
    );
  }
  if (kind === "court") {
    return (
      <div style={{ ...wrap, bottom: "6%", width: "76%", height: 6, background: "rgba(255,255,255,0.35)", borderRadius: 3 }}>
        <div style={{ position: "absolute", top: -30, left: "50%", transform: "translateX(-50%)", width: 60, height: 60, border: "2px solid rgba(255,255,255,0.28)", borderRadius: "50%" }} />
      </div>
    );
  }
  return null;
}

// ---------------------------------------------------------------------------
// PLAY SCREEN
// ---------------------------------------------------------------------------

function PlayScreen({
  pos,
  remaining,
  completed,
  nearId,
  onInteract,
  score,
  streak,
  safety,
  currentStage,
  totalDone,
  total,
  activeSituation,
  onChoose,
  result,
  onCloseResult,
  unlockToast,
  stageToast,
  quote,
  heroMoving,
  heroFacing,
}) {
  const inDialogue = !!activeSituation || !!result;
  return (
    <div style={{ position: "absolute", inset: 0, padding: 16 }}>
      {/* HUD */}
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 20 }}>
        <div className="sh-glass" style={{ padding: "8px 14px" }}>
          <div className="sh-display" style={{ fontSize: 13, fontWeight: 700 }}>
            SAFE HERO
          </div>
          <div style={{ fontSize: 11, color: "var(--cyan)" }}>
            Stage {currentStage} · {STAGE_NAMES[currentStage]}
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 20 }}>
        <div className="sh-glass" style={{ padding: "8px 16px", fontSize: 12, fontFamily: "'Sora',sans-serif" }}>
          {String(totalDone).padStart(2, "0")} / {String(total).padStart(2, "0")}
          {streak >= 4 && (
            <span style={{ marginLeft: 10, color: "var(--gold)" }}>SAFE STREAK ×{streak}</span>
          )}
        </div>
      </div>

      <div style={{ position: "absolute", top: 16, right: 16, zIndex: 20, textAlign: "right" }}>
        <div className="sh-glass" style={{ padding: "8px 14px", marginBottom: 6 }}>
          <span className="sh-star-icon" style={{ color: "var(--gold)" }}>⭐</span> {score}
        </div>
        <div className="sh-glass" style={{ padding: "6px 12px", width: 130 }}>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>CAMPUS SAFETY</div>
          <Meter value={safety} color="linear-gradient(90deg, var(--green), var(--cyan))" />
        </div>
      </div>

      {/* Campus */}
      <div className={`sh-campus ${inDialogue ? "sh-campus-focus" : nearId ? "sh-campus-approach" : ""}`}>
        <div className="sh-sky-glow" />
        {MOTES.map((m, i) => (
          <div key={i} className="sh-mote" style={{ left: `${m.x}%`, top: `${m.y}%`, animationDuration: m.d, animationDelay: m.delay }} />
        ))}

        {ZONES.map((z) => (
          <ZoneEnvironment key={z.id} zone={z} />
        ))}

        {GROUND_PROPS.map((p) => (
          <div key={p.id} className={`sh-prop ${p.type === "tree" ? "sh-tree" : "sh-bench"}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} />
        ))}

        {/* ambient, non-interactive campus life */}
        <div className={inDialogue ? "sh-ambient-paused" : ""}>
          {AMBIENT_WALKERS.map((w) => (
            <div
              key={w.id}
              className={`sh-walker sh-walker-${w.path}`}
              style={{ animationDuration: w.duration, animationDelay: w.delay }}
            >
              <StudentCharacter accent={w.accent} pose="idle" scale={0.66} walking />
            </div>
          ))}
          {AMBIENT_SITTERS.map((s) => (
            <div key={s.id} className="sh-sitter" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <div className="sh-sitter-inner" style={{ display: "flex" }}>
                {s.accents.map((a, i) => (
                  <div key={i} style={{ marginLeft: i === 0 ? 0 : -10 }}>
                    <StudentCharacter accent={a} pose="idle" scale={0.62} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="sh-sitter" style={{ left: `${AMBIENT_PLAYER.x}%`, top: `${AMBIENT_PLAYER.y}%` }}>
            <StudentCharacter accent="#8FE0D6" pose="gesture" scale={0.68} />
          </div>
        </div>

        {remaining.map((s) => {
          const v = NPC_VISUALS[s.id];
          const near = nearId === s.id;
          return (
            <div key={s.id} className="sh-npc-wrap" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <div className={`sh-npc-inner ${near ? "sh-npc-alert" : ""}`}>
                {near && v.cue === "tense" && <div className="sh-warn-pulse">!</div>}
                {near && <div className="sh-interact-chip">[E] INTERACT</div>}
                <NPCCast situationId={s.id} />
                <div className={`sh-spotlight ${near ? "sh-spotlight-on" : ""}`} />
              </div>
            </div>
          );
        })}

        {/* player */}
        <div className="sh-hero" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
          <div className="sh-hero-glow" />
          <div className={`sh-hero-inner sh-hero-outline ${heroMoving ? "sh-hero-walking" : ""}`}>
            <div className="sh-hero-tag">SH</div>
            <StudentCharacter accent="#F4F8FF" pose="idle" flip={heroFacing < 0} walking={heroMoving} hero scale={1} />
          </div>
        </div>
      </div>

      <div className={`sh-letterbox sh-letterbox-top ${inDialogue ? "sh-letterbox-on" : ""}`} />
      <div className={`sh-letterbox sh-letterbox-bottom ${inDialogue ? "sh-letterbox-on" : ""}`} />


      {/* bottom hint */}
      <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 20 }}>
        <div className="sh-glass" style={{ padding: "6px 16px", fontSize: 12, color: "var(--muted)" }}>
          WASD / Arrows to move
          {nearId && (
            <>
              {" · "}
              <span
                style={{ color: "var(--cyan)", cursor: "pointer", fontWeight: 700 }}
                onClick={onInteract}
              >
                [E] Interact
              </span>
            </>
          )}
        </div>
      </div>

      {/* toasts */}
      {stageToast && (
        <div className="sh-pop" style={{ position: "absolute", top: 70, left: "50%", transform: "translateX(-50%)", zIndex: 30 }}>
          <div className="sh-glass" style={{ padding: "10px 20px", border: "1px solid var(--gold)" }}>
            <span className="sh-display" style={{ color: "var(--gold)", fontWeight: 700, fontSize: 13 }}>
              STAGE {stageToast} · {STAGE_NAMES[stageToast]}
            </span>
          </div>
        </div>
      )}

      {unlockToast && (
        <div className="sh-pop" style={{ position: "absolute", bottom: 70, right: 20, zIndex: 30 }}>
          <div className="sh-glass" style={{ padding: "10px 16px", border: "1px solid var(--gold)", display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>{ACHIEVEMENT_DEFS.find((a) => a.id === unlockToast)?.icon}</span>
            <div>
              <div style={{ fontSize: 10, color: "var(--muted)" }}>ACHIEVEMENT UNLOCKED</div>
              <div className="sh-display" style={{ fontSize: 13, fontWeight: 700, color: "var(--gold)" }}>
                {ACHIEVEMENT_DEFS.find((a) => a.id === unlockToast)?.name}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* situation card */}
      {activeSituation && !result && (
        <SituationCard situation={activeSituation} onChoose={onChoose} />
      )}

      {result && <ResultCard result={result} quote={quote} onClose={onCloseResult} />}
    </div>
  );
}

function SituationCard({ situation, onChoose }) {
  return (
    <div
      className="sh-cine-in"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(4,8,18,0.55)",
        backdropFilter: "blur(3px)",
      }}
    >
      <div className="sh-glass" style={{ width: "min(92%, 460px)", padding: 26 }}>
        <div className="sh-eyebrow" style={{ marginBottom: 4 }}>
          {situation.location}
        </div>
        <h3 className="sh-display" style={{ margin: "0 0 12px 0", fontSize: 20 }}>
          {situation.title}
        </h3>
        <p style={{ fontSize: 14, color: "var(--white)", lineHeight: 1.5, marginBottom: 18 }}>{situation.text}</p>
        <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10, fontFamily: "'Sora',sans-serif" }}>
          WHAT SHOULD YOU DO?
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {situation.options.map((opt, i) => (
            <button key={i} className="sh-btn" style={{ textAlign: "left" }} onClick={() => onChoose(opt)}>
              {opt.text}
            </button>
          ))}
        </div>
        <div className="sh-points-hint">10 SAFETY POINTS</div>
      </div>
    </div>
  );
}

function ResultCard({ result, quote, onClose }) {
  const good = result.correct;
  return (
    <div
      className="sh-cine-in"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 41,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(4,8,18,0.65)",
        backdropFilter: "blur(3px)",
      }}
    >
      <div
        className="sh-glass"
        style={{
          width: "min(92%, 440px)",
          padding: 28,
          textAlign: "center",
          border: `1px solid ${good ? "rgba(59,224,160,0.5)" : "rgba(255,92,114,0.5)"}`,
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 8 }}>{good ? "✓" : "✕"}</div>
        <div className="sh-display" style={{ fontSize: 20, fontWeight: 800, color: good ? "var(--green)" : "var(--red)", marginBottom: 10 }}>
          {good ? "SAFE DECISION" : "WRONG DECISION"}
        </div>
        <p style={{ fontSize: 14, color: "var(--white)", lineHeight: 1.5, marginBottom: good ? 8 : 20 }}>{result.msg}</p>
        {good && (
          <div style={{ color: "var(--gold)", fontFamily: "'Sora',sans-serif", fontWeight: 700, marginBottom: 18 }}>
            +{result.gained} SAFETY POINTS {result.bonus ? "· COMBO +20" : ""}
          </div>
        )}
        {good && quote && (
          <p style={{ fontSize: 12, fontStyle: "italic", color: "var(--muted)", marginBottom: 18 }}>"{quote}"</p>
        )}
        <button className="sh-btn sh-btn-primary" onClick={onClose}>
          {good ? "CONTINUE" : "SEE RESULT"}
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GAME OVER
// ---------------------------------------------------------------------------

function GameOverScreen({ info, onRetry, onMenu }) {
  return (
    <div className="sh-scene">
      <div style={{ fontSize: 48, marginBottom: 6 }}>💫</div>
      <h1 className="sh-display" style={{ fontSize: 36, color: "var(--red)", margin: "0 0 10px 0" }}>
        GAME OVER
      </h1>
      <p style={{ color: "var(--muted)", maxWidth: 420, textAlign: "center", marginBottom: 26 }}>
        Being a Safe Hero means knowing when to act — and when to leave a safe situation alone.
      </p>
      <div style={{ display: "flex", gap: 14, marginBottom: 30 }}>
        <Stat label="Score" value={info?.score ?? 0} />
        <Stat label="Situations Completed" value={info?.completedCount ?? 0} />
        <Stat label="Correct Decisions" value={info?.correctCount ?? 0} />
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        <button className="sh-btn sh-btn-primary" onClick={onRetry}>
          TRY AGAIN
        </button>
        <button className="sh-btn" onClick={onMenu}>
          MAIN MENU
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="sh-glass" style={{ padding: "14px 20px", textAlign: "center", minWidth: 110 }}>
      <div className="sh-display" style={{ fontSize: 26, fontWeight: 800, color: "var(--cyan)" }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MISSION COMPLETE
// ---------------------------------------------------------------------------

function CompleteScreen({ score, correctCount, total, onPlayAgain, onMenu }) {
  const pct = Math.round((correctCount / total) * 100);
  return (
    <div className="sh-scene">
      <div style={{ fontSize: 52, marginBottom: 6 }}>🏆</div>
      <div className="sh-eyebrow" style={{ marginBottom: 4 }}>
        Mission Complete
      </div>
      <h1 className="sh-display" style={{ fontSize: 40, fontWeight: 800, margin: "0 0 22px 0" }}>
        SAFE HERO
      </h1>
      <div style={{ display: "flex", gap: 14, marginBottom: 24, flexWrap: "wrap", justifyContent: "center" }}>
        <Stat label="Safety Score" value={`${pct}%`} />
        <Stat label="Safety Points" value={score} />
        <Stat label="Correct Decisions" value={`${correctCount}/${total}`} />
      </div>
      <p style={{ maxWidth: 420, textAlign: "center", color: "var(--muted)", fontStyle: "italic", marginBottom: 28 }}>
        "Real heroes observe. Real heroes think. Real heroes choose wisely."
      </p>
      <div style={{ display: "flex", gap: 14 }}>
        <button className="sh-btn sh-btn-primary" onClick={onPlayAgain}>
          PLAY AGAIN
        </button>
        <button className="sh-btn" onClick={onMenu}>
          MAIN MENU
        </button>
      </div>
    </div>
  );
}