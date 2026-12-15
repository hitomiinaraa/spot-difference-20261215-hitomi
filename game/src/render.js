// Second Glance - all drawing: the gallery wall, framed picture pair, HUD
// counter, markers, magnifier lens, particles and overlay cards.

import {
  SCENE_W, SCENE_H, seededRandom, verticalGradient, radialGlow, fillRounded,
  roundedRect, circle, ellipse, polygon, strokeLine, text, star,
} from './art.js';
import { LEVELS } from './levels.js';
import { formatClock } from './state.js';
import { paintHarbour, paintMarket } from './paint-outdoor.js';
import { paintGreenhouse, paintCabin, paintObservatory } from './paint-indoor.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;

const PAINTERS = {
  harbour: paintHarbour,
  greenhouse: paintGreenhouse,
  market: paintMarket,
  cabin: paintCabin,
  observatory: paintObservatory,
};

// Frame geometry: two framed pictures with a label strip under each.
export const PANELS = [
  { frameX: 24, frameY: 112, frameW: 596, frameH: 612, picX: 38, picY: 126 },
  { frameX: 660, frameY: 112, frameW: 596, frameH: 612, picX: 674, picY: 126 },
];

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';

// Painted scenes are cached offscreen; they only change with the level.
const sceneCache = new Map();

export function sceneCanvas(levelId, variant) {
  const key = `${levelId}:${variant}`;
  if (!sceneCache.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = SCENE_W;
    canvas.height = SCENE_H;
    const ctx = canvas.getContext('2d');
    PAINTERS[levelId](ctx, variant === 1);
    sceneCache.set(key, canvas);
  }
  return sceneCache.get(key);
}

export function panelAtPoint(x, y) {
  for (let i = 0; i < PANELS.length; i++) {
    const panel = PANELS[i];
    if (x >= panel.picX && x < panel.picX + SCENE_W && y >= panel.picY && y < panel.picY + SCENE_H) {
      return { panel: i, sceneX: x - panel.picX, sceneY: y - panel.picY };
    }
  }
  return null;
}

function drawWall(ctx, now) {
  verticalGradient(ctx, 0, 0, VIEW_W, VIEW_H, [
    [0, '#2c2748'], [0.5, '#352e58'], [1, '#241f42'],
  ]);
  // Faint damask dots on the gallery wallpaper.
  const rng = seededRandom(1234);
  for (let i = 0; i < 260; i++) {
    circle(ctx, rng() * VIEW_W, rng() * VIEW_H, 1.6, 'rgba(220,210,255,0.07)');
  }
  // Warm picture-light glow over each frame.
  for (const panel of PANELS) {
    radialGlow(ctx, panel.frameX + panel.frameW / 2, 96, 360,
      'rgba(255, 214, 150, 0.20)', 'rgba(255, 214, 150, 0)');
  }
  // Floor shadow at the bottom.
  verticalGradient(ctx, 0, 742, VIEW_W, 58, [
    [0, 'rgba(12,10,28,0)'], [1, 'rgba(12,10,28,0.55)'],
  ]);
  void now;
}

function drawHeader(ctx, game, now) {
  const level = game.level;
  // Gallery name and the current picture.
  text(ctx, 'SECOND GLANCE', 28, 30, 27, '#f6ead2', 'left', 700, SERIF);
  text(ctx, `Picture ${game.levelIndex + 1} of ${LEVELS.length} · ${level.title}`, 28, 58, 17, '#c9c2e8', 'left', 600, SANS);
  text(ctx, level.subtitle, 28, 82, 13.5, '#9d94c4', 'left', 500, SANS);

  // The big remaining counter, centre stage: the heart of the game.
  const pillX = 404;
  const pillW = 452;
  fillRounded(ctx, pillX, 10, pillW, 88, 18, 'rgba(20, 17, 42, 0.82)');
  roundedRect(ctx, pillX, 10, pillW, 88, 18);
  ctx.strokeStyle = level.accent;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const remainWord = game.remaining === 1 ? 'remains' : 'remain';
  const counter = game.remaining === 0
    ? `All ${game.totalCount} found!`
    : `Found ${game.foundCount} of ${game.totalCount}  ·  ${game.remaining} ${remainWord}`;
  const pulse = 1 + Math.max(0, 0.05 - (now - game.lastFoundAt) * 0.05);
  ctx.save();
  ctx.translate(630, 34);
  ctx.scale(pulse, pulse);
  text(ctx, counter, 0, 0, 34, '#fff6e0', 'center', 800, SANS);
  ctx.restore();
  // Progress pips, one per difference.
  const pipGap = 30;
  const pipStart = 630 - ((game.totalCount - 1) * pipGap) / 2;
  for (let i = 0; i < game.totalCount; i++) {
    const px = pipStart + i * pipGap;
    if (i < game.foundCount) {
      circle(ctx, px, 63, 9, '#57c98a');
      strokeLine(ctx, px - 4.4, 63, px - 1.2, 66.4, '#123524', 2.6);
      strokeLine(ctx, px - 1.2, 66.4, px + 4.8, 59, '#123524', 2.6);
    } else {
      circle(ctx, px, 63, 9, 'rgba(255,246,224,0.16)');
      ctx.strokeStyle = 'rgba(255,246,224,0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, 63, 9, 0, Math.PI * 2);
      ctx.stroke();
      text(ctx, '?', px, 63.5, 12, '#e8e2f8', 'center', 700, SANS);
    }
  }
  if (game.streak >= 2 && game.mode === 'playing') {
    text(ctx, `streak ${game.streak} · next find +${Math.round(100 * (1 + Math.min(game.streak + 1, 6) * 0.25))}`,
      630, 85, 12.5, '#ffd98a', 'center', 700, SANS);
  }

  // Score, clock and hints on the right.
  const boxes = [
    { label: 'SCORE', value: String(game.totalScore), x: 912 },
    { label: 'TIME', value: formatClock(game.displaySeconds), x: 1036 },
    { label: 'HINTS', value: '●'.repeat(game.hintsLeft) + '○'.repeat(3 - game.hintsLeft), x: 1160 },
  ];
  for (const box of boxes) {
    fillRounded(ctx, box.x - 56, 12, 112, 62, 13, 'rgba(20, 17, 42, 0.72)');
    roundedRect(ctx, box.x - 56, 12, 112, 62, 13);
    ctx.strokeStyle = 'rgba(220,210,255,0.28)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    text(ctx, box.label, box.x, 28, 12, '#9d94c4', 'center', 700, SANS);
    const overPar = box.label === 'TIME' && game.displaySeconds > level.parSeconds;
    text(ctx, box.value, box.x, 54, box.label === 'HINTS' ? 19 : 25,
      overPar ? '#ffb84e' : '#fff6e0', 'center', 800, SANS);
  }
  text(ctx, `par ${formatClock(level.parSeconds)} · mistakes ${game.mistakes}`, 1036, 88, 13, '#9d94c4', 'center', 600, SANS);
}

function drawPictureFrame(ctx, game, panelIndex, shakeX) {
  const panel = PANELS[panelIndex];
  const level = game.level;
  const fx = panel.frameX + shakeX;
  // Drop shadow, gilt frame, inner mount.
  fillRounded(ctx, fx + 7, panel.frameY + 10, panel.frameW, panel.frameH, 12, 'rgba(10,8,26,0.5)');
  verticalGradient(ctx, fx, panel.frameY, panel.frameW, panel.frameH, [
    [0, '#8a6a3a'], [0.5, level.frame], [1, '#3a2c1c'],
  ]);
  fillRounded(ctx, fx + 5, panel.frameY + 5, panel.frameW - 10, panel.frameH - 10, 9, 'rgba(246,234,210,0.92)');
  // The picture itself.
  ctx.save();
  roundedRect(ctx, panel.picX + shakeX, panel.picY, SCENE_W, SCENE_H, 4);
  ctx.clip();
  ctx.drawImage(sceneCanvas(level.id, panelIndex), panel.picX + shakeX, panel.picY);
  // A whisper of glass sheen.
  polygon(ctx, [
    [panel.picX + shakeX + 60, panel.picY], [panel.picX + shakeX + 210, panel.picY],
    [panel.picX + shakeX + 60, panel.picY + SCENE_H], [panel.picX + shakeX - 60, panel.picY + SCENE_H],
  ], 'rgba(255,255,255,0.05)');
  ctx.restore();
  roundedRect(ctx, panel.picX + shakeX, panel.picY, SCENE_W, SCENE_H, 4);
  ctx.strokeStyle = 'rgba(40,30,20,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Brass label plate under the picture.
  const label = panelIndex === 0 ? level.leftLabel : level.rightLabel;
  fillRounded(ctx, fx + panel.frameW / 2 - 128, panel.frameY + panel.frameH - 44, 256, 34, 8, '#c9a86a');
  fillRounded(ctx, fx + panel.frameW / 2 - 128, panel.frameY + panel.frameH - 44, 256, 15, 8, 'rgba(255,246,220,0.55)');
  text(ctx, label, fx + panel.frameW / 2, panel.frameY + panel.frameH - 26, 19, '#3a2c14', 'center', 700, SERIF);
  circle(ctx, fx + panel.frameW / 2 - 114, panel.frameY + panel.frameH - 27, 3.4, '#8a6a3a');
  circle(ctx, fx + panel.frameW / 2 + 114, panel.frameY + panel.frameH - 27, 3.4, '#8a6a3a');
  // Picture light bar above the frame.
  fillRounded(ctx, fx + panel.frameW / 2 - 90, panel.frameY - 12, 180, 9, 4.5, '#c9a86a');
  fillRounded(ctx, fx + panel.frameW / 2 - 90, panel.frameY - 12, 180, 4, 2, '#ffe9b0');
}

function drawFoundMarkers(ctx, game, now, shakeX) {
  for (let panelIndex = 0; panelIndex < 2; panelIndex++) {
    const panel = PANELS[panelIndex];
    game.foundOrder.forEach((id, order) => {
      const diff = game.level.differences.find((d) => d.id === id);
      if (!diff) return;
      const cx = panel.picX + shakeX + diff.x;
      const cy = panel.picY + diff.y;
      const radius = Math.max(26, diff.radius * 0.82);
      const age = now - game.lastFoundAt;
      if (id === game.lastFoundId && age < 0.9) {
        ctx.strokeStyle = `rgba(120, 255, 180, ${0.85 * (1 - age / 0.9)})`;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + age * 46, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Double ring: dark outline, bright green, white inner keyline.
      ctx.strokeStyle = 'rgba(10, 30, 20, 0.75)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#3ddc84';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 4.4, 0, Math.PI * 2);
      ctx.stroke();
      // Numbered badge in find order.
      const bx = cx + radius * 0.72;
      const by = cy - radius * 0.72;
      circle(ctx, bx, by, 13, '#123524');
      circle(ctx, bx, by, 11.4, '#3ddc84');
      text(ctx, String(order + 1), bx, by + 0.5, 14, '#0d2b1c', 'center', 800, SANS);
    });
  }
}

function drawHintRing(ctx, game, now, shakeX) {
  if (!game.hintTargetId) return;
  const diff = game.level.differences.find((d) => d.id === game.hintTargetId);
  if (!diff) return;
  const pulse = 1 + Math.sin(now * 4.2) * 0.07;
  for (let panelIndex = 0; panelIndex < 2; panelIndex++) {
    const panel = PANELS[panelIndex];
    const cx = panel.picX + shakeX + diff.x;
    const cy = panel.picY + diff.y;
    const radius = (diff.radius + 30) * pulse;
    radialGlow(ctx, cx, cy, radius * 1.25, 'rgba(255, 190, 80, 0.20)', 'rgba(255, 190, 80, 0)');
    ctx.strokeStyle = '#ffb84e';
    ctx.lineWidth = 4.6;
    ctx.setLineDash([14, 9]);
    ctx.lineDashOffset = -now * 34;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    star(ctx, cx, cy - radius - 4, 11, '#ffd98a', now * 1.4);
  }
}

function drawWrongMarks(ctx, game, now, shakeX) {
  for (const mark of game.wrongMarks) {
    const panel = PANELS[mark.panel || 0];
    const cx = panel.picX + shakeX + mark.x;
    const cy = panel.picY + mark.y;
    const age = now - mark.at;
    const alpha = Math.max(0, 1 - age / 1.1);
    const size = 17 + age * 8;
    ctx.strokeStyle = `rgba(30, 8, 14, ${alpha * 0.8})`;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - size, cy - size);
    ctx.lineTo(cx + size, cy + size);
    ctx.moveTo(cx + size, cy - size);
    ctx.lineTo(cx - size, cy + size);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255, 84, 104, ${alpha})`;
    ctx.lineWidth = 5.4;
    ctx.beginPath();
    ctx.moveTo(cx - size, cy - size);
    ctx.lineTo(cx + size, cy + size);
    ctx.moveTo(cx + size, cy - size);
    ctx.lineTo(cx - size, cy + size);
    ctx.stroke();
  }
}

function drawMagnifier(ctx, game, view) {
  const lens = view.magnifier;
  if (!lens || !lens.visible || game.mode !== 'playing') return;
  const radius = 88;
  const zoom = 1.9;
  const sourceSize = (radius * 2) / zoom;
  const panel = PANELS[lens.panel];
  // Handle first, angled down-right like a held lens.
  strokeLine(ctx, lens.x + radius * 0.62, lens.y + radius * 0.62,
    lens.x + radius * 1.28, lens.y + radius * 1.28, '#5a3d2b', 17);
  strokeLine(ctx, lens.x + radius * 0.62, lens.y + radius * 0.62,
    lens.x + radius * 1.28, lens.y + radius * 1.28, '#8a6242', 11);
  circle(ctx, lens.x + radius * 1.3, lens.y + radius * 1.3, 10, '#c9a86a');
  // Zoomed picture inside the glass.
  ctx.save();
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#1c1838';
  ctx.fillRect(lens.x - radius, lens.y - radius, radius * 2, radius * 2);
  ctx.drawImage(
    sceneCanvas(game.level.id, lens.panel),
    lens.sceneX - sourceSize / 2, lens.sceneY - sourceSize / 2, sourceSize, sourceSize,
    lens.x - radius, lens.y - radius, radius * 2, radius * 2,
  );
  // Found rings stay visible through the glass, at zoom scale.
  for (const id of game.foundOrder) {
    const diff = game.level.differences.find((d) => d.id === id);
    if (!diff) continue;
    const lx = lens.x + (diff.x - lens.sceneX) * zoom;
    const ly = lens.y + (diff.y - lens.sceneY) * zoom;
    ctx.strokeStyle = '#3ddc84';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.arc(lx, ly, Math.max(26, diff.radius * 0.82) * zoom, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Glass highlight.
  ellipse(ctx, lens.x - radius * 0.38, lens.y - radius * 0.44, radius * 0.42, radius * 0.2,
    'rgba(255,255,255,0.28)', -0.6);
  ctx.restore();
  // Brass rim and centre crosshair.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius + 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#e8c87a';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, radius + 7, 0, Math.PI * 2);
  ctx.stroke();
  strokeLine(ctx, lens.x - 13, lens.y, lens.x - 4, lens.y, 'rgba(255,246,224,0.95)', 2.6);
  strokeLine(ctx, lens.x + 4, lens.y, lens.x + 13, lens.y, 'rgba(255,246,224,0.95)', 2.6);
  strokeLine(ctx, lens.x, lens.y - 13, lens.x, lens.y - 4, 'rgba(255,246,224,0.95)', 2.6);
  strokeLine(ctx, lens.x, lens.y + 4, lens.x, lens.y + 13, 'rgba(255,246,224,0.95)', 2.6);
  void panel;
}

function drawCrosshair(ctx, view, now) {
  const cursor = view.crosshair;
  if (!cursor || !cursor.visible) return;
  const panel = PANELS[cursor.panel];
  const cx = panel.picX + cursor.x;
  const cy = panel.picY + cursor.y;
  const pulse = 24 + Math.sin(now * 5) * 2.4;
  ctx.strokeStyle = 'rgba(16,12,36,0.8)';
  ctx.lineWidth = 6.4;
  ctx.beginPath();
  ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3.4;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -now * 26;
  ctx.beginPath();
  ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  circle(ctx, cx, cy, 3.4, '#ffd98a');
}

function drawParticles(ctx, particles) {
  for (const particle of particles) {
    const alpha = Math.max(0, 1 - particle.age / particle.life);
    if (particle.kind === 'spark') {
      star(ctx, particle.x, particle.y, particle.size * alpha + 1,
        `rgba(255, 224, 140, ${alpha})`, particle.rotation);
    } else if (particle.kind === 'ring') {
      ctx.strokeStyle = `rgba(120, 255, 180, ${alpha * 0.8})`;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size + particle.age * 90, 0, Math.PI * 2);
      ctx.stroke();
    } else if (particle.kind === 'text') {
      ctx.save();
      ctx.globalAlpha = alpha;
      text(ctx, particle.value, particle.x, particle.y, 24, '#a8ffc9', 'center', 800, SANS);
      ctx.restore();
    }
  }
}

function button(ctx, buttons, id, x, y, w, h, label, options = {}) {
  const enabled = options.enabled !== false;
  const fill = options.primary ? '#57c98a' : 'rgba(24, 20, 52, 0.88)';
  fillRounded(ctx, x, y, w, h, 12, enabled ? fill : 'rgba(40,36,70,0.75)');
  roundedRect(ctx, x, y, w, h, 12);
  ctx.strokeStyle = options.primary ? '#a8ffc9' : 'rgba(220,210,255,0.4)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 0.5, options.size || 16,
    options.primary ? '#0d2b1c' : enabled ? '#f6ead2' : '#8d86b4', 'center', 700, SANS);
  buttons.push({ id, x, y, w, h, enabled });
}

function drawFooter(ctx, game, view, buttons) {
  const y = 738;
  button(ctx, buttons, 'hint', 24, y, 128, 46, `Hint  (H)  · ${game.hintsLeft}`,
    { enabled: game.mode === 'playing' && game.hintsLeft > 0 });
  button(ctx, buttons, 'pause', 162, y, 118, 46, game.mode === 'paused' ? 'Resume (P)' : 'Pause (P)');
  button(ctx, buttons, 'restart', 290, y, 128, 46, 'Restart (R)');
  button(ctx, buttons, 'help', 862, y, 118, 46, 'Help (?)');
  button(ctx, buttons, 'sound', 990, y, 128, 46, view.muted ? 'Sound off (M)' : 'Sound on (M)');
  button(ctx, buttons, 'title', 1128, y, 128, 46, 'Gallery');
  // Centre line: the latest message, or the controls reminder.
  if (game.message && game.elapsed < game.messageUntil && game.mode === 'playing') {
    fillRounded(ctx, 432, y + 2, 416, 42, 12, 'rgba(20, 17, 42, 0.88)');
    roundedRect(ctx, 432, y + 2, 416, 42, 12);
    ctx.strokeStyle = game.level.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    text(ctx, game.message, 640, y + 23, 16.5, '#fff6e0', 'center', 700, SANS);
  } else {
    text(ctx, 'Click either picture to mark a difference', 640, y + 14, 15.5, '#c9c2e8', 'center', 600, SANS);
    text(ctx, 'Move the mouse for the magnifier · arrows + Enter also work', 640, y + 36, 13.5, '#9d94c4', 'center', 500, SANS);
  }
}

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(14, 12, 34, 0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2;
  const y = (VIEW_H - h) / 2;
  fillRounded(ctx, x + 8, y + 12, w, h, 22, 'rgba(8,6,24,0.55)');
  verticalGradient(ctx, x, y, w, h, [[0, '#3a3468'], [1, '#2a2552']]);
  roundedRect(ctx, x, y, w, h, 22);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.stroke();
  roundedRect(ctx, x + 9, y + 9, w - 18, h - 18, 16);
  ctx.strokeStyle = 'rgba(201,168,106,0.45)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  return { x, y };
}

function drawStars(ctx, cx, cy, earned, scale = 1) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 58 * scale;
    star(ctx, x, cy, 24 * scale, i < earned ? '#ffd24e' : 'rgba(220,210,255,0.22)');
    if (i < earned) star(ctx, x - 5 * scale, cy - 6 * scale, 8 * scale, 'rgba(255,255,255,0.65)');
  }
}

function drawTitle(ctx, game, buttons) {
  const { x, y } = overlayCard(ctx, 680, 560);
  text(ctx, 'SECOND GLANCE', 640, y + 62, 46, '#f6ead2', 'center', 700, SERIF);
  text(ctx, 'a spot-the-difference gallery', 640, y + 100, 19, '#ffd98a', 'center', 600, SERIF);
  const lines = [
    'Five framed pictures hang in pairs. Each pair looks the same,',
    'until you look again: things vanish, change colour, move house.',
    'Click either picture to ring a difference. Find them all!',
  ];
  lines.forEach((line, i) => {
    text(ctx, line, 640, y + 138 + i * 25, 16.5, '#e8e2f8', 'center', 500, SANS);
  });
  text(ctx, 'Choose a picture', 640, y + 232, 15, '#9d94c4', 'center', 700, SANS);
  LEVELS.forEach((level, i) => {
    const bx = x + 52 + i * 118;
    const unlocked = i < game.unlocked;
    fillRounded(ctx, bx, y + 252, 104, 104, 14, unlocked ? 'rgba(20,17,42,0.85)' : 'rgba(30,27,60,0.8)');
    roundedRect(ctx, bx, y + 252, 104, 104, 14);
    ctx.strokeStyle = unlocked ? level.accent : 'rgba(220,210,255,0.25)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    // Miniature of the actual scene.
    ctx.save();
    roundedRect(ctx, bx + 8, y + 260, 88, 58, 7);
    ctx.clip();
    ctx.drawImage(sceneCanvas(level.id, 0), bx + 8, y + 260, 88, 58);
    if (!unlocked) {
      ctx.fillStyle = 'rgba(20,17,42,0.72)';
      ctx.fillRect(bx + 8, y + 260, 88, 58);
    }
    ctx.restore();
    if (!unlocked) text(ctx, 'locked', bx + 52, y + 289, 14, '#c9c2e8', 'center', 700, SANS);
    const short = ['Harbour', 'Glasshouse', 'Night Market', 'Cabin', 'Observatory'][i];
    text(ctx, short, bx + 52, y + 334, 13.5, unlocked ? '#f6ead2' : '#8d86b4', 'center', 700, SANS);
    text(ctx, `${level.differences.length} to find`, bx + 52, y + 350, 11.5, '#9d94c4', 'center', 600, SANS);
    buttons.push({ id: `level:${i}`, x: bx, y: y + 252, w: 104, h: 104, enabled: unlocked });
  });
  button(ctx, buttons, 'start', 640 - 150, y + 392, 300, 58,
    game.levelIndex === 0 ? 'Start the hunt' : `Continue: ${game.level.title}`,
    { primary: true, size: 20 });
  text(ctx, 'Mouse or touch to mark · H hint · P pause · M sound · arrows + Enter', 640, y + 486, 14.5, '#c9c2e8', 'center', 500, SANS);
  text(ctx, 'Wrong guesses cost 5 seconds. Hints cost points. Streaks pay extra.', 640, y + 512, 14.5, '#9d94c4', 'center', 500, SANS);
}

function drawHelp(ctx, buttons) {
  const { y } = overlayCard(ctx, 700, 540);
  text(ctx, 'How to play', 640, y + 58, 36, '#f6ead2', 'center', 700, SERIF);
  const rows = [
    ['Look', 'The two framed pictures differ in a handful of places.'],
    ['Mark', 'Click or tap either picture where something changed.'],
    ['Magnifier', 'Hover to raise the brass lens and inspect details.'],
    ['Keyboard', 'Arrows or WASD move the ring, Enter marks, Tab swaps side.'],
    ['Hint (H)', 'An amber ring circles one unfound difference. 3 per picture.'],
    ['Mistakes', 'A wrong mark costs 5 seconds and 40 points, and ends a streak.'],
    ['Streaks', 'Finds in a row pay more: up to +250 a find.'],
    ['Stars', 'Finish clean, quick and unaided for three stars.'],
    ['Pause (P)', 'Freeze the clock. R restarts, M mutes, Esc closes cards.'],
  ];
  rows.forEach(([head, body], i) => {
    const ry = y + 112 + i * 40;
    text(ctx, head, 392, ry, 17, '#ffd98a', 'right', 700, SANS);
    text(ctx, body, 412, ry, 16, '#e8e2f8', 'left', 500, SANS);
  });
  button(ctx, buttons, 'close', 640 - 110, y + 472, 220, 50, 'Back to the pictures', { primary: true, size: 17 });
}

function drawPaused(ctx, buttons) {
  const { y } = overlayCard(ctx, 460, 300);
  text(ctx, 'Paused', 640, y + 72, 40, '#f6ead2', 'center', 700, SERIF);
  text(ctx, 'The pictures wait. The clock is stopped.', 640, y + 116, 16.5, '#c9c2e8', 'center', 500, SANS);
  button(ctx, buttons, 'resume', 640 - 130, y + 152, 260, 54, 'Resume the hunt', { primary: true, size: 18 });
  button(ctx, buttons, 'title', 640 - 130, y + 220, 260, 46, 'Back to gallery', { size: 16 });
}

function drawComplete(ctx, game, buttons) {
  const { y } = overlayCard(ctx, 620, 470);
  text(ctx, 'Picture complete!', 640, y + 58, 38, '#f6ead2', 'center', 700, SERIF);
  text(ctx, `${game.level.title} · all ${game.totalCount} differences found`, 640, y + 94, 17, '#ffd98a', 'center', 600, SANS);
  drawStars(ctx, 640, y + 146, game.stars);
  const bonus = game.levelBonus || { timeBonus: 0, cleanBonus: 0, streakBonus: 0 };
  const rows = [
    ['Time', `${formatClock(game.displaySeconds)}  (par ${formatClock(game.level.parSeconds)})`],
    ['Mistakes', String(game.mistakes)],
    ['Hints used', String(game.hintsUsed)],
    ['Best streak', String(game.bestStreak)],
    ['Time bonus', `+${bonus.timeBonus}`],
    ['Clean hunt bonus', `+${bonus.cleanBonus}`],
    ['Streak bonus', `+${bonus.streakBonus}`],
    ['Picture score', String(game.levelScore)],
    ['Gallery score', String(game.totalScore)],
  ];
  rows.forEach(([head, value], i) => {
    const ry = y + 196 + i * 24;
    text(ctx, head, 610, ry, 15.5, '#9d94c4', 'right', 600, SANS);
    text(ctx, value, 632, ry, 15.5, '#fff6e0', 'left', 700, SANS);
  });
  button(ctx, buttons, 'next', 640 - 240, y + 398, 228, 52, 'Next picture', { primary: true, size: 18 });
  button(ctx, buttons, 'title', 640 + 12, y + 398, 228, 52, 'Gallery', { size: 18 });
}

function drawSummary(ctx, game, buttons) {
  const { y } = overlayCard(ctx, 680, 540);
  text(ctx, 'The whole gallery, spotted!', 640, y + 56, 36, '#f6ead2', 'center', 700, SERIF);
  const totals = game.summaryTotals();
  drawStars(ctx, 640, y + 112, Math.min(3, Math.round(totals.stars / Math.max(1, totals.pictures))), 0.9);
  text(ctx, `${totals.stars} of ${totals.maxStars} stars · score ${game.totalScore}`, 640, y + 152, 19, '#ffd98a', 'center', 700, SANS);
  game.levelResults.forEach((result, i) => {
    if (!result) return;
    const ry = y + 196 + i * 38;
    text(ctx, result.title, 430, ry, 16.5, '#e8e2f8', 'left', 600, SANS);
    text(ctx, formatClock(result.seconds), 660, ry, 16.5, '#c9c2e8', 'center', 600, SANS);
    text(ctx, `${result.mistakes} miss`, 740, ry, 16.5, '#c9c2e8', 'center', 600, SANS);
    text(ctx, '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars), 830, ry, 17, '#ffd24e', 'center', 700, SANS);
  });
  text(ctx, `Total time ${formatClock(totals.seconds)} · ${totals.mistakes} mistakes · ${totals.hints} hints`,
    640, y + 404, 16, '#c9c2e8', 'center', 500, SANS);
  button(ctx, buttons, 'again', 640 - 240, y + 438, 228, 54, 'Hunt again', { primary: true, size: 18 });
  button(ctx, buttons, 'title', 640 + 12, y + 438, 228, 54, 'Gallery', { size: 18 });
}

// One full frame. Returns the clickable buttons drawn this frame.
export function drawFrame(ctx, game, view, now) {
  const buttons = [];
  drawWall(ctx, now);
  drawHeader(ctx, game, now);
  const shakeAge = now - (view.shakeAt || -10);
  const shakeX = shakeAge < 0.35 ? Math.sin(shakeAge * 70) * 5 * (1 - shakeAge / 0.35) : 0;
  drawPictureFrame(ctx, game, 0, shakeX);
  drawPictureFrame(ctx, game, 1, shakeX);
  drawFoundMarkers(ctx, game, now, shakeX);
  drawHintRing(ctx, game, now, shakeX);
  drawWrongMarks(ctx, game, now, shakeX);
  drawCrosshair(ctx, view, now);
  drawMagnifier(ctx, game, view);
  drawParticles(ctx, view.particles || []);
  drawFooter(ctx, game, view, buttons);
  if (game.mode === 'title') drawTitle(ctx, game, buttons);
  else if (game.mode === 'help') drawHelp(ctx, buttons);
  else if (game.mode === 'paused') drawPaused(ctx, buttons);
  else if (game.mode === 'complete') drawComplete(ctx, game, buttons);
  else if (game.mode === 'summary') drawSummary(ctx, game, buttons);
  return buttons;
}
