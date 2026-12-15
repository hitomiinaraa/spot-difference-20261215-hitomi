// Second Glance - outdoor scenes: the harbour at dawn and the night market.
// Each painter draws one picture; `later` is true for the right-hand panel,
// where that scene's quiet changes have happened.

import {
  SCENE_W, SCENE_H, seededRandom, range, pick, verticalGradient, radialGlow,
  fillRounded, circle, ellipse, polygon, strokeLine, curvedLine, text,
  softShadow, cloud, gull, sittingCat, person, lantern, star, crescentMoon,
  crate, barrel, litWindow, speckle, waveStrokes, bunting, bulbString,
} from './art.js';

// ---------------------------------------------------------------- harbour

function harbourSky(ctx, later, rng) {
  verticalGradient(ctx, 0, 0, SCENE_W, 330, [
    [0, '#7fb2d9'], [0.38, '#c9d9e8'], [0.68, '#f6cf9e'], [1, '#f9b57e'],
  ]);
  // The rising sun and its halo, low over the water on the right.
  radialGlow(ctx, 438, 118, 150, 'rgba(255, 214, 140, 0.85)', 'rgba(255, 214, 140, 0)');
  circle(ctx, 438, 118, 40, '#ffd98c');
  circle(ctx, 438, 118, 32, '#ffe9b0');
  cloud(ctx, 120, 58, 0.85, 'rgba(255,244,230,0.95)', 'rgba(230,190,170,0.55)');
  cloud(ctx, 330, 44, 0.65, 'rgba(255,240,226,0.9)', 'rgba(228,186,166,0.5)');
  cloud(ctx, 512, 176, 0.55, 'rgba(255,238,222,0.85)', 'rgba(226,182,160,0.45)');
  if (later) {
    // Difference: a cloud slides across the sun's face.
    cloud(ctx, 438, 86, 0.95, 'rgba(255,248,238,0.97)', 'rgba(214,178,164,0.6)');
  }
  // Distant headland hills.
  polygon(ctx, [[0, 300], [90, 238], [190, 282], [270, 252], [360, 300], [360, 330], [0, 330]], '#7d94a8');
  polygon(ctx, [[300, 330], [410, 262], [500, 296], [568, 272], [568, 330]], '#8fa5b4');
  polygon(ctx, [[0, 318], [130, 272], [250, 308], [380, 282], [568, 314], [568, 340], [0, 340]], '#68879c');
  // Gulls wheeling over the harbour; one leaves in the later picture.
  gull(ctx, 168, 78, 1.05, '#3c4c5e');
  gull(ctx, 224, 60, 0.8, '#46586a');
  if (!later) gull(ctx, 196, 104, 0.9, '#3c4c5e');
  gull(ctx, 84, 128, 0.7, '#52687c');
  gull(ctx, 492, 66, 0.75, '#46586a');
  gull(ctx, 368, 150, 0.6, '#5a7186');
  speckle(ctx, rng, 26, 0, 0, SCENE_W, 150, 'rgba(255,255,255,0.35)', 0.8, 1.8);
}

function lighthouse(ctx, later) {
  const x = 82;
  // Rocky point the tower stands on.
  polygon(ctx, [[18, 392], [52, 344], [116, 344], [150, 392], [150, 410], [18, 410]], '#5d6a72');
  polygon(ctx, [[34, 392], [62, 356], [104, 356], [128, 392]], '#6e7d84');
  speckle(ctx, seededRandom(41), 30, 26, 352, 116, 44, 'rgba(255,255,255,0.18)', 1, 2.6);
  // Tapered tower with painted bands; the bands change colour later.
  const band = later ? '#2e8f86' : '#d9534a';
  const bandDark = later ? '#22736b' : '#b93f38';
  for (let i = 0; i < 5; i++) {
    const topY = 168 + i * 36;
    const topW = 27 + i * 2.4;
    const botW = 27 + (i + 1) * 2.4;
    polygon(ctx, [
      [x - topW, topY], [x + topW, topY],
      [x + botW, topY + 36], [x - botW, topY + 36],
    ], i % 2 === 0 ? band : '#f6efe2');
    polygon(ctx, [
      [x + topW * 0.35, topY], [x + topW, topY],
      [x + botW, topY + 36], [x + botW * 0.35, topY + 36],
    ], i % 2 === 0 ? bandDark : 'rgba(180,160,140,0.45)');
  }
  // Door and two small windows up the tower.
  fillRounded(ctx, x - 9, 318, 18, 30, 8, '#4a3527');
  circle(ctx, x + 4, 334, 2, '#e8c87a');
  litWindow(ctx, x - 7, 232, 14, 20, '#4a3527');
  litWindow(ctx, x - 7, 284, 14, 20, '#4a3527');
  // Gallery rail and lamp room.
  fillRounded(ctx, x - 34, 156, 68, 10, 3, '#37424e');
  for (let i = 0; i < 9; i++) strokeLine(ctx, x - 30 + i * 7.5, 140, x - 30 + i * 7.5, 156, '#37424e', 2);
  strokeLine(ctx, x - 32, 140, x + 32, 140, '#37424e', 2.6);
  fillRounded(ctx, x - 17, 112, 34, 30, 4, '#2f3a46');
  radialGlow(ctx, x, 127, 44, 'rgba(255, 226, 150, 0.9)', 'rgba(255, 226, 150, 0)');
  circle(ctx, x, 127, 11, '#ffe9a8');
  polygon(ctx, [[x - 22, 112], [x, 88], [x + 22, 112]], '#37424e');
  circle(ctx, x, 86, 4, '#37424e');
}

function harbourTown(ctx, later, rng) {
  // A row of harbour houses between the lighthouse and the cafe.
  const houses = [
    { x: 168, w: 62, h: 96, wall: '#e8b48a', roof: '#a8563f' },
    { x: 234, w: 56, h: 118, wall: '#d9e2e4', roof: '#5d7d8c' },
    { x: 294, w: 64, h: 88, wall: '#e5cfa5', roof: '#8c5a44' },
    { x: 362, w: 58, h: 110, wall: '#cfe0d2', roof: '#5f7d63' },
  ];
  for (const house of houses) {
    const base = 392;
    ctx.fillStyle = house.wall;
    ctx.fillRect(house.x, base - house.h, house.w, house.h);
    ctx.fillStyle = 'rgba(90,60,40,0.14)';
    ctx.fillRect(house.x + house.w - 10, base - house.h, 10, house.h);
    polygon(ctx, [
      [house.x - 6, base - house.h], [house.x + house.w / 2, base - house.h - 30],
      [house.x + house.w + 6, base - house.h],
    ], house.roof);
    fillRounded(ctx, house.x + house.w - 18, base - house.h - 26, 10, 20, 2, '#8a6a58');
    ellipse(ctx, house.x + house.w - 13, base - house.h - 34, 7, 5, 'rgba(255,255,255,0.75)');
    ellipse(ctx, house.x + house.w - 8, base - house.h - 44, 9, 6, 'rgba(255,255,255,0.55)');
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        litWindow(ctx, house.x + 10 + col * (house.w - 34), base - house.h + 16 + row * 40, 16, 24, '#5a4636');
      }
    }
    fillRounded(ctx, house.x + house.w / 2 - 9, base - 34, 18, 34, 8, '#5a4636');
    // Flower boxes under the lower windows.
    for (let col = 0; col < 2; col++) {
      const fx = house.x + 8 + col * (house.w - 34);
      fillRounded(ctx, fx, base - house.h + 84, 20, 7, 2, '#7a4a30');
      for (let f = 0; f < 4; f++) circle(ctx, fx + 3 + f * 5, base - house.h + 82, 3, pick(rng, ['#e26a7a', '#f2b04e', '#e88bb0']));
    }
  }
  // The corner cafe with its painted sign; the special changes later.
  const cafeX = 424;
  ctx.fillStyle = '#f0ddba';
  ctx.fillRect(cafeX, 262, 128, 130);
  ctx.fillStyle = 'rgba(90,60,40,0.13)';
  ctx.fillRect(cafeX + 112, 262, 16, 130);
  polygon(ctx, [[cafeX - 8, 264], [cafeX + 64, 222], [cafeX + 136, 264]], '#7a4a3a');
  for (let i = 0; i < 6; i++) {
    strokeLine(ctx, cafeX + 6 + i * 22, 258 - Math.abs(i - 2.5) * 7, cafeX + 14 + i * 22, 264, 'rgba(60,32,24,0.35)', 2);
  }
  // Striped cafe awning.
  for (let i = 0; i < 8; i++) {
    polygon(ctx, [
      [cafeX + 6 + i * 15, 318], [cafeX + 21 + i * 15, 318],
      [cafeX + 25 + i * 15, 340], [cafeX + 2 + i * 15, 340],
    ], i % 2 ? '#f6ead2' : '#c65a4a');
  }
  litWindow(ctx, cafeX + 14, 348, 42, 36, '#5a4636');
  fillRounded(ctx, cafeX + 78, 344, 32, 48, 4, '#6a4a34');
  litWindow(ctx, cafeX + 84, 350, 20, 22, '#4a3527');
  // Hanging sign board.
  strokeLine(ctx, cafeX + 54, 262, cafeX + 54, 276, '#4a3527', 3);
  fillRounded(ctx, cafeX + 16, 276, 76, 34, 6, '#33565e');
  fillRounded(ctx, cafeX + 20, 280, 68, 26, 4, '#3e6a72');
  text(ctx, later ? 'PIE' : 'TEA', cafeX + 54, 294, 22, '#ffe9b0');
  star(ctx, cafeX + 30, 293, 6, '#f2b04e');
  star(ctx, cafeX + 78, 293, 6, '#f2b04e');
  // Round cafe tables with cups on the quay.
  for (const tx of [446, 508]) {
    ellipse(ctx, tx, 404, 20, 6, '#f2ead8');
    strokeLine(ctx, tx, 404, tx, 424, '#5a4636', 3.4);
    fillRounded(ctx, tx - 9, 394, 9, 8, 2, '#c65a4a');
    fillRounded(ctx, tx + 3, 394, 9, 8, 2, '#3e6a72');
  }
}

function sailBoat(ctx, x, y, scale, hull, sail, emblem, later) {
  softShadow(ctx, x, y + 16 * scale, 52 * scale, 8 * scale, 0.18);
  // Reflection shimmer under the hull.
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, x - 34 * scale + i * 8 * scale, y + (20 + i * 6) * scale,
      x + 30 * scale - i * 6 * scale, y + (20 + i * 6) * scale, 'rgba(255,240,210,0.5)', 2.4);
  }
  // Mast and rigging.
  strokeLine(ctx, x, y - 118 * scale, x, y, '#5a4636', 4 * scale);
  strokeLine(ctx, x, y - 116 * scale, x - 48 * scale, y - 4 * scale, 'rgba(70,54,44,0.65)', 1.6);
  strokeLine(ctx, x, y - 116 * scale, x + 50 * scale, y - 4 * scale, 'rgba(70,54,44,0.65)', 1.6);
  // Main sail with a soft belly.
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(x + 4 * scale, y - 112 * scale);
  ctx.quadraticCurveTo(x + 52 * scale, y - 62 * scale, x + 44 * scale, y - 12 * scale);
  ctx.lineTo(x + 4 * scale, y - 12 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(120,90,60,0.16)';
  ctx.beginPath();
  ctx.moveTo(x + 30 * scale, y - 78 * scale);
  ctx.quadraticCurveTo(x + 52 * scale, y - 62 * scale, x + 44 * scale, y - 12 * scale);
  ctx.lineTo(x + 28 * scale, y - 12 * scale);
  ctx.closePath();
  ctx.fill();
  // Fore sail.
  polygon(ctx, [[x - 4 * scale, y - 104 * scale], [x - 42 * scale, y - 12 * scale], [x - 4 * scale, y - 12 * scale]], '#f8f1de');
  // Pennant at the masthead.
  polygon(ctx, [[x, y - 118 * scale], [x + 24 * scale, y - 112 * scale], [x, y - 105 * scale]], '#d9534a');
  if (emblem === 'star-moon') {
    // Difference: the emblem painted on the main sail.
    if (later) crescentMoon(ctx, x + 24 * scale, y - 58 * scale, 15 * scale, '#3e6a9e', sail, 0.45);
    else star(ctx, x + 24 * scale, y - 58 * scale, 16 * scale, '#d98a3a');
  } else if (emblem === 'stripe') {
    strokeLine(ctx, x + 8 * scale, y - 44 * scale, x + 42 * scale, y - 44 * scale, '#3e8f86', 7 * scale);
  }
  // Hull with a painted stripe and portholes.
  polygon(ctx, [
    [x - 54 * scale, y - 8 * scale], [x + 56 * scale, y - 8 * scale],
    [x + 40 * scale, y + 14 * scale], [x - 36 * scale, y + 14 * scale],
  ], hull);
  polygon(ctx, [
    [x - 54 * scale, y - 8 * scale], [x + 56 * scale, y - 8 * scale],
    [x + 52 * scale, y + 1 * scale], [x - 50 * scale, y + 1 * scale],
  ], 'rgba(255,255,255,0.85)');
  for (let i = 0; i < 4; i++) circle(ctx, x + (-30 + i * 19) * scale, y + 7 * scale, 3.4 * scale, '#ffe9a8');
}

function harbourWaterAndPier(ctx, later, rng) {
  verticalGradient(ctx, 0, 392, SCENE_W, 92, [
    [0, '#5f97ad'], [0.5, '#4a829c'], [1, '#3a6f8c'],
  ]);
  // Sun path glittering on the water.
  for (let i = 0; i < 26; i++) {
    const gy = 398 + rng() * 78;
    const spread = 26 + (gy - 392) * 0.9;
    const gx = 438 + range(rng, -spread, spread);
    strokeLine(ctx, gx - range(rng, 6, 18), gy, gx + range(rng, 6, 18), gy, 'rgba(255,222,150,0.75)', 2.6);
  }
  waveStrokes(ctx, rng, 44, 0, 398, SCENE_W, 78, 'rgba(230,244,250,0.4)');
  // Difference: the lighthouse reflection, present early, gone later.
  if (!later) {
    for (let i = 0; i < 7; i++) {
      const ry = 412 + i * 9;
      const wobble = Math.sin(i * 1.7) * 7;
      strokeLine(ctx, 82 - 20 + wobble, ry, 82 + 20 - wobble, ry, i % 2 ? 'rgba(246,239,226,0.75)' : 'rgba(217,83,74,0.8)', 4.4);
    }
  } else {
    waveStrokes(ctx, seededRandom(97), 8, 44, 408, 80, 58, 'rgba(230,244,250,0.45)');
  }
  sailBoat(ctx, 302, 384, 0.92, '#8c4a3a', '#f6ead2', 'star-moon', later);
  sailBoat(ctx, 168, 402, 0.55, '#3e6a72', '#eef3ea', 'stripe', later);
  sailBoat(ctx, 486, 412, 0.48, '#5d7d8c', '#f3e6cf', 'none', later);
  // Mooring buoys.
  for (const [bx, by, colour] of [[238, 448, '#d9534a'], [392, 436, '#f2b04e'], [528, 452, '#3e8f86']]) {
    ellipse(ctx, bx, by + 7, 15, 4, 'rgba(255,255,255,0.35)');
    circle(ctx, bx, by, 9, colour);
    fillRounded(ctx, bx - 9, by - 3, 18, 6, 3, '#f6efe2');
    circle(ctx, bx, by - 10, 3, '#5a4636');
  }
  // The stone pier in the foreground.
  verticalGradient(ctx, 0, 484, SCENE_W, 56, [[0, '#9a8a7c'], [1, '#77685c']]);
  for (let i = 0; i < 12; i++) strokeLine(ctx, i * 50 + 8, 484, i * 50 - 6, 540, 'rgba(70,56,46,0.4)', 2.4);
  strokeLine(ctx, 0, 508, SCENE_W, 508, 'rgba(70,56,46,0.35)', 2.4);
  speckle(ctx, rng, 60, 0, 486, SCENE_W, 50, 'rgba(255,246,230,0.25)', 0.8, 2);
  // Bollards with a sagging rope.
  for (const bx of [40, 250, 470]) {
    fillRounded(ctx, bx - 7, 462, 14, 26, 5, '#37424e');
    ellipse(ctx, bx, 463, 9, 5, '#46586a');
  }
  curvedLine(ctx, 40, 470, 145, 492, 250, 470, '#c9a86a', 3.4);
  curvedLine(ctx, 250, 470, 360, 492, 470, 470, '#c9a86a', 3.4);
  // Crates and barrels waiting for the boats; one crate goes later.
  crate(ctx, 96, 486, 46, '#b98a5a', '#7a5636');
  crate(ctx, 146, 486, 46, '#a87c50', '#6e4e30');
  if (!later) crate(ctx, 121, 442, 46, '#c49668', '#84603c');
  barrel(ctx, 206, 478, 34, 50, '#8c6242', '#4a3527');
  barrel(ctx, 516, 482, 32, 46, '#7d5638', '#42301f');
  // Coiled rope and a bucket of fish.
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(310, 516 - i * 5, 26 - i * 5, 9 - i * 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  polygon(ctx, [[448, 500], [482, 500], [476, 530], [454, 530]], '#5d7d8c');
  ellipse(ctx, 465, 500, 17, 5, '#7fa3b4');
  ellipse(ctx, 458, 497, 9, 4, '#cfe0e8', -0.4);
  ellipse(ctx, 472, 496, 9, 4, '#b8d2de', 0.4);
  // Harbour folk and the resident cat.
  person(ctx, 356, 528, 0.78, '#3e6a72', '#d9a441');
  person(ctx, 70, 530, 0.72, '#a8563f', '#33565e');
  if (!later) sittingCat(ctx, 392, 502, 0.92, '#e08a4a', '#b35f2a');
  bunting(ctx, 150, 430, 420, 424, 26, ['#d9534a', '#f2b04e', '#3e8f86', '#e88bb0']);
}

export function paintHarbour(ctx, later) {
  const rng = seededRandom(20261215);
  harbourSky(ctx, later, rng);
  lighthouse(ctx, later);
  harbourTown(ctx, later, rng);
  harbourWaterAndPier(ctx, later, rng);
}

// ---------------------------------------------------------------- market

function marketSky(ctx, later, rng) {
  verticalGradient(ctx, 0, 0, SCENE_W, 300, [
    [0, '#1d1b3d'], [0.55, '#33265a'], [1, '#5a3566'],
  ]);
  speckle(ctx, rng, 110, 0, 0, SCENE_W, 210, 'rgba(255,244,214,0.85)', 0.7, 1.9);
  speckle(ctx, rng, 40, 0, 0, SCENE_W, 160, 'rgba(190,205,255,0.7)', 0.6, 1.4);
  // Difference: crescent early, full moon later.
  radialGlow(ctx, 502, 66, 74, 'rgba(255,240,200,0.5)', 'rgba(255,240,200,0)');
  if (later) {
    circle(ctx, 502, 66, 27, '#f7ead0');
    circle(ctx, 493, 58, 5, 'rgba(205,190,160,0.7)');
    circle(ctx, 510, 76, 4, 'rgba(205,190,160,0.6)');
    circle(ctx, 512, 54, 3, 'rgba(205,190,160,0.55)');
  } else {
    crescentMoon(ctx, 502, 66, 27, '#f7ead0', '#27204c', 0.42);
  }
  // Rooftop silhouettes behind the stalls.
  const roofs = [
    [0, 196, 96, 120, '#2b2148'], [92, 168, 84, 148, '#33265a'],
    [396, 178, 88, 138, '#2b2148'], [480, 204, 88, 112, '#372a5e'],
  ];
  for (const [x, y, w, h, colour] of roofs) {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
    polygon(ctx, [[x - 6, y], [x + w / 2, y - 34], [x + w + 6, y]], colour);
  }
  for (let i = 0; i < 16; i++) {
    const wx = 14 + rng() * 530;
    const wy = 196 + rng() * 86;
    if (wx > 180 && wx < 392 && wy < 250) continue;
    fillRounded(ctx, wx, wy, 11, 15, 2, rng() > 0.35 ? 'rgba(255,205,120,0.92)' : 'rgba(120,130,180,0.5)');
  }
  // Rooftop water tanks and aerials.
  fillRounded(ctx, 118, 118, 34, 26, 4, '#241c40');
  strokeLine(ctx, 430, 150, 430, 104, '#241c40', 3);
  strokeLine(ctx, 414, 118, 446, 118, '#241c40', 2.4);
  strokeLine(ctx, 418, 132, 442, 132, '#241c40', 2.4);
}

function marketLanterns(ctx, later) {
  bulbString(ctx, -6, 66, 300, 44, 42, ['#ffd98a', '#ff9d9d', '#9de0d4', '#ffd98a'], 10);
  bulbString(ctx, 268, 40, 574, 78, 46, ['#9de0d4', '#ffd98a', '#ffb3c9', '#ffd98a'], 10);
  // Big paper lanterns on a cross wire.
  curvedLine(ctx, 30, 84, 284, 128, 538, 80, 'rgba(20,16,40,0.9)', 2.6);
  // Difference: this lantern glows red early, teal later.
  lantern(ctx, 128, 104, 27, later ? '#2ea8a0' : '#e04a55', later ? '#1d7a74' : '#a82f3c');
  lantern(ctx, 218, 116, 21, '#f2a03d', '#c2761f');
  // Difference: the middle lantern is gone later, only its wire remains.
  if (!later) lantern(ctx, 304, 92, 25, '#e86a9a', '#b84a74');
  else strokeLine(ctx, 304, 66, 304, 92, 'rgba(20,16,40,0.9)', 2.4);
  lantern(ctx, 392, 112, 21, '#7a6fd4', '#554ca8');
  // Small lanterns tucked at the edges.
  lantern(ctx, 44, 150, 17, '#f2c14e', '#c2922a');
  lantern(ctx, 528, 168, 18, '#e04a55', '#a82f3c');
}

function marketStall(ctx, x, y, w, awningA, awningB, goods, rng) {
  // Counter and side posts.
  fillRounded(ctx, x, y + 96, w, 74, 5, '#6a4630');
  ctx.fillStyle = 'rgba(255,220,180,0.14)';
  ctx.fillRect(x, y + 96, w, 10);
  for (let i = 0; i < 5; i++) strokeLine(ctx, x + 8, y + 116 + i * 12, x + w - 8, y + 116 + i * 12, 'rgba(50,30,18,0.4)', 2);
  fillRounded(ctx, x + 4, y + 30, 8, 140, 3, '#54382a');
  fillRounded(ctx, x + w - 12, y + 30, 8, 140, 3, '#54382a');
  // Goods piled on the counter.
  goods(ctx, x, y, w, rng);
  // Scalloped striped awning.
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 8 + (i * (w + 16)) / stripes;
    const sw = (w + 16) / stripes;
    polygon(ctx, [[sx, y + 34], [sx + sw, y + 34], [sx + sw - 5, y], [sx + 5, y]], i % 2 ? awningB : awningA);
    ellipse(ctx, sx + sw / 2, y + 36, sw / 2, 8, i % 2 ? awningB : awningA);
  }
  fillRounded(ctx, x - 10, y - 6, w + 20, 9, 4, '#54382a');
}

function noodleGoods(ctx, x, y, w, rng) {
  // Steaming bowls in a row.
  for (let i = 0; i < 4; i++) {
    const bx = x + 28 + i * ((w - 52) / 3);
    ellipse(ctx, bx, y + 92, 21, 7, '#3e6a72');
    polygon(ctx, [[bx - 21, y + 92], [bx + 21, y + 92], [bx + 13, y + 108], [bx - 13, y + 108]], '#33565e');
    ellipse(ctx, bx, y + 90, 18, 6, '#f2d492');
    for (let s = 0; s < 3; s++) {
      curvedLine(ctx, bx - 8 + s * 8, y + 82, bx - 12 + s * 8, y + 66, bx - 6 + s * 8, y + 54, 'rgba(255,255,255,0.65)', 2.6);
    }
    circle(ctx, bx - 6, y + 89, 3.4, '#e26a4a');
    circle(ctx, bx + 7, y + 90, 3, '#6aa84f');
  }
  // Hanging menu tags.
  for (let i = 0; i < 3; i++) {
    const tx = x + 34 + i * 52;
    strokeLine(ctx, tx, y + 40, tx, y + 50, '#3a2a3a', 2);
    fillRounded(ctx, tx - 13, y + 50, 26, 34, 3, '#f6ead2');
    fillRounded(ctx, tx - 13, y + 50, 26, 9, 3, '#c65a4a');
    for (let l = 0; l < 3; l++) strokeLine(ctx, tx - 8, y + 66 + l * 6, tx + 8, y + 66 + l * 6, '#8a7a68', 2);
  }
  void rng;
}

function fruitGoods(ctx, x, y, w, rng) {
  // Pyramids of oranges, apples and melons.
  const piles = [
    { cx: x + 40, colour: '#f08a3c', leaf: '#4f8f4a' },
    { cx: x + w / 2, colour: '#d94f55', leaf: '#5d9d52' },
    { cx: x + w - 40, colour: '#f2c14e', leaf: '#4f8f4a' },
  ];
  for (const pile of piles) {
    for (let row = 0; row < 3; row++) {
      const count = 4 - row;
      for (let i = 0; i < count; i++) {
        const fx = pile.cx + (i - (count - 1) / 2) * 21;
        const fy = y + 96 - row * 17;
        circle(ctx, fx, fy, 11, pile.colour);
        circle(ctx, fx - 3.5, fy - 3.5, 3.4, 'rgba(255,255,255,0.55)');
        ellipse(ctx, fx + 4, fy - 11, 5.5, 2.8, pile.leaf, -0.5);
      }
    }
    fillRounded(ctx, pile.cx - 42, y + 100, 84, 12, 3, '#7a5636');
  }
  void rng;
}

function toyGoods(ctx, x, y, w, rng) {
  // Plush toys and pinwheels on a shelf.
  fillRounded(ctx, x + 10, y + 84, w - 20, 8, 3, '#7a5636');
  const toys = ['#e88bb0', '#7ac2d9', '#f2c14e', '#9dc98a'];
  for (let i = 0; i < 4; i++) {
    const tx = x + 34 + i * ((w - 64) / 3);
    circle(ctx, tx - 9, y + 52, 7, toys[i]);
    circle(ctx, tx + 9, y + 52, 7, toys[i]);
    circle(ctx, tx, y + 62, 14, toys[i]);
    ellipse(ctx, tx, y + 80, 13, 11, toys[i]);
    ellipse(ctx, tx, y + 82, 7.5, 6.5, 'rgba(255,250,240,0.85)');
    circle(ctx, tx - 4.5, y + 60, 1.9, '#33262e');
    circle(ctx, tx + 4.5, y + 60, 1.9, '#33262e');
    ellipse(ctx, tx, y + 66, 3.4, 2.4, '#a85a6a');
  }
  for (let i = 0; i < 3; i++) {
    const px = x + 44 + i * ((w - 84) / 2);
    strokeLine(ctx, px, y + 112, px, y + 138, '#c9b8a0', 2.6);
    for (let blade = 0; blade < 4; blade++) {
      const a = blade * Math.PI / 2 + 0.5;
      polygon(ctx, [
        [px, y + 104],
        [px + Math.cos(a) * 15, y + 104 + Math.sin(a) * 15],
        [px + Math.cos(a + 0.7) * 9, y + 104 + Math.sin(a + 0.7) * 9],
      ], pick(rng, ['#e26a7a', '#f2b04e', '#5db8a8', '#8a7ad9']));
    }
    circle(ctx, px, y + 104, 3, '#f6ead2');
  }
}

function marketGround(ctx, later, rng) {
  verticalGradient(ctx, 0, 428, SCENE_W, 112, [[0, '#4e3c66'], [1, '#2e2344']]);
  strokeLine(ctx, 0, 428, SCENE_W, 428, 'rgba(255,214,150,0.28)', 3);
  for (let i = 0; i < 8; i++) strokeLine(ctx, i * 78, 428, i * 78 - 26, 540, 'rgba(20,14,36,0.5)', 3);
  strokeLine(ctx, 0, 492, SCENE_W, 492, 'rgba(20,14,36,0.45)', 3);
  speckle(ctx, rng, 70, 0, 456, SCENE_W, 80, 'rgba(255,230,200,0.16)', 0.8, 2.2);
  // Puddles catching the market light.
  ellipse(ctx, 168, 506, 62, 13, 'rgba(120,140,205,0.4)');
  ellipse(ctx, 512, 520, 44, 10, 'rgba(120,140,205,0.35)');
  // Difference: the big puddle holds a pink neon reflection early, plain later.
  ellipse(ctx, 408, 492, 74, 16, 'rgba(110,130,200,0.42)');
  if (!later) {
    for (let i = 0; i < 5; i++) {
      strokeLine(ctx, 362 + i * 6, 486 + i * 4, 452 - i * 8, 486 + i * 4, 'rgba(255,110,170,0.75)', 3.6);
    }
    ellipse(ctx, 408, 492, 34, 7, 'rgba(255,150,195,0.5)');
  } else {
    for (let i = 0; i < 4; i++) {
      strokeLine(ctx, 368 + i * 8, 488 + i * 4, 446 - i * 10, 488 + i * 4, 'rgba(200,215,245,0.5)', 3);
    }
  }
  for (const [px, py] of [[168, 506], [512, 520]]) {
    for (let i = 0; i < 3; i++) {
      strokeLine(ctx, px - 34 + i * 10, py - 3 + i * 4, px + 30 - i * 8, py - 3 + i * 4, 'rgba(255,205,130,0.55)', 2.8);
    }
  }
}

export function paintMarket(ctx, later) {
  const rng = seededRandom(777001);
  // Night backdrop behind everything, down to the street.
  verticalGradient(ctx, 0, 0, SCENE_W, SCENE_H, [
    [0, '#1d1b3d'], [0.55, '#3a2a5e'], [1, '#2e2344'],
  ]);
  marketSky(ctx, later, rng);
  // Back stalls first so the hero stalls overlap them.
  marketStall(ctx, 418, 262, 138, '#5d7d9c', '#e8e2d2', toyGoods, rng);
  // Difference: the fruit stall awning is re-striped later.
  marketStall(ctx, 66, 218, 168, later ? '#2e8f86' : '#c65a4a', '#f6ead2', fruitGoods, rng);
  // The noodle stall in the middle, with its changeable sign.
  marketStall(ctx, 252, 252, 196, '#7a4a8c', '#f2d492', noodleGoods, rng);
  fillRounded(ctx, 288, 172, 156, 42, 8, '#2e2344');
  fillRounded(ctx, 292, 176, 148, 34, 6, '#3a2c56');
  radialGlow(ctx, 366, 193, 90, 'rgba(255,110,170,0.35)', 'rgba(255,110,170,0)');
  text(ctx, later ? 'DUMPLINGS' : 'NOODLES', 366, 194, later ? 23 : 27, '#ff9ec4');
  lantern(ctx, 272, 196, 15, '#f2c14e', '#c2922a');
  lantern(ctx, 460, 196, 15, '#e04a55', '#a82f3c');
  marketLanterns(ctx, later);
  // Difference: a balloon escapes over the toy stall later.
  if (later) {
    curvedLine(ctx, 478, 196, 466, 178, 478, 168, 'rgba(240,230,255,0.8)', 1.8);
    ellipse(ctx, 478, 140, 24, 29, '#e04a6a');
    ellipse(ctx, 469, 128, 8, 13, 'rgba(255,255,255,0.5)', -0.35);
    polygon(ctx, [[472, 168], [484, 168], [478, 176]], '#b83a56');
    star(ctx, 486, 146, 7, '#ffd98a');
  } else {
    // A bunch of balloons tied to the toy stall post instead.
    for (const [bx, by, colour] of [[452, 300, '#5db8a8'], [474, 288, '#f2b04e'], [494, 302, '#8a7ad9']]) {
      curvedLine(ctx, 474, 352, bx, by + 34, bx, by + 24, 'rgba(240,230,255,0.65)', 1.5);
      ellipse(ctx, bx, by, 16, 20, colour);
      ellipse(ctx, bx - 5, by - 7, 5, 8, 'rgba(255,255,255,0.5)', -0.35);
    }
  }
  marketGround(ctx, later, rng);
  // Crates by the fruit stall; one is sold later.
  crate(ctx, 52, 492, 44, '#a87c50', '#6e4e30');
  crate(ctx, 100, 492, 44, '#b98a5a', '#7a5636');
  if (!later) crate(ctx, 76, 450, 44, '#c49668', '#84603c');
  barrel(ctx, 520, 486, 34, 48, '#7d5638', '#42301f');
  // Shoppers and the noodle vendor; the vendor's hat changes colour.
  person(ctx, 262, 452, 0.92, '#c65a4a', later ? '#6a4a8c' : '#d9a441');
  person(ctx, 176, 516, 0.8, '#3e7d8c', '#e8e2d2');
  person(ctx, 486, 470, 0.84, '#5d8c5a', '#c65a4a');
  person(ctx, 330, 524, 0.74, '#7a5aa8', '#f2b04e');
  // A child pointing at the lanterns.
  person(ctx, 222, 528, 0.55, '#e8a13c', '#3e8f86');
  strokeLine(ctx, 234, 496, 252, 472, '#e8a13c', 6);
  // Steam and sparkle over the whole market.
  speckle(ctx, rng, 36, 40, 300, 480, 130, 'rgba(255,226,180,0.35)', 0.8, 2);
}
