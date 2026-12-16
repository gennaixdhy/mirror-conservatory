// main.js — game state for Mirror Conservatory.
// Two panels paint the same hall; the twin quietly flips eight details.
// Click either panel to mark a find. Keyboard lens: arrows + Enter, H hints.

import { SCENES } from "./scenes.js";
import {
  playFind, playMiss, playHint, playSceneClear, playTimeUp, setSoundEnabled,
} from "./audio.js";

const W = 640;
const H = 480;
const SCENE_SECONDS = 180;
const MISS_PENALTY = 5;
const COMBO_WINDOW_MS = 9000;

const el = (id) => document.getElementById(id);
const panels = [el("panel-left"), el("panel-right")];

const state = {
  sceneIndex: 0,
  found: new Set(),
  cleared: new Set(),
  score: 0,
  sceneScoreStart: 0,
  hints: 3,
  secondsLeft: SCENE_SECONDS,
  combo: 1,
  lastFindAt: 0,
  playing: false,
  sound: true,
  lens: { panel: 0, x: W / 2, y: H / 2, visible: false },
  hintIndex: -1,
  wrongMarks: [],
};

let timerId = null;

function scene() {
  return SCENES[state.sceneIndex];
}

function panelSvg(side) {
  const s = scene();
  const prefix = side === 0 ? "L" : "R";
  let overlay = "";
  for (const i of state.found) {
    const d = s.differences[i];
    const cx = side === 1 && d.x2 !== undefined ? d.x2 : d.x;
    const cy = side === 1 && d.y2 !== undefined ? d.y2 : d.y;
    overlay += `<circle class="marker-ring" cx="${cx}" cy="${cy}" r="${Math.min(d.r, 46)}"/>
      <circle class="marker-dot" cx="${cx}" cy="${cy}" r="4"/>`;
  }
  if (state.hintIndex >= 0 && !state.found.has(state.hintIndex)) {
    const d = s.differences[state.hintIndex];
    const cx = side === 1 && d.x2 !== undefined ? d.x2 : d.x;
    const cy = side === 1 && d.y2 !== undefined ? d.y2 : d.y;
    overlay += `<circle class="hint-ring" cx="${cx}" cy="${cy}" r="58"/>`;
  }
  for (const m of state.wrongMarks) {
    if (m.panel !== side) continue;
    overlay += `<path class="wrong-x" d="M${m.x - 13} ${m.y - 13} L${m.x + 13} ${m.y + 13}
      M${m.x + 13} ${m.y - 13} L${m.x - 13} ${m.y + 13}"/>`;
  }
  if (state.lens.visible && state.lens.panel === side) {
    const { x, y } = state.lens;
    overlay += `<circle class="lens" cx="${x}" cy="${y}" r="34"/>
      <path d="M${x - 46} ${y} H${x - 14} M${x + 14} ${y} H${x + 46}
             M${x} ${y - 46} V${y - 14} M${x} ${y + 14} V${y + 46}"
        stroke="rgba(255,255,255,0.85)" stroke-width="2.5"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img"
    aria-label="${s.name}, ${side === 0 ? "original" : "twin"}">${s.paint(prefix, side === 1)}${overlay}</svg>`;
}

function renderPanels() {
  panels[0].innerHTML = panelSvg(0);
  panels[1].innerHTML = panelSvg(1);
}

function formatClock(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function renderHud() {
  const total = scene().differences.length;
  el("remaining").textContent = String(total - state.found.size);
  el("found-count").textContent = `${state.found.size} / ${total}`;
  el("clock").textContent = formatClock(Math.max(0, state.secondsLeft));
  el("clock").parentElement.classList.toggle("urgent", state.secondsLeft <= 30 && state.playing);
  el("score").textContent = String(state.score);
  el("combo").textContent = `×${state.combo}`;
  el("hints-left").textContent = `(${state.hints})`;
  el("hint").disabled = !state.playing || state.hints <= 0;
  el("scene-name-left").textContent = scene().name;
  el("scene-name-right").textContent = scene().name;
  const pips = el("pips");
  pips.innerHTML = "";
  scene().differences.forEach((d, i) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.found.has(i) ? " found" : "");
    pip.textContent = "✓";
    pip.title = state.found.has(i) ? d.label : "Still hiding";
    pips.appendChild(pip);
  });
  renderTabs();
}

function renderTabs() {
  const nav = el("scene-tabs");
  nav.innerHTML = "";
  SCENES.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const unlocked = i === 0 || state.cleared.has(i - 1) || state.cleared.has(i);
    btn.disabled = !unlocked;
    btn.className = (i === state.sceneIndex ? "active " : "") + (state.cleared.has(i) ? "done" : "");
    btn.textContent = `${i + 1}. ${s.name}${state.cleared.has(i) ? " ✓" : unlocked ? "" : " 🔒"}`;
    btn.addEventListener("click", () => startScene(i, true));
    nav.appendChild(btn);
  });
}

function say(text) {
  el("message").textContent = text;
}

function stopTimer() {
  if (timerId !== null) clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    if (!state.playing) return;
    state.secondsLeft -= 1;
    if (Date.now() - state.lastFindAt > COMBO_WINDOW_MS && state.combo > 1) {
      state.combo = 1;
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      timeUp();
    }
    renderHud();
  }, 1000);
}

function hideBanner() {
  el("banner").hidden = true;
}

function showBanner(title, text, buttonText, onClick) {
  el("banner-title").textContent = title;
  el("banner-text").textContent = text;
  const btn = el("banner-button");
  btn.textContent = buttonText;
  btn.onclick = onClick;
  el("banner").hidden = false;
}

function startScene(index, keepScore) {
  state.sceneIndex = index;
  state.found = new Set();
  state.hints = 3;
  state.secondsLeft = SCENE_SECONDS;
  state.combo = 1;
  state.lastFindAt = 0;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.lens.visible = false;
  if (!keepScore) state.score = 0;
  state.sceneScoreStart = state.score;
  state.playing = true;
  hideBanner();
  say(`${scene().blurb} Eight differences are hiding — ${scene().differences.length} to find.`);
  renderPanels();
  renderHud();
  startTimer();
}

function distanceToDifference(d, x, y) {
  const d1 = Math.hypot(x - d.x, y - d.y);
  if (d.x2 === undefined) return d1;
  return Math.min(d1, Math.hypot(x - d.x2, y - d.y2));
}

function guess(panelIndex, x, y) {
  if (!state.playing) return;
  const diffs = scene().differences;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = distanceToDifference(d, x, y);
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  });
  if (best >= 0 && bestDist <= diffs[best].r) {
    const now = Date.now();
    state.combo = now - state.lastFindAt <= COMBO_WINDOW_MS ? Math.min(state.combo + 1, 8) : 1;
    state.lastFindAt = now;
    state.found.add(best);
    if (state.hintIndex === best) state.hintIndex = -1;
    const points = 100 * state.combo;
    state.score += points;
    playFind(state.combo - 1);
    const left = diffs.length - state.found.size;
    say(left > 0
      ? `${diffs[best].label}. +${points} — ${left} still hiding.`
      : `${diffs[best].label}. That was the last one!`);
    renderPanels();
    renderHud();
    if (left === 0) sceneClear();
    return;
  }
  state.combo = 1;
  state.secondsLeft = Math.max(0, state.secondsLeft - MISS_PENALTY);
  state.wrongMarks.push({ panel: panelIndex, x, y });
  playMiss();
  say(`Not there — the halls agree on that spot. −${MISS_PENALTY} seconds.`);
  const stage = el("stage");
  stage.classList.remove("shake");
  void stage.offsetWidth;
  stage.classList.add("shake");
  renderPanels();
  renderHud();
  setTimeout(() => {
    state.wrongMarks = state.wrongMarks.filter((m) => !(m.panel === panelIndex && m.x === x && m.y === y));
    renderPanels();
  }, 900);
  if (state.secondsLeft <= 0) timeUp();
}

function sceneClear() {
  state.playing = false;
  stopTimer();
  state.cleared.add(state.sceneIndex);
  const bonus = state.secondsLeft * 5;
  state.score += bonus;
  playSceneClear();
  renderHud();
  const isLast = state.sceneIndex === SCENES.length - 1;
  if (isLast) {
    showBanner(
      "Every hall restored ✦",
      `All ${SCENES.length} scenes cleared. Final score ${state.score}, ` +
        `including a ${bonus}-point time bonus on the last hall.`,
      "Play again from the Glasshouse",
      () => { state.cleared.clear(); startScene(0, false); },
    );
  } else {
    showBanner(
      `${scene().name} cleared ✦`,
      `Eight for eight, with ${formatClock(state.secondsLeft)} to spare ` +
        `(+${bonus} time bonus). Score so far: ${state.score}.`,
      `Enter ${SCENES[state.sceneIndex + 1].name}`,
      () => startScene(state.sceneIndex + 1, true),
    );
  }
}

function timeUp() {
  if (!state.playing) return;
  state.playing = false;
  stopTimer();
  playTimeUp();
  const left = scene().differences.length - state.found.size;
  renderHud();
  showBanner(
    "The light fades…",
    `${left} difference${left === 1 ? "" : "s"} still hiding in ${scene().name}. ` +
      "The hall resets, but your earlier halls stay cleared.",
    "Try this hall again",
    () => { state.score = state.sceneScoreStart; startScene(state.sceneIndex, true); },
  );
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const remaining = scene().differences
    .map((d, i) => i)
    .filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  state.hints -= 1;
  state.hintIndex = remaining[Math.floor(Math.random() * remaining.length)];
  state.score = Math.max(state.sceneScoreStart, state.score - 50);
  playHint();
  say("A rose ring circles one hiding place — in both panels. (−50 points)");
  renderPanels();
  renderHud();
  setTimeout(() => {
    state.hintIndex = -1;
    renderPanels();
  }, 2600);
}

function panelPoint(event, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

panels.forEach((panel, i) => {
  panel.addEventListener("click", (event) => {
    const { x, y } = panelPoint(event, panel);
    guess(i, x, y);
  });
  panel.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 42 : 16;
    const lens = state.lens;
    lens.panel = i;
    let handled = true;
    if (event.key === "ArrowLeft") lens.x = Math.max(0, lens.x - step);
    else if (event.key === "ArrowRight") lens.x = Math.min(W, lens.x + step);
    else if (event.key === "ArrowUp") lens.y = Math.max(0, lens.y - step);
    else if (event.key === "ArrowDown") lens.y = Math.min(H, lens.y + step);
    else if (event.key === "Enter" || event.key === " ") {
      if (lens.visible) guess(i, lens.x, lens.y);
    } else if (event.key === "h" || event.key === "H") useHint();
    else handled = false;
    if (handled) {
      event.preventDefault();
      lens.visible = true;
      renderPanels();
    }
  });
  panel.addEventListener("focus", () => {
    state.lens.panel = i;
    state.lens.visible = true;
    renderPanels();
  });
  panel.addEventListener("blur", () => {
    state.lens.visible = false;
    renderPanels();
  });
});

el("hint").addEventListener("click", useHint);
el("restart").addEventListener("click", () => {
  state.score = state.sceneScoreStart;
  startScene(state.sceneIndex, true);
});
el("sound").addEventListener("click", () => {
  state.sound = !state.sound;
  setSoundEnabled(state.sound);
  el("sound").textContent = state.sound ? "Sound on" : "Sound off";
  el("sound").setAttribute("aria-pressed", String(state.sound));
});

// Screenshot poses for the entry dossier: ?shot=glasshouse|observatory|
// aquarium|cleared pre-marks a few finds so stills show a game in progress.
function applyShotPose() {
  const shot = new URLSearchParams(location.search).get("shot");
  if (!shot) return false;
  const poses = {
    glasshouse: { scene: 0, found: [0, 1, 5], score: 600, combo: 3, seconds: 142, hints: 2 },
    observatory: { scene: 1, found: [2, 4, 7], score: 1500, combo: 4, seconds: 118, hints: 2 },
    aquarium: { scene: 2, found: [1, 4, 6], score: 2400, combo: 5, seconds: 96, hints: 1 },
    cleared: { scene: 2, found: [0, 1, 2, 3, 4, 5, 6, 7], score: 3630, combo: 8, seconds: 64, hints: 1 },
  };
  const pose = poses[shot];
  if (!pose) return false;
  state.cleared = new Set([0, 1, 2].slice(0, pose.scene));
  startScene(pose.scene, false);
  state.found = new Set(pose.found);
  state.score = pose.score;
  state.combo = pose.combo;
  state.secondsLeft = pose.seconds;
  state.hints = pose.hints;
  state.lastFindAt = Date.now();
  if (shot === "cleared") {
    state.cleared.add(2);
    sceneClear();
  } else {
    const left = scene().differences.length - state.found.size;
    say(`${scene().differences[pose.found[pose.found.length - 1]].label}. ${left} still hiding — keep hunting.`);
    renderPanels();
    renderHud();
  }
  stopTimer();
  return true;
}

if (!applyShotPose()) startScene(0, false);
