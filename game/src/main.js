// Second Glance - boot, input, the frame loop and screenshot presets.
// The pictures, rules and drawing live in their own modules; this file
// wires mouse, touch and keyboard to them and plays back game events.

import { GameState } from './state.js';
import { LEVELS } from './levels.js';
import { GalleryAudio } from './audio.js';
import { VIEW_W, VIEW_H, PANELS, drawFrame, panelAtPoint } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = new GameState();
const audio = new GalleryAudio();

const view = {
  buttons: [],
  particles: [],
  magnifier: { visible: false, panel: 0, x: 0, y: 0, sceneX: 0, sceneY: 0 },
  crosshair: { visible: false, panel: 0, x: 284, y: 270 },
  shakeAt: -10,
  muted: false,
};

let startStamp = performance.now();
let lastStamp = startStamp;
let frozenNow = null;

function nowSeconds() {
  if (frozenNow !== null) return frozenNow;
  return (performance.now() - startStamp) / 1000;
}

// ------------------------------------------------------------- particles

function burstAt(panelIndex, sceneX, sceneY, count = 16) {
  const panel = PANELS[panelIndex];
  const cx = panel.picX + sceneX;
  const cy = panel.picY + sceneY;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 46 + Math.random() * 92;
    view.particles.push({
      kind: 'spark',
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 26,
      size: 5 + Math.random() * 6,
      rotation: Math.random() * Math.PI,
      age: 0,
      life: 0.75 + Math.random() * 0.4,
    });
  }
  view.particles.push({ kind: 'ring', x: cx, y: cy, size: 18, age: 0, life: 0.6 });
}

function scorePopup(panelIndex, sceneX, sceneY, points) {
  const panel = PANELS[panelIndex];
  view.particles.push({
    kind: 'text',
    value: `+${points}`,
    x: panel.picX + sceneX,
    y: panel.picY + sceneY - 44,
    vx: 0, vy: -42,
    age: 0, life: 1.15,
  });
}

function updateParticles(dt) {
  for (const particle of view.particles) {
    particle.age += dt;
    particle.x += (particle.vx || 0) * dt;
    particle.y += (particle.vy || 0) * dt;
    if (particle.kind === 'spark') particle.vy += 130 * dt;
    if (particle.rotation !== undefined) particle.rotation += dt * 3;
  }
  view.particles = view.particles.filter((particle) => particle.age < particle.life);
}

// ---------------------------------------------------------------- events

function playEvents() {
  for (const event of game.drainEvents()) {
    if (event.type === 'found') {
      audio.playFound(event.streak);
      burstAt(0, event.x, event.y);
      burstAt(1, event.x, event.y);
      scorePopup(view.lastMarkPanel || 0, event.x, event.y, event.points);
    } else if (event.type === 'wrong') {
      audio.playWrong();
      view.shakeAt = nowSeconds();
    } else if (event.type === 'hint') {
      audio.playHint();
    } else if (event.type === 'level-complete') {
      audio.playLevelComplete(event.stars);
      for (let i = 0; i < 3; i++) {
        burstAt(i % 2, 120 + i * 160, 140 + (i % 2) * 90, 22);
      }
    } else if (event.type === 'gallery-complete') {
      audio.playGalleryComplete();
      for (let i = 0; i < 5; i++) burstAt(i % 2, 90 + i * 100, 120 + (i % 3) * 80, 20);
    } else if (event.type === 'locked') {
      audio.playLocked();
    } else if (event.type === 'click' || event.type === 'level-start') {
      audio.playClick();
    }
  }
}

// ---------------------------------------------------------------- actions

function pressButton(id) {
  audio.ensureStarted();
  if (id.startsWith('level:')) {
    const index = Number(id.slice('level:'.length));
    if (index < game.unlocked) game.startLevel(index, { keepTotal: index > 0 });
    else audio.playLocked();
    return;
  }
  switch (id) {
    case 'start':
      game.startLevel(game.levelIndex, { keepTotal: game.levelIndex > 0 });
      break;
    case 'hint':
      game.useHint(nowSeconds());
      break;
    case 'pause':
    case 'resume':
      game.togglePause();
      break;
    case 'restart':
      if (game.mode === 'playing' || game.mode === 'paused' || game.mode === 'complete') {
        game.restartLevel();
      }
      break;
    case 'help':
      game.showHelp();
      break;
    case 'close':
      game.closeOverlay();
      break;
    case 'sound':
      view.muted = audio.toggleMuted();
      break;
    case 'title':
      game.goToTitle();
      break;
    case 'next':
      game.nextLevel();
      break;
    case 'again':
      game.unlocked = LEVELS.length;
      game.startLevel(0, { keepTotal: false });
      break;
    default:
      break;
  }
  playEvents();
}

function markScenePoint(panelIndex, sceneX, sceneY) {
  audio.ensureStarted();
  view.lastMarkPanel = panelIndex;
  const result = game.markAt(sceneX, sceneY, nowSeconds(), panelIndex);
  playEvents();
  return result;
}

// ----------------------------------------------------------------- input

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const point = canvasPoint(event);
  const hit = panelAtPoint(point.x, point.y);
  if (hit && game.mode === 'playing') {
    view.magnifier = {
      visible: true,
      panel: hit.panel,
      x: point.x,
      y: point.y,
      sceneX: hit.sceneX,
      sceneY: hit.sceneY,
    };
    canvas.style.cursor = 'none';
  } else {
    view.magnifier.visible = false;
    canvas.style.cursor = 'pointer';
  }
});

canvas.addEventListener('pointerleave', () => {
  view.magnifier.visible = false;
});

canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  const point = canvasPoint(event);
  // Buttons win over picture marks, newest drawn first.
  for (let i = view.buttons.length - 1; i >= 0; i--) {
    const button = view.buttons[i];
    if (point.x >= button.x && point.x <= button.x + button.w
      && point.y >= button.y && point.y <= button.y + button.h) {
      if (button.enabled) pressButton(button.id);
      else audio.playLocked();
      return;
    }
  }
  const hit = panelAtPoint(point.x, point.y);
  if (hit && game.mode === 'playing') {
    view.crosshair.visible = false;
    markScenePoint(hit.panel, hit.sceneX, hit.sceneY);
  }
});

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
  A: [-1, 0], D: [1, 0], W: [0, -1], S: [0, 1],
};

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (MOVE_KEYS[key] || key === ' ' || key === 'Tab') event.preventDefault();
  audio.ensureStarted();
  if (MOVE_KEYS[key]) {
    const [dx, dy] = MOVE_KEYS[key];
    const step = event.shiftKey ? 42 : 17;
    view.crosshair.visible = true;
    view.magnifier.visible = false;
    view.crosshair.x = Math.max(8, Math.min(560, view.crosshair.x + dx * step));
    view.crosshair.y = Math.max(8, Math.min(532, view.crosshair.y + dy * step));
    return;
  }
  switch (key) {
    case 'Enter':
    case ' ':
      if (game.mode === 'playing' && view.crosshair.visible) {
        markScenePoint(view.crosshair.panel, view.crosshair.x, view.crosshair.y);
      } else if (game.mode === 'title') {
        pressButton('start');
      } else if (game.mode === 'complete') {
        pressButton('next');
      } else if (game.mode === 'summary') {
        pressButton('again');
      }
      break;
    case 'Tab':
      view.crosshair.visible = true;
      view.crosshair.panel = view.crosshair.panel === 0 ? 1 : 0;
      audio.playTick();
      break;
    case 'h':
    case 'H':
      game.useHint(nowSeconds());
      playEvents();
      break;
    case 'p':
    case 'P':
      game.togglePause();
      playEvents();
      break;
    case 'm':
    case 'M':
      view.muted = audio.toggleMuted();
      break;
    case 'r':
    case 'R':
      if (game.mode === 'playing' || game.mode === 'paused') game.restartLevel();
      playEvents();
      break;
    case 'Escape':
      if (game.mode === 'help' || game.mode === 'paused') game.closeOverlay();
      else if (game.mode === 'playing') game.togglePause();
      playEvents();
      break;
    case '?':
      game.showHelp();
      playEvents();
      break;
    default:
      break;
  }
});

// ------------------------------------------------------- screenshot modes
// ?shot=cover|greenhouse|market|observatory freezes a real mid-hunt state
// of the same game code so the maker's screenshots are honest renders.

function applyShotFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  if (!game.applyShotPreset(shot)) return false;
  frozenNow = 12.5;
  game.lastFoundAt = frozenNow - 4;
  if (shot === 'market') {
    // Raise the magnifier over the noodle stall, as a player would.
    const panel = PANELS[0];
    view.magnifier = {
      visible: true,
      panel: 0,
      x: panel.picX + 350,
      y: panel.picY + 330,
      sceneX: 350,
      sceneY: 330,
    };
  }
  if (shot === 'greenhouse') {
    // The preset already rings the butterfly hint; keep the lens away.
    view.magnifier.visible = false;
  }
  return true;
}

const shotMode = applyShotFromQuery();

// Debug handle for automated playtests: read state, find difference
// coordinates in screen space, and drive levels without guessing pixels.
window.__game = {
  game,
  view,
  levels: LEVELS,
  panels: PANELS,
  shotMode,
  pressButton,
  markScenePoint,
  startLevel(index) {
    game.unlocked = LEVELS.length;
    game.startLevel(index, { keepTotal: false });
    playEvents();
  },
  differenceScreenPoint(index, panelIndex = 0) {
    const diff = game.level.differences[index];
    const panel = PANELS[panelIndex];
    return { x: panel.picX + diff.x, y: panel.picY + diff.y, id: diff.id };
  },
  snapshot() {
    return {
      mode: game.mode,
      levelIndex: game.levelIndex,
      levelId: game.level.id,
      found: game.foundCount,
      total: game.totalCount,
      remaining: game.remaining,
      mistakes: game.mistakes,
      hintsLeft: game.hintsLeft,
      score: game.totalScore,
      elapsed: Math.round(game.displaySeconds),
    };
  },
};

// ------------------------------------------------------------------ loop

function frame(stamp) {
  const dt = Math.min(0.05, Math.max(0, (stamp - lastStamp) / 1000));
  lastStamp = stamp;
  const now = nowSeconds();
  if (!shotMode) {
    game.update(dt, now);
    updateParticles(dt);
  }
  view.buttons = drawFrame(ctx, game, view, now);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
