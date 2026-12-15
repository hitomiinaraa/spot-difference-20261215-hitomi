// Second Glance - indoor scenes: the glasshouse, the mountain cabin and the
// observatory library. `later` marks the right-hand panel of each pair.

import {
  SCENE_W, SCENE_H, seededRandom, range, pick, verticalGradient, radialGlow,
  fillRounded, circle, ellipse, polygon, strokeLine, curvedLine, text,
  softShadow, sittingCat, sleepingCat, pottedPlant, lantern, star,
  crescentMoon, litWindow, bookRow, speckle, crate,
} from './art.js';

// ------------------------------------------------------------- glasshouse

function glasshouseShell(ctx, rng) {
  verticalGradient(ctx, 0, 0, SCENE_W, SCENE_H, [
    [0, '#bfe3d8'], [0.45, '#d9efdc'], [1, '#a8cfae'],
  ]);
  // Sun glow through the glass roof.
  radialGlow(ctx, 452, 60, 190, 'rgba(255,246,200,0.95)', 'rgba(255,246,200,0)');
  circle(ctx, 452, 60, 30, '#fff3c4');
  // Arched glass panes.
  ctx.strokeStyle = 'rgba(70,110,96,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    const x = 24 + i * 87;
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.quadraticCurveTo(x, 90, 284, 26);
    ctx.stroke();
  }
  for (const [y, inset] of [[86, 92], [150, 52], [224, 26], [308, 12], [392, 6]]) {
    ctx.beginPath();
    ctx.moveTo(inset, y + 34);
    ctx.quadraticCurveTo(284, y - 40, SCENE_W - inset, y + 34);
    ctx.stroke();
  }
  // Diagonal sunbeams.
  for (let i = 0; i < 4; i++) {
    polygon(ctx, [
      [330 + i * 62, 0], [372 + i * 62, 0],
      [210 + i * 62, 470], [150 + i * 62, 470],
    ], 'rgba(255,250,214,0.16)');
  }
  // Distant garden shapes beyond the glass.
  for (let i = 0; i < 9; i++) {
    const tx = 30 + i * 64 + range(rng, -12, 12);
    ellipse(ctx, tx, 428, range(rng, 30, 48), range(rng, 44, 70), 'rgba(90,150,104,0.4)');
  }
  speckle(ctx, rng, 50, 0, 0, SCENE_W, 300, 'rgba(255,255,240,0.5)', 0.8, 2);
}

function fernFronds(ctx, x, y, scale, colour, dark, count = 9) {
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (i - (count - 1) / 2) * 0.3;
    const len = (58 + (i % 3) * 14) * scale;
    const tipX = x + Math.cos(angle) * len;
    const tipY = y + Math.sin(angle) * len * 0.82 + 14 * scale;
    const midX = x + Math.cos(angle) * len * 0.55;
    const midY = y + Math.sin(angle) * len * 0.62;
    curvedLine(ctx, x, y, midX, midY, tipX, tipY, dark, 2.6 * scale);
    for (let leaf = 1; leaf <= 5; leaf++) {
      const t = leaf / 6;
      const lx = x + (tipX - x) * t;
      const ly = y + (tipY - y) * t - Math.sin(t * Math.PI) * 10 * scale;
      ellipse(ctx, lx, ly, 11 * scale * (1 - t * 0.45), 4.2 * scale, leaf % 2 ? colour : dark, angle + 0.7);
    }
  }
}

function monstera(ctx, later) {
  // The great monstera on the left; its biggest leaf is pruned later.
  const potX = 116;
  const potY = 356;
  const stems = [
    { x: 66, y: 250, s: 0.9, a: -0.7 },
    { x: 168, y: 238, s: 1.0, a: 0.65 },
    { x: 92, y: 300, s: 0.8, a: -0.45 },
    { x: 150, y: 306, s: 0.85, a: 0.4 },
  ];
  for (const stem of stems) {
    curvedLine(ctx, potX, potY - 30, (potX + stem.x) / 2, stem.y + 46, stem.x, stem.y, '#2f6b45', 4);
    ellipse(ctx, stem.x, stem.y, 34 * stem.s, 25 * stem.s, '#3d8a56', stem.a);
    ellipse(ctx, stem.x - 6, stem.y - 6, 24 * stem.s, 16 * stem.s, '#4da368', stem.a);
    for (let slit = 0; slit < 3; slit++) {
      strokeLine(ctx, stem.x - 18 + slit * 16, stem.y + 12, stem.x - 8 + slit * 16, stem.y - 12, 'rgba(220,245,220,0.55)', 3);
    }
  }
  if (!later) {
    // The hero leaf, broad and glossy, centre of the difference.
    curvedLine(ctx, potX, potY - 34, 104, 268, 116, 216, '#2f6b45', 5);
    ellipse(ctx, 116, 196, 52, 40, '#357a4c', -0.18);
    ellipse(ctx, 106, 186, 38, 28, '#47955e', -0.18);
    ellipse(ctx, 94, 176, 18, 10, 'rgba(255,255,255,0.35)', -0.5);
    for (let slit = 0; slit < 4; slit++) {
      strokeLine(ctx, 82 + slit * 22, 222, 94 + slit * 22, 172, 'rgba(226,248,226,0.6)', 4);
    }
    strokeLine(ctx, 76, 214, 156, 180, '#2f6b45', 3);
  }
  polygon(ctx, [[potX - 34, potY - 34], [potX + 34, potY - 34], [potX + 26, potY + 22], [potX - 26, potY + 22]], '#a85a3d');
  fillRounded(ctx, potX - 38, potY - 44, 76, 15, 5, '#b96847');
  fillRounded(ctx, potX - 38, potY - 44, 76, 6, 3, 'rgba(255,255,255,0.25)');
  ellipse(ctx, potX, potY - 36, 30, 6, '#5a4632');
}

function orchidShelf(ctx, later, rng) {
  // Tiered shelves of orchids on the right wall.
  for (let tier = 0; tier < 3; tier++) {
    const shelfY = 196 + tier * 92;
    fillRounded(ctx, 372, shelfY, 176, 10, 3, '#6a4a34');
    fillRounded(ctx, 372, shelfY, 176, 4, 2, 'rgba(255,235,200,0.35)');
    for (let i = 0; i < 3; i++) {
      const px = 404 + i * 56;
      const isHero = tier === 0 && i === 1;
      // Arched stem with blooms; the hero orchid changes colour later.
      curvedLine(ctx, px, shelfY - 22, px - 16, shelfY - 62, px + 12, shelfY - 78, '#3d7a4c', 3);
      const bloom = isHero ? (later ? '#8a5fd4' : '#e86a9a') : pick(rng, ['#f2f0e6', '#f2b04e', '#e88bb0']);
      const bloomDark = isHero ? (later ? '#6a42b0' : '#c24a7a') : '#c9a86a';
      for (let b = 0; b < 4; b++) {
        const bx = px - 8 + b * 9;
        const by = shelfY - 66 - Math.sin(b * 0.9) * 10;
        for (let petal = 0; petal < 5; petal++) {
          const a = (petal / 5) * Math.PI * 2;
          ellipse(ctx, bx + Math.cos(a) * 6, by + Math.sin(a) * 6, 6.4, 4.4, bloom, a);
        }
        circle(ctx, bx, by, 3.2, bloomDark);
      }
      fernFronds(ctx, px, shelfY - 20, 0.42, '#4da368', '#357a4c', 5);
      polygon(ctx, [[px - 15, shelfY - 24], [px + 15, shelfY - 24], [px + 11, shelfY], [px - 11, shelfY]], pick(rng, ['#3e6a72', '#b45f3d', '#7a5aa8']));
    }
  }
}

function glasshouseFloor(ctx, later, rng) {
  // Chequered stone path between planted beds.
  verticalGradient(ctx, 0, 452, SCENE_W, 88, [[0, '#7fae82'], [1, '#5d8f66']]);
  polygon(ctx, [[218, 452], [350, 452], [402, 540], [166, 540]], '#d9c9a8');
  for (let row = 0; row < 4; row++) {
    const y = 462 + row * 21;
    const spread = 66 + row * 13;
    strokeLine(ctx, 284 - spread, y, 284 + spread, y, 'rgba(120,100,74,0.55)', 2.6);
    for (let col = -2; col <= 2; col++) {
      strokeLine(ctx, 284 + col * (spread / 2.4), y - 10, 284 + col * ((spread + 13) / 2.4), y + 11, 'rgba(120,100,74,0.4)', 2.2);
    }
  }
  speckle(ctx, rng, 80, 0, 456, SCENE_W, 80, 'rgba(255,255,230,0.28)', 0.8, 2.2);
  // Flower beds either side of the path.
  for (const bedX of [26, 428]) {
    ellipse(ctx, bedX + 58, 492, 66, 30, '#4a7d54');
    for (let i = 0; i < 26; i++) {
      const fx = bedX + rng() * 116;
      const fy = 470 + rng() * 44;
      circle(ctx, fx, fy, range(rng, 3, 5.6), pick(rng, ['#e86a9a', '#f2c14e', '#f6f0e2', '#e26a4a', '#b48ce0']));
      circle(ctx, fx, fy, 1.6, '#fff3c4');
    }
  }
  // Difference: three terracotta pots early, two later.
  pottedPlant(ctx, 452, 500, 0.72, '#4da368', '#357a4c');
  pottedPlant(ctx, 520, 500, 0.72, '#5db87a', '#3d8a56');
  if (!later) pottedPlant(ctx, 486, 468, 0.8, '#47955e', '#2f6b45');
  // Difference: the watering can moves along the path.
  const canX = later ? 352 : 292;
  softShadow(ctx, canX, 502, 30, 7, 0.25);
  fillRounded(ctx, canX - 20, 462, 42, 38, 8, '#3e8f86');
  fillRounded(ctx, canX - 20, 462, 42, 12, 6, '#54aca2');
  ellipse(ctx, canX + 1, 463, 13, 5, '#2a6b64');
  polygon(ctx, [[canX - 18, 486], [canX - 48, 462], [canX - 42, 452], [canX - 14, 472]], '#357a72');
  ellipse(ctx, canX - 46, 456, 9, 6, '#2a6b64', -0.6);
  ctx.strokeStyle = '#2a6b64';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(canX + 24, 480, 15, -1.2, 1.2);
  ctx.stroke();
  for (let drop = 0; drop < 5; drop++) {
    circle(ctx, canX - 56 - drop * 4, 466 + drop * 8, 2.2, 'rgba(140,200,235,0.9)');
  }
  // Difference: a cat sleeps by the bench early, then leaves.
  if (!later) {
    fillRounded(ctx, 92, 500, 116, 14, 5, '#8a6242');
    sleepingCat(ctx, 150, 492, 1.05, '#8a7a68', '#65584a');
  } else {
    fillRounded(ctx, 92, 500, 116, 14, 5, '#8a6242');
    fillRounded(ctx, 118, 486, 52, 16, 6, '#c65a6a');
    fillRounded(ctx, 118, 486, 52, 6, 3, 'rgba(255,255,255,0.3)');
  }
}

export function paintGreenhouse(ctx, later) {
  const rng = seededRandom(424242);
  glasshouseShell(ctx, rng);
  // Hanging baskets and vines from the roof ribs.
  for (const [hx, hy] of [[86, 128], [470, 118], [284, 96]]) {
    strokeLine(ctx, hx, hy - 66, hx, hy - 14, 'rgba(70,90,70,0.8)', 2.4);
    fernFronds(ctx, hx, hy - 8, 0.62, '#4da368', '#357a4c', 7);
    polygon(ctx, [[hx - 22, hy - 14], [hx + 22, hy - 14], [hx + 14, hy + 10], [hx - 14, hy + 10]], '#8a5a3d');
    for (let vine = 0; vine < 3; vine++) {
      const vx = hx - 16 + vine * 16;
      curvedLine(ctx, vx, hy + 8, vx - 8, hy + 44, vx + 4, hy + 74, '#3d8a56', 2.4);
      for (let leaf = 0; leaf < 4; leaf++) {
        ellipse(ctx, vx - 4 + (leaf % 2) * 9, hy + 24 + leaf * 15, 7, 4, '#4da368', leaf % 2 ? 0.7 : -0.7);
      }
    }
  }
  // Difference: a paper lantern hangs here early, taken down later.
  if (!later) {
    strokeLine(ctx, 196, 18, 196, 46, 'rgba(70,90,70,0.85)', 2.4);
    lantern(ctx, 196, 74, 24, '#f2c14e', '#c2922a');
  } else {
    strokeLine(ctx, 196, 18, 196, 52, 'rgba(70,90,70,0.85)', 2.4);
    circle(ctx, 196, 56, 3.4, '#8a6242');
  }
  lantern(ctx, 356, 66, 18, '#e88bb0', '#b85a82');
  strokeLine(ctx, 356, 18, 356, 44, 'rgba(70,90,70,0.85)', 2.4);
  monstera(ctx, later);
  orchidShelf(ctx, later, rng);
  // Central fountain with a stone cherub-ish bird bath.
  softShadow(ctx, 284, 446, 74, 14, 0.2);
  ellipse(ctx, 284, 428, 72, 20, '#9db8a8');
  ellipse(ctx, 284, 424, 64, 16, '#7fc4d4');
  ellipse(ctx, 284, 422, 46, 11, '#a8dcea');
  fillRounded(ctx, 272, 386, 24, 42, 6, '#8aa894');
  ellipse(ctx, 284, 384, 34, 11, '#9db8a8');
  ellipse(ctx, 284, 382, 28, 8, '#7fc4d4');
  for (let jet = -2; jet <= 2; jet++) {
    curvedLine(ctx, 284, 378, 284 + jet * 22, 336, 284 + jet * 34, 420, 'rgba(190,230,245,0.85)', 2.6);
  }
  circle(ctx, 284, 372, 7, '#8aa894');
  ellipse(ctx, 284, 360, 6, 9, '#9db8a8');
  // The painted plant sign on its post; the wording changes later.
  fillRounded(ctx, 326, 300, 8, 128, 3, '#6a4a34');
  fillRounded(ctx, 276, 238, 108, 50, 8, '#33503c');
  fillRounded(ctx, 281, 243, 98, 40, 6, '#3e6449');
  text(ctx, later ? 'PALMS' : 'FERNS', 330, 258, 25, '#f6ead2');
  text(ctx, 'mind the leaves', 330, 278, 12.5, '#cfe6cf', 'center', 600, 'Georgia, serif');
  // Difference: a butterfly arrives later, over the fountain.
  if (later) {
    const bx = 262;
    const by = 128;
    ellipse(ctx, bx - 17, by - 9, 19, 12, '#e88bb0', -0.55);
    ellipse(ctx, bx + 17, by - 9, 19, 12, '#e88bb0', 0.55);
    ellipse(ctx, bx - 13, by + 10, 14, 9, '#b48ce0', 0.5);
    ellipse(ctx, bx + 13, by + 10, 14, 9, '#b48ce0', -0.5);
    circle(ctx, bx - 19, by - 11, 4, '#fff3c4');
    circle(ctx, bx + 19, by - 11, 4, '#fff3c4');
    ellipse(ctx, bx, by, 4.6, 15, '#4a3550');
    circle(ctx, bx, by - 16, 5, '#4a3550');
    curvedLine(ctx, bx - 2, by - 19, bx - 14, by - 32, bx - 20, by - 30, '#4a3550', 2);
    curvedLine(ctx, bx + 2, by - 19, bx + 14, by - 32, bx + 20, by - 30, '#4a3550', 2);
    circle(ctx, bx - 20, by - 30, 2.6, '#4a3550');
    circle(ctx, bx + 20, by - 30, 2.6, '#4a3550');
  }
  // Ferns and hostas filling the middle ground.
  fernFronds(ctx, 196, 446, 1.0, '#4da368', '#357a4c');
  fernFronds(ctx, 372, 450, 0.9, '#5db87a', '#3d8a56');
  fernFronds(ctx, 60, 452, 0.85, '#47955e', '#2f6b45');
  pottedPlant(ctx, 222, 452, 0.8, '#4da368', '#357a4c', '#3e6a72');
  pottedPlant(ctx, 348, 456, 0.74, '#5db87a', '#3d8a56', '#7a5aa8');
  glasshouseFloor(ctx, later, rng);
}

// ------------------------------------------------------------------ cabin

function cabinWalls(ctx, rng) {
  verticalGradient(ctx, 0, 0, SCENE_W, SCENE_H, [[0, '#8a6242'], [1, '#6e4e30']]);
  // Horizontal log courses with knots and seams.
  for (let row = 0; row < 12; row++) {
    const y = row * 46;
    ctx.fillStyle = row % 2 ? 'rgba(255,226,180,0.07)' : 'rgba(40,24,12,0.1)';
    ctx.fillRect(0, y, SCENE_W, 46);
    strokeLine(ctx, 0, y + 45, SCENE_W, y + 45, 'rgba(46,30,16,0.65)', 3);
    strokeLine(ctx, 0, y + 4, SCENE_W, y + 4, 'rgba(255,230,190,0.16)', 2.4);
    for (let knot = 0; knot < 3; knot++) {
      const kx = rng() * SCENE_W;
      ellipse(ctx, kx, y + 22, 6, 4, 'rgba(70,44,24,0.55)');
      ellipse(ctx, kx, y + 22, 2.6, 1.8, 'rgba(46,30,16,0.7)');
    }
  }
  // Ceiling beams.
  for (const bx of [40, 196, 352, 508]) {
    fillRounded(ctx, bx - 13, 0, 26, 66, 4, '#54382a');
    fillRounded(ctx, bx - 13, 0, 8, 66, 4, 'rgba(255,230,190,0.14)');
  }
  fillRounded(ctx, 0, 52, SCENE_W, 16, 3, '#4a3220');
  // Floorboards.
  verticalGradient(ctx, 0, 452, SCENE_W, 88, [[0, '#7d5638'], [1, '#5d3f28']]);
  for (let i = 0; i < 10; i++) strokeLine(ctx, i * 64, 452, i * 64 - 20, 540, 'rgba(40,24,12,0.5)', 3);
  strokeLine(ctx, 0, 452, SCENE_W, 452, 'rgba(40,24,12,0.7)', 4);
}

function cabinWindow(ctx, later, rng) {
  // A big window onto snowy pines and peaks.
  const x = 96;
  const y = 88;
  const w = 168;
  const h = 168;
  fillRounded(ctx, x - 10, y - 10, w + 20, h + 20, 8, '#4a3220');
  verticalGradient(ctx, x, y, w, h, [[0, '#a8c8e4'], [0.6, '#d9e8f2'], [1, '#f2f6fa']]);
  polygon(ctx, [[x, y + 96], [x + 52, y + 38], [x + 104, y + 96]], '#7d9ab4');
  polygon(ctx, [[x + 34, y + 62], [x + 52, y + 38], [x + 72, y + 62], [x + 60, y + 56], [x + 52, y + 64], [x + 44, y + 56]], '#ffffff');
  polygon(ctx, [[x + 70, y + 104], [x + 126, y + 48], [x + w, y + 104]], '#8faec4');
  polygon(ctx, [[x + 108, y + 70], [x + 126, y + 48], [x + 146, y + 70], [x + 134, y + 64], [x + 126, y + 72], [x + 118, y + 64]], '#ffffff');
  // Pine trees in the snowfield.
  for (const [px, ps] of [[x + 22, 0.8], [x + 140, 0.95], [x + 58, 0.6], [x + 112, 0.66]]) {
    const base = y + h - 18;
    fillRounded(ctx, px - 3, base - 14 * ps, 6, 16 * ps, 2, '#5d4030');
    for (let tier = 0; tier < 3; tier++) {
      const tw = (30 - tier * 7) * ps;
      const ty = base - 12 * ps - tier * 22 * ps;
      polygon(ctx, [[px - tw, ty], [px + tw, ty], [px, ty - 30 * ps]], tier % 2 ? '#2f5d46' : '#386b50');
      polygon(ctx, [[px - tw * 0.5, ty - 12 * ps], [px + tw * 0.5, ty - 12 * ps], [px, ty - 30 * ps]], 'rgba(255,255,255,0.75)');
    }
  }
  ellipse(ctx, x + w / 2, y + h - 8, w / 2, 18, '#ffffff');
  speckle(ctx, rng, 46, x, y, w, h - 30, 'rgba(255,255,255,0.95)', 1, 2.6);
  // Difference: a snowman is built outside later.
  if (later) {
    const sx = x + 80;
    const sy = y + h - 16;
    softShadow(ctx, sx, sy + 2, 26, 6, 0.18);
    circle(ctx, sx, sy - 16, 21, '#ffffff');
    circle(ctx, sx, sy - 46, 15, '#ffffff');
    circle(ctx, sx, sy - 70, 11, '#ffffff');
    circle(ctx, sx - 3.6, sy - 73, 1.7, '#2b2430');
    circle(ctx, sx + 3.6, sy - 73, 1.7, '#2b2430');
    polygon(ctx, [[sx, sy - 69], [sx + 15, sy - 66], [sx, sy - 64]], '#e87a3a');
    fillRounded(ctx, sx - 12, sy - 60, 24, 7, 3, '#c65a4a');
    fillRounded(ctx, sx + 6, sy - 54, 8, 20, 3, '#c65a4a');
    strokeLine(ctx, sx - 18, sy - 48, sx - 36, sy - 62, '#6e4e30', 3.4);
    strokeLine(ctx, sx + 18, sy - 48, sx + 36, sy - 58, '#6e4e30', 3.4);
    circle(ctx, sx, sy - 48, 2.4, '#2b2430');
    circle(ctx, sx, sy - 38, 2.4, '#2b2430');
  }
  // Frame bars and frosty corners.
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, '#4a3220', 7);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, '#4a3220', 7);
  for (const [fx, fy] of [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]]) {
    radialGlow(ctx, fx, fy, 30, 'rgba(255,255,255,0.75)', 'rgba(255,255,255,0)');
  }
  // Curtains tied back.
  for (const side of [0, 1]) {
    const cx = side ? x + w + 4 : x - 4;
    const dir = side ? 1 : -1;
    polygon(ctx, [
      [cx, y - 12], [cx + dir * 30, y - 12], [cx + dir * 12, y + 84],
      [cx + dir * 26, y + h + 10], [cx, y + h + 10],
    ], '#a84a44');
    for (let fold = 0; fold < 3; fold++) {
      curvedLine(ctx, cx + dir * (6 + fold * 8), y - 8, cx + dir * (4 + fold * 5), y + 80, cx + dir * (6 + fold * 7), y + h + 6, 'rgba(70,24,22,0.45)', 2.6);
    }
    ellipse(ctx, cx + dir * 13, y + 86, 9, 6, '#d9a441');
  }
  // Sill with a candle and a tiny plant.
  fillRounded(ctx, x - 16, y + h + 8, w + 32, 12, 4, '#5d4030');
  pottedPlant(ctx, x + 24, y + h + 8, 0.5, '#4da368', '#357a4c', '#3e6a72');
  fillRounded(ctx, x + w - 34, y + h - 16, 12, 24, 3, '#f2ead8');
  radialGlow(ctx, x + w - 28, y + h - 24, 26, 'rgba(255,205,120,0.8)', 'rgba(255,205,120,0)');
  ellipse(ctx, x + w - 28, y + h - 23, 4.6, 8, '#ffb84e');
  ellipse(ctx, x + w - 28, y + h - 21, 2.2, 4.6, '#fff0c0');
}

function cabinFireplace(ctx, later, rng) {
  // Stone fireplace on the left wall.
  const x = 36;
  const y = 292;
  fillRounded(ctx, x, y, 168, 168, 8, '#7a7268');
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const sx = x + 8 + col * 40 + (row % 2) * 18;
      if (sx > x + 128) continue;
      fillRounded(ctx, sx, y + 8 + row * 26, 34, 20, 7, pick(rng, ['#8a8178', '#6e665c', '#948a7e', '#7d746a']));
    }
  }
  // Arched firebox.
  ctx.fillStyle = '#2b1d16';
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 160);
  ctx.lineTo(x + 34, y + 84);
  ctx.quadraticCurveTo(x + 84, y + 34, x + 134, y + 84);
  ctx.lineTo(x + 134, y + 160);
  ctx.closePath();
  ctx.fill();
  radialGlow(ctx, x + 84, y + 118, 76, later ? 'rgba(110,220,205,0.55)' : 'rgba(255,160,80,0.6)', 'rgba(255,160,80,0)');
  // Logs and embers.
  for (const [lx, ly, a] of [[x + 52, y + 146, 0.16], [x + 84, y + 152, -0.1], [x + 110, y + 144, 0.3]]) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(a);
    fillRounded(ctx, -26, -7, 52, 14, 7, '#5d3a24');
    ellipse(ctx, -26, 0, 6, 7, '#c9a878');
    ellipse(ctx, -26, 0, 3, 3.6, '#a8845c');
    ctx.restore();
  }
  speckle(ctx, rng, 22, x + 44, y + 138, 82, 16, later ? 'rgba(140,240,220,0.95)' : 'rgba(255,190,110,0.95)', 1.2, 2.8);
  // Difference: the flames burn orange early, ghostly teal later.
  const flameOuter = later ? '#2ea8a0' : '#e86a2e';
  const flameMid = later ? '#5dd4c4' : '#f59a3c';
  const flameCore = later ? '#c8fff2' : '#ffe9a8';
  for (const [fx, fh, fw] of [[x + 60, 62, 17], [x + 84, 84, 21], [x + 108, 58, 16]]) {
    ctx.fillStyle = flameOuter;
    ctx.beginPath();
    ctx.moveTo(fx - fw, y + 148);
    ctx.quadraticCurveTo(fx - fw * 0.7, y + 148 - fh * 0.55, fx + 3, y + 148 - fh);
    ctx.quadraticCurveTo(fx + fw * 0.8, y + 148 - fh * 0.5, fx + fw, y + 148);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = flameMid;
    ctx.beginPath();
    ctx.moveTo(fx - fw * 0.62, y + 148);
    ctx.quadraticCurveTo(fx - fw * 0.4, y + 148 - fh * 0.42, fx + 2, y + 148 - fh * 0.72);
    ctx.quadraticCurveTo(fx + fw * 0.5, y + 148 - fh * 0.38, fx + fw * 0.62, y + 148);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, fx, y + 140, fw * 0.34, fh * 0.2, flameCore);
  }
  // Mantel shelf with garland, stockings and a lantern.
  fillRounded(ctx, x - 8, y - 16, 184, 16, 5, '#54382a');
  for (let i = 0; i < 12; i++) {
    ellipse(ctx, x + 6 + i * 14, y - 4 + Math.sin(i * 1.2) * 3, 10, 6, i % 2 ? '#2f6b45' : '#3d8a56', 0.4);
    if (i % 3 === 0) circle(ctx, x + 6 + i * 14, y + 1, 3.4, '#d94f55');
  }
  for (const [sx, colour] of [[x + 38, '#c65a4a'], [x + 122, '#3e7d8c']]) {
    polygon(ctx, [[sx, y], [sx + 20, y], [sx + 20, y + 30], [sx + 30, y + 42], [sx + 18, y + 52], [sx, y + 40]], colour);
    fillRounded(ctx, sx - 2, y - 4, 24, 10, 4, '#f6efe2');
  }
  lantern(ctx, x + 84, y - 42, 17, '#f2c14e', '#c2922a');
  // Log basket beside the hearth.
  polygon(ctx, [[x + 176, 428], [x + 232, 428], [x + 222, 466], [x + 186, 466]], '#8a6242');
  for (let i = 0; i < 4; i++) strokeLine(ctx, x + 182 + i * 13, 430, x + 188 + i * 11, 464, 'rgba(60,38,20,0.5)', 2.6);
  for (const lx of [x + 192, x + 212]) {
    ctx.save();
    ctx.translate(lx, 424);
    ctx.rotate(0.5);
    fillRounded(ctx, -8, -26, 16, 34, 7, '#6e4a2e');
    ellipse(ctx, 0, -26, 8, 5, '#c9a878');
    ctx.restore();
  }
}

export function paintCabin(ctx, later) {
  const rng = seededRandom(909090);
  cabinWalls(ctx, rng);
  cabinWindow(ctx, later, rng);
  // Difference: the framed painting trades its sun for a moon.
  fillRounded(ctx, 300, 104, 84, 92, 5, '#54382a');
  fillRounded(ctx, 306, 110, 72, 80, 3, later ? '#2b2c5a' : '#f6cf9e');
  polygon(ctx, [[306, 190], [332, 142], [356, 190]], later ? '#3d4478' : '#7d9a72');
  polygon(ctx, [[334, 190], [356, 152], [378, 190]], later ? '#323a6a' : '#688a60');
  if (later) {
    crescentMoon(ctx, 338, 134, 13, '#f7ead0', '#2b2c5a', 0.42);
    speckle(ctx, seededRandom(7), 18, 310, 114, 64, 44, 'rgba(255,244,214,0.9)', 0.7, 1.5);
  } else {
    circle(ctx, 338, 134, 13, '#f59a3c');
    circle(ctx, 338, 134, 9, '#ffd98a');
  }
  ellipse(ctx, 342, 186, 30, 7, later ? '#4a5488' : '#8fb87e');
  // Difference: the wall clock jumps from seven to half past nine.
  circle(ctx, 472, 140, 37, '#54382a');
  circle(ctx, 472, 140, 31, '#f6efe2');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, 472 + Math.cos(a) * 25, 140 + Math.sin(a) * 25, 472 + Math.cos(a) * 29, 140 + Math.sin(a) * 29, '#6e5638', i % 3 === 0 ? 3.4 : 2);
  }
  const hourAngle = later ? ((9.5 / 12) * Math.PI * 2 - Math.PI / 2) : ((7 / 12) * Math.PI * 2 - Math.PI / 2);
  const minuteAngle = later ? Math.PI / 2 : -Math.PI / 2;
  strokeLine(ctx, 472, 140, 472 + Math.cos(hourAngle) * 17, 140 + Math.sin(hourAngle) * 17, '#3a2c20', 4.6);
  strokeLine(ctx, 472, 140, 472 + Math.cos(minuteAngle) * 24, 140 + Math.sin(minuteAngle) * 24, '#3a2c20', 3.2);
  circle(ctx, 472, 140, 3.6, '#c65a4a');
  // Bookshelf with the big book that changes its cover.
  fillRounded(ctx, 404, 238, 140, 168, 6, '#54382a');
  for (let shelf = 0; shelf < 3; shelf++) {
    const shelfY = 252 + shelf * 52;
    fillRounded(ctx, 412, shelfY + 40, 124, 8, 3, '#6e4a2e');
    bookRow(ctx, 414, shelfY, shelf === 1 ? 66 : 120, 40, rng, ['#a84a44', '#3e7d8c', '#5d8c5a', '#c98a3a', '#7a5aa8', '#8c5a44']);
    if (shelf === 0) {
      ellipse(ctx, 516, shelfY + 26, 13, 15, '#3e6a72');
      fillRounded(ctx, 508, shelfY + 6, 16, 8, 3, '#33565e');
    }
    if (shelf === 2) {
      fillRounded(ctx, 496, shelfY + 18, 34, 22, 4, '#8a6242');
      circle(ctx, 513, shelfY + 29, 4, '#d9a441');
    }
  }
  // Difference: the tall book leaning on the middle shelf.
  ctx.save();
  ctx.translate(508, 344);
  ctx.rotate(0.1);
  fillRounded(ctx, -17, -52, 34, 52, 4, later ? '#3e8f86' : '#c23a4a');
  fillRounded(ctx, -17, -52, 9, 52, 4, 'rgba(0,0,0,0.2)');
  star(ctx, 2, -34, 9, '#f6d98a');
  fillRounded(ctx, -9, -16, 24, 4, 2, '#f6d98a');
  fillRounded(ctx, -9, -8, 24, 4, 2, '#f6d98a');
  ctx.restore();
  // Difference: a bundle of herbs hangs by the shelf, picked later.
  if (!later) {
    strokeLine(ctx, 524, 196, 524, 214, '#c9a86a', 2.6);
    for (let i = 0; i < 7; i++) {
      const a = -0.7 + i * 0.23;
      curvedLine(ctx, 524, 216, 524 + Math.sin(a) * 22, 240, 524 + Math.sin(a) * 30, 266, '#4a7d4a', 3);
      ellipse(ctx, 524 + Math.sin(a) * 28, 258, 9, 5, i % 2 ? '#5d9d52' : '#3d7a44', a + 1.2);
    }
    fillRounded(ctx, 516, 210, 16, 10, 3, '#a84a44');
  } else {
    strokeLine(ctx, 524, 196, 524, 222, '#c9a86a', 2.6);
    circle(ctx, 524, 226, 3.4, '#8a6242');
  }
  cabinFireplace(ctx, later, rng);
  // Armchair with a checked blanket.
  softShadow(ctx, 486, 508, 62, 12, 0.25);
  fillRounded(ctx, 438, 402, 96, 78, 18, '#7a4a5a');
  fillRounded(ctx, 450, 414, 72, 56, 14, '#8c5a6a');
  fillRounded(ctx, 426, 438, 30, 62, 13, '#6e4050');
  fillRounded(ctx, 516, 438, 30, 62, 13, '#6e4050');
  fillRounded(ctx, 452, 464, 68, 30, 10, '#96687a');
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, 456 + i * 17, 466, 456 + i * 17, 492, 'rgba(246,220,200,0.5)', 3);
    strokeLine(ctx, 454, 470 + i * 7, 518, 470 + i * 7, 'rgba(246,220,200,0.35)', 3);
  }
  fillRounded(ctx, 444, 496, 12, 16, 3, '#4a3220');
  fillRounded(ctx, 516, 496, 12, 16, 3, '#4a3220');
  // Side table with a lamp and an open book.
  ellipse(ctx, 396, 438, 40, 10, '#6e4a2e');
  fillRounded(ctx, 390, 438, 12, 56, 4, '#54382a');
  ellipse(ctx, 396, 498, 26, 7, '#54382a');
  radialGlow(ctx, 382, 398, 62, 'rgba(255,205,130,0.75)', 'rgba(255,205,130,0)');
  polygon(ctx, [[362, 414], [402, 414], [392, 380], [372, 380]], '#f2c98a');
  fillRounded(ctx, 379, 414, 6, 24, 3, '#4a3220');
  polygon(ctx, [[400, 432], [420, 426], [420, 440], [400, 444]], '#f6efe2');
  polygon(ctx, [[400, 432], [382, 426], [382, 440], [400, 444]], '#efe4ce');
  strokeLine(ctx, 400, 432, 400, 444, '#c9b8a0', 2);
  // Low table in the middle with cocoa and biscuits.
  softShadow(ctx, 302, 466, 76, 13, 0.25);
  ellipse(ctx, 302, 428, 78, 17, '#7d5638');
  ellipse(ctx, 302, 424, 78, 17, '#96684a');
  for (const lx of [248, 356]) fillRounded(ctx, lx - 6, 436, 12, 30, 4, '#54382a');
  // Difference: the steaming cocoa mug, finished later.
  if (!later) {
    fillRounded(ctx, 288, 394, 30, 26, 6, '#c65a4a');
    ellipse(ctx, 303, 395, 15, 5, '#6e4230');
    ellipse(ctx, 303, 394, 11, 3.6, '#8a5a40');
    ctx.strokeStyle = '#c65a4a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(322, 407, 9, -1.2, 1.2);
    ctx.stroke();
    star(ctx, 303, 408, 7, '#f6d98a');
    curvedLine(ctx, 297, 386, 292, 372, 298, 360, 'rgba(255,255,255,0.75)', 3);
    curvedLine(ctx, 309, 386, 314, 372, 308, 360, 'rgba(255,255,255,0.75)', 3);
  } else {
    ellipse(ctx, 303, 420, 19, 6, '#e8dcc4');
    ellipse(ctx, 303, 419, 13, 4, 'rgba(140,100,70,0.5)');
  }
  ellipse(ctx, 348, 420, 22, 7, '#e8dcc4');
  for (const [bx, by] of [[340, 416], [354, 414], [347, 410]]) {
    circle(ctx, bx, by, 8, '#c98a4e');
    speckle(ctx, seededRandom(bx), 5, bx - 5, by - 5, 10, 10, '#6e4230', 0.8, 1.4);
  }
  fillRounded(ctx, 244, 408, 26, 18, 3, '#3e7d8c');
  fillRounded(ctx, 244, 408, 26, 6, 3, '#f6d98a');
  // Difference: the rug is rewoven from stripes to diamonds.
  polygon(ctx, [[238, 468], [452, 468], [486, 532], [204, 532]], '#a84a44');
  polygon(ctx, [[252, 476], [438, 476], [464, 524], [226, 524]], '#c65a4a');
  if (!later) {
    for (let i = 0; i < 5; i++) {
      const y = 482 + i * 10;
      strokeLine(ctx, 240 - i * 4, y, 450 + i * 4, y, i % 2 ? '#f2d492' : '#7a3a4a', 4.6);
    }
  } else {
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        const dx = 272 + col * 38 + row * 18;
        const dy = 490 + row * 24;
        polygon(ctx, [[dx, dy - 11], [dx + 14, dy], [dx, dy + 11], [dx - 14, dy]], row % 2 ? '#f2d492' : '#7a3a4a');
        circle(ctx, dx, dy, 3.4, '#f6efe2');
      }
    }
  }
  // Difference: the ginger cat by the hearth, gone later.
  if (!later) sittingCat(ctx, 214, 502, 0.98, '#e08a4a', '#b35f2a');
  else {
    ellipse(ctx, 214, 500, 34, 10, '#7a5a8c');
    ellipse(ctx, 214, 496, 28, 8, '#8c6aa0');
    circle(ctx, 238, 492, 8, '#c65a6a');
    curvedLine(ctx, 244, 488, 258, 496, 252, 506, '#c65a6a', 2.4);
  }
  // Firewood stack and snow boots by the door side.
  crate(ctx, 24, 486, 44, '#a87c50', '#6e4e30');
  for (const bx of [516, 540]) {
    fillRounded(ctx, bx - 9, 492, 18, 34, 6, '#4a5a6a');
    fillRounded(ctx, bx - 9, 518, 24, 10, 4, '#37424e');
    fillRounded(ctx, bx - 9, 492, 18, 8, 4, '#f6efe2');
  }
}

// ------------------------------------------------------------ observatory

function observatoryShell(ctx, rng) {
  verticalGradient(ctx, 0, 0, SCENE_W, SCENE_H, [[0, '#2e2c52'], [0.6, '#3a3766'], [1, '#2a2850']]);
  // Stone wall blocks.
  for (let row = 0; row < 9; row++) {
    const y = row * 62;
    strokeLine(ctx, 0, y, SCENE_W, y, 'rgba(16,14,38,0.55)', 3);
    for (let col = 0; col < 5; col++) {
      const x = col * 124 + (row % 2) * 58;
      strokeLine(ctx, x, y, x, y + 62, 'rgba(16,14,38,0.4)', 2.6);
    }
  }
  speckle(ctx, rng, 90, 0, 0, SCENE_W, SCENE_H, 'rgba(200,205,255,0.14)', 0.8, 2);
  // The great arched dome window.
  const wx = 196;
  const wy = 34;
  const ww = 176;
  const wh = 176;
  ctx.fillStyle = '#1c1a40';
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 70);
  ctx.quadraticCurveTo(wx, wy - 6, wx + ww / 2, wy - 6);
  ctx.quadraticCurveTo(wx + ww, wy - 6, wx + ww, wy + 70);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  verticalGradient(ctx, wx, wy, ww, wh, [[0, '#141232'], [0.7, '#2a2a5e'], [1, '#3d3a78']]);
  speckle(ctx, rng, 90, wx, wy, ww, wh, 'rgba(255,244,214,0.95)', 0.7, 2);
  speckle(ctx, rng, 30, wx, wy, ww, wh, 'rgba(170,195,255,0.8)', 0.6, 1.5);
  // Difference: the moon fills between watches.
  radialGlow(ctx, 284, 104, 82, 'rgba(255,240,200,0.55)', 'rgba(255,240,200,0)');
  if (ctx.__laterMoon) {
    circle(ctx, 284, 104, 31, '#f7ead0');
    circle(ctx, 273, 94, 6, 'rgba(205,190,160,0.7)');
    circle(ctx, 294, 114, 5, 'rgba(205,190,160,0.6)');
    circle(ctx, 296, 90, 3.6, 'rgba(205,190,160,0.55)');
  } else {
    crescentMoon(ctx, 284, 104, 31, '#f7ead0', '#1e1c48', 0.42);
  }
  // A shooting star and the Milky Way smudge.
  strokeLine(ctx, 222, 62, 258, 84, 'rgba(255,255,255,0.9)', 2.6);
  circle(ctx, 222, 62, 3, '#ffffff');
  for (let i = 0; i < 12; i++) {
    ellipse(ctx, 230 + i * 10, 170 - i * 6, 26, 9, 'rgba(200,205,255,0.1)', -0.5);
  }
  ctx.restore();
  // Window frame and mullions.
  ctx.strokeStyle = '#17142e';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 70);
  ctx.quadraticCurveTo(wx, wy - 6, wx + ww / 2, wy - 6);
  ctx.quadraticCurveTo(wx + ww, wy - 6, wx + ww, wy + 70);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.stroke();
  strokeLine(ctx, wx + ww / 2, wy + 2, wx + ww / 2, wy + wh, '#17142e', 6);
  strokeLine(ctx, wx, wy + 96, wx + ww, wy + 96, '#17142e', 6);
  strokeLine(ctx, wx + 8, wy + 48, wx + ww - 8, wy + 48, '#17142e', 4);
  fillRounded(ctx, wx - 14, wy + wh, ww + 28, 14, 5, '#241f4a');
  // Floorboards in deep indigo-stained wood.
  verticalGradient(ctx, 0, 458, SCENE_W, 82, [[0, '#3a3260'], [1, '#2a2450']]);
  for (let i = 0; i < 10; i++) strokeLine(ctx, i * 64, 458, i * 64 - 18, 540, 'rgba(14,12,34,0.55)', 3);
  strokeLine(ctx, 0, 458, SCENE_W, 458, 'rgba(14,12,34,0.8)', 4);
}

function bookshelfWall(ctx, x, y, w, shelves, rng, heroBook) {
  fillRounded(ctx, x, y, w, shelves * 62 + 16, 7, '#241f4a');
  fillRounded(ctx, x + 5, y + 5, w - 10, shelves * 62 + 6, 5, '#2e2858');
  for (let shelf = 0; shelf < shelves; shelf++) {
    const shelfY = y + 12 + shelf * 62;
    fillRounded(ctx, x + 8, shelfY + 46, w - 16, 8, 3, '#453d78');
    if (heroBook && shelf === 1) {
      bookRow(ctx, x + 12, shelfY, w - 58, 46, rng, ['#7a4a8c', '#3e6a9e', '#a84a5a', '#4a8c7a', '#c98a3a', '#5d5aa8']);
    } else {
      bookRow(ctx, x + 12, shelfY, w - 26, 46, rng, ['#7a4a8c', '#3e6a9e', '#a84a5a', '#4a8c7a', '#c98a3a', '#5d5aa8', '#8c5a7a']);
    }
  }
}

function telescope(ctx, later) {
  // A brass telescope on a tripod, aimed at the dome window.
  softShadow(ctx, 414, 486, 72, 13, 0.3);
  for (const [fx, fy] of [[362, 486], [414, 492], [466, 486]]) {
    strokeLine(ctx, 414, 412, fx, fy, '#4a3a5a', 7);
    circle(ctx, fx, fy, 5, '#2e2440');
  }
  circle(ctx, 414, 410, 13, '#6a5a8c');
  circle(ctx, 414, 410, 7, '#8a7ab0');
  ctx.save();
  ctx.translate(414, 402);
  ctx.rotate(-0.62);
  // Main tube with rings; the wide band is repainted later.
  fillRounded(ctx, -96, -17, 192, 34, 15, '#b08a4a');
  fillRounded(ctx, -96, -17, 192, 12, 6, 'rgba(255,240,200,0.5)');
  fillRounded(ctx, -96, 6, 192, 11, 5, 'rgba(90,60,24,0.45)');
  fillRounded(ctx, 62, -21, 40, 42, 10, '#8a6a34');
  ellipse(ctx, 102, 0, 8, 19, '#5d8ab4');
  ellipse(ctx, 102, 0, 5, 13, '#a8d4f0');
  ellipse(ctx, 100, -5, 2.4, 5, 'rgba(255,255,255,0.9)');
  fillRounded(ctx, -112, -9, 20, 18, 6, '#6a5a8c');
  ellipse(ctx, -112, 0, 4, 7, '#2e2440');
  // Difference: the decorative band around the tube.
  fillRounded(ctx, -24, -19, 34, 38, 8, later ? '#c23a4a' : '#3e8f86');
  star(ctx, -7, 0, 10, '#f6d98a');
  fillRounded(ctx, 28, -19, 10, 38, 4, '#8a6a34');
  fillRounded(ctx, -58, -19, 10, 38, 4, '#8a6a34');
  // Finder scope on top.
  fillRounded(ctx, 6, -32, 62, 11, 5, '#8a6a34');
  ellipse(ctx, 68, -26.5, 4, 5.5, '#a8d4f0');
  ctx.restore();
}

export function paintObservatory(ctx, later) {
  const rng = seededRandom(313131);
  ctx.__laterMoon = later;
  observatoryShell(ctx, rng);
  delete ctx.__laterMoon;
  // Tall bookshelves flanking the window.
  bookshelfWall(ctx, 14, 232, 150, 3, rng, false);
  bookshelfWall(ctx, 404, 232, 150, 3, rng, true);
  // Difference: the tall book at the end of the right shelf.
  ctx.save();
  ctx.translate(516, 352);
  ctx.rotate(0.06);
  fillRounded(ctx, -15, -58, 30, 58, 4, later ? '#e87a3a' : '#3e9e6a');
  fillRounded(ctx, -15, -58, 8, 58, 4, 'rgba(0,0,0,0.22)');
  crescentMoon(ctx, 2, -40, 9, '#f6d98a', later ? '#e87a3a' : '#3e9e6a', 0.45);
  fillRounded(ctx, -7, -18, 20, 4, 2, '#f6d98a');
  fillRounded(ctx, -7, -9, 20, 4, 2, '#f6d98a');
  ctx.restore();
  // Ladder leaning on the left shelves.
  ctx.save();
  ctx.translate(178, 470);
  ctx.rotate(0.16);
  fillRounded(ctx, -22, -238, 9, 238, 4, '#6a5638');
  fillRounded(ctx, 14, -238, 9, 238, 4, '#6a5638');
  for (let rung = 0; rung < 7; rung++) {
    fillRounded(ctx, -20, -222 + rung * 33, 42, 7, 3, '#8a7250');
  }
  ctx.restore();
  // Difference: the star chart gains a bright new star and its lines.
  fillRounded(ctx, 66, 92, 144, 152, 6, '#17142e');
  fillRounded(ctx, 72, 98, 132, 140, 4, '#232052');
  speckle(ctx, seededRandom(55), 44, 78, 104, 120, 128, 'rgba(255,244,214,0.75)', 0.7, 1.7);
  const constellation = [[96, 196], [118, 160], [138, 178], [158, 138], [182, 152]];
  for (let i = 0; i < constellation.length - 1; i++) {
    strokeLine(ctx, constellation[i][0], constellation[i][1], constellation[i + 1][0], constellation[i + 1][1], 'rgba(170,195,255,0.75)', 2.2);
  }
  for (const [sx, sy] of constellation) {
    star(ctx, sx, sy, 7, '#ffe9a8');
    circle(ctx, sx, sy, 2.4, '#fff8e0');
  }
  if (later) {
    strokeLine(ctx, 138, 178, 138, 124, 'rgba(255,180,220,0.9)', 2.6);
    strokeLine(ctx, 158, 138, 138, 124, 'rgba(255,180,220,0.9)', 2.6);
    radialGlow(ctx, 138, 124, 30, 'rgba(255,170,220,0.8)', 'rgba(255,170,220,0)');
    star(ctx, 138, 124, 13, '#ffb3e0');
    circle(ctx, 138, 124, 4, '#fff0fa');
  }
  circle(ctx, 138, 168, 52, 'rgba(0,0,0,0)');
  ctx.strokeStyle = 'rgba(200,205,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(138, 168, 54, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(138, 168, 54, 20, 0.4, 0, Math.PI * 2);
  ctx.stroke();
  text(ctx, 'the wanderer', 138, 228, 13, '#c9cdf5', 'center', 600, 'Georgia, serif');
  // Difference: the owl on the right shelf top, gone later.
  fillRounded(ctx, 428, 158, 112, 10, 4, '#453d78');
  bookRow(ctx, 434, 116, 44, 42, rng, ['#a84a5a', '#3e6a9e', '#c98a3a']);
  if (!later) {
    const ox = 500;
    const oy = 158;
    ellipse(ctx, ox, oy - 26, 21, 27, '#8a6a4a');
    ellipse(ctx, ox, oy - 18, 14, 19, '#c9a878');
    for (let i = 0; i < 4; i++) {
      curvedLine(ctx, ox - 9 + i * 6, oy - 30, ox - 6 + i * 6, oy - 22, ox - 9 + i * 6, oy - 14, '#8a6a4a', 2);
    }
    polygon(ctx, [[ox - 18, oy - 46], [ox - 14, oy - 62], [ox - 4, oy - 50]], '#8a6a4a');
    polygon(ctx, [[ox + 18, oy - 46], [ox + 14, oy - 62], [ox + 4, oy - 50]], '#8a6a4a');
    circle(ctx, ox - 8, oy - 42, 8.6, '#f2ead8');
    circle(ctx, ox + 8, oy - 42, 8.6, '#f2ead8');
    circle(ctx, ox - 8, oy - 42, 4.2, '#2b2430');
    circle(ctx, ox + 8, oy - 42, 4.2, '#2b2430');
    circle(ctx, ox - 9.4, oy - 43.6, 1.4, '#ffffff');
    circle(ctx, ox + 6.6, oy - 43.6, 1.4, '#ffffff');
    polygon(ctx, [[ox - 4, oy - 34], [ox + 4, oy - 34], [ox, oy - 28]], '#e87a3a');
    ellipse(ctx, ox - 20, oy - 24, 7, 17, '#75573c', 0.25);
    ellipse(ctx, ox + 20, oy - 24, 7, 17, '#75573c', -0.25);
    strokeLine(ctx, ox - 8, oy - 1, ox - 8, oy + 3, '#e8a13c', 3);
    strokeLine(ctx, ox + 8, oy - 1, ox + 8, oy + 3, '#e8a13c', 3);
  } else {
    // A small stack of books where the owl sat.
    fillRounded(ctx, 478, 146, 46, 12, 3, '#7a4a8c');
    fillRounded(ctx, 484, 134, 36, 12, 3, '#3e6a9e');
    fillRounded(ctx, 490, 122, 26, 12, 3, '#a84a5a');
  }
  // Difference: the hanging banner names a different visitor.
  strokeLine(ctx, 206, 210, 362, 210, '#17142e', 4);
  polygon(ctx, [[214, 210], [354, 210], [344, 252], [284, 240], [224, 252]], '#4a3a8c');
  polygon(ctx, [[214, 210], [354, 210], [350, 226], [218, 226]], '#5d4aa8');
  for (let i = 0; i < 7; i++) star(ctx, 232 + i * 17, 218, 4.6, '#f6d98a');
  text(ctx, later ? 'COMET' : 'ORBIT', 284, 237, 24, '#f6ead2');
  // Desk with papers, an inkwell and the hourglass.
  softShadow(ctx, 284, 466, 104, 14, 0.3);
  fillRounded(ctx, 196, 356, 176, 14, 5, '#4a3a6a');
  fillRounded(ctx, 196, 356, 176, 5, 2, 'rgba(220,215,255,0.3)');
  for (const lx of [208, 348]) {
    fillRounded(ctx, lx, 370, 14, 88, 4, '#382e58');
    fillRounded(ctx, lx - 4, 452, 22, 8, 3, '#2e2650');
  }
  fillRounded(ctx, 222, 384, 124, 34, 5, '#40366a');
  circle(ctx, 252, 401, 4.6, '#d9c98a');
  circle(ctx, 316, 401, 4.6, '#d9c98a');
  // Scattered star papers.
  for (const [px, py, a] of [[232, 344, -0.12], [262, 340, 0.09], [318, 346, -0.05]]) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    fillRounded(ctx, -24, -15, 48, 30, 3, '#efe8d4');
    speckle(ctx, seededRandom(px), 9, -20, -11, 40, 22, '#6a6fd4', 0.9, 1.8);
    strokeLine(ctx, -18, 8, 18, 8, 'rgba(106,111,212,0.6)', 2);
    ctx.restore();
  }
  fillRounded(ctx, 338, 336, 16, 20, 4, '#232052');
  ellipse(ctx, 346, 336, 8, 3.6, '#17142e');
  strokeLine(ctx, 350, 334, 366, 312, '#d9d2c0', 2.6);
  polygon(ctx, [[366, 312], [374, 300], [368, 314]], 'rgba(240,240,250,0.9)');
  // Difference: the hourglass, full above early and run out later.
  const hx = 368;
  const hy = 322;
  fillRounded(ctx, hx - 17, hy - 34, 34, 8, 3, '#8a6a34');
  fillRounded(ctx, hx - 17, hy + 26, 34, 8, 3, '#8a6a34');
  for (const px of [hx - 14, hx + 14]) strokeLine(ctx, px, hy - 28, px, hy + 28, '#8a6a34', 4);
  ctx.fillStyle = 'rgba(200,225,250,0.4)';
  ctx.beginPath();
  ctx.moveTo(hx - 12, hy - 26);
  ctx.quadraticCurveTo(hx - 3, hy - 8, hx - 2, hy);
  ctx.quadraticCurveTo(hx - 3, hy + 8, hx - 12, hy + 26);
  ctx.lineTo(hx + 12, hy + 26);
  ctx.quadraticCurveTo(hx + 3, hy + 8, hx + 2, hy);
  ctx.quadraticCurveTo(hx + 3, hy - 8, hx + 12, hy - 26);
  ctx.closePath();
  ctx.fill();
  if (!later) {
    polygon(ctx, [[hx - 10, hy - 24], [hx + 10, hy - 24], [hx + 3, hy - 4], [hx - 3, hy - 4]], '#f2c14e');
    strokeLine(ctx, hx, hy - 2, hx, hy + 18, '#f2c14e', 2.2);
    polygon(ctx, [[hx - 8, hy + 24], [hx + 8, hy + 24], [hx, hy + 14]], '#f2c14e');
  } else {
    polygon(ctx, [[hx - 11, hy + 24], [hx + 11, hy + 24], [hx + 6, hy + 8], [hx - 6, hy + 8]], '#f2c14e');
    ellipse(ctx, hx, hy + 10, 7, 3, '#ffd98a');
  }
  telescope(ctx, later);
  // The great globe on its stand; its oceans turn violet later.
  softShadow(ctx, 112, 502, 52, 11, 0.3);
  fillRounded(ctx, 104, 462, 16, 34, 5, '#4a3a6a');
  ellipse(ctx, 112, 500, 34, 9, '#382e58');
  ctx.strokeStyle = '#b08a4a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(112, 424, 46, Math.PI * 0.72, Math.PI * 1.62);
  ctx.stroke();
  circle(ctx, 112, 424, 42, later ? '#7a5fd4' : '#3e8fa8');
  const land = later ? '#5dd4a8' : '#7ab86a';
  ellipse(ctx, 92, 404, 20, 13, land, -0.4);
  ellipse(ctx, 128, 398, 15, 10, land, 0.3);
  ellipse(ctx, 104, 438, 17, 12, land, 0.2);
  ellipse(ctx, 136, 434, 11, 8, land, -0.3);
  ellipse(ctx, 84, 428, 9, 7, land, 0.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.8;
  for (const ry of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.ellipse(112, 424 + ry, Math.sqrt(42 * 42 - ry * ry), 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ellipse(ctx, 94, 402, 16, 9, 'rgba(255,255,255,0.4)', -0.6);
  // Difference: three candles early, two later, on a side table.
  ellipse(ctx, 214, 470, 44, 10, '#4a3a6a');
  fillRounded(ctx, 208, 470, 12, 34, 4, '#382e58');
  ellipse(ctx, 214, 506, 26, 7, '#2e2650');
  const candleSpots = later ? [[192, 448], [236, 448]] : [[188, 452], [214, 442], [240, 452]];
  for (const [cx, cy] of candleSpots) {
    radialGlow(ctx, cx, cy - 24, 34, 'rgba(255,205,120,0.8)', 'rgba(255,205,120,0)');
    fillRounded(ctx, cx - 7, cy - 16, 14, 30, 4, '#f2ead8');
    fillRounded(ctx, cx - 7, cy - 16, 5, 30, 3, 'rgba(190,170,140,0.5)');
    ellipse(ctx, cx, cy - 24, 4.6, 8.4, '#ffb84e');
    ellipse(ctx, cx, cy - 22, 2.2, 4.8, '#fff0c0');
    ellipse(ctx, cx, cy + 15, 12, 3.6, '#8a6a34');
  }
  if (later) {
    // The snuffed candle stub left behind.
    fillRounded(ctx, 207, 456, 14, 12, 4, '#d9d0bc');
    curvedLine(ctx, 214, 452, 208, 438, 216, 428, 'rgba(220,220,235,0.7)', 2.4);
  }
  // Reading armchair; the cushion pattern changes later.
  softShadow(ctx, 322, 516, 66, 12, 0.3);
  fillRounded(ctx, 272, 428, 100, 66, 18, '#4a3a7a');
  fillRounded(ctx, 284, 440, 76, 48, 14, '#5a4a8c');
  fillRounded(ctx, 258, 456, 30, 56, 13, '#40336a');
  fillRounded(ctx, 356, 456, 30, 56, 13, '#40336a');
  fillRounded(ctx, 286, 486, 72, 28, 10, '#65549a');
  // Difference: cushion stripes early, stars later.
  fillRounded(ctx, 298, 458, 48, 40, 9, later ? '#8c4a7a' : '#c98a3a');
  ctx.save();
  ctx.beginPath();
  ctx.rect(298, 458, 48, 40);
  ctx.clip();
  if (!later) {
    for (let i = 0; i < 5; i++) strokeLine(ctx, 304 + i * 10, 456, 304 + i * 10, 500, '#f6ead2', 4.4);
  } else {
    for (const [sx, sy] of [[310, 470], [332, 466], [320, 486], [340, 488], [306, 490]]) {
      star(ctx, sx, sy, 6.4, '#f6d98a');
    }
  }
  ctx.restore();
  fillRounded(ctx, 282, 510, 12, 14, 3, '#2e2650');
  fillRounded(ctx, 350, 510, 12, 14, 3, '#2e2650');
  // A rug with a compass rose under the telescope.
  ellipse(ctx, 300, 516, 150, 24, '#3d3670');
  ellipse(ctx, 300, 516, 128, 19, '#4a4284');
  star(ctx, 300, 516, 17, 'rgba(246,217,138,0.85)');
  circle(ctx, 300, 516, 5, '#f6ead2');
  // Sleeping cat curled on a stack of atlases (the same in both pictures).
  fillRounded(ctx, 28, 500, 74, 14, 4, '#7a4a8c');
  fillRounded(ctx, 36, 486, 60, 14, 4, '#3e6a9e');
  sleepingCat(ctx, 66, 484, 0.82, '#5a5470', '#403a52');
}
