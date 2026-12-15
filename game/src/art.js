// Second Glance - painterly canvas helpers shared by every scene.
// All artwork is drawn in code at run time; there are no image files.

export const SCENE_W = 568;
export const SCENE_H = 540;

// Deterministic pseudo-random generator so the left and right pictures of a
// pair receive exactly the same decorative scatter (stars, leaves, waves).
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng, low, high) {
  return low + rng() * (high - low);
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  return grad;
}

export function horizontalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  return grad;
}

export function radialGlow(ctx, x, y, radius, inner, outer) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, colour) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curvedLine(ctx, x1, y1, cx, cy, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

export function text(ctx, value, x, y, size, colour, align = 'center', weight = 700, family = 'Georgia, "Times New Roman", serif') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.22) {
  ellipse(ctx, x, y, rx, ry, `rgba(20, 16, 28, ${alpha})`);
}

// A fluffy layered cloud built from overlapping ellipses.
export function cloud(ctx, x, y, scale, colour, shade) {
  ellipse(ctx, x, y + 8 * scale, 46 * scale, 15 * scale, shade);
  ellipse(ctx, x - 30 * scale, y + 4 * scale, 30 * scale, 15 * scale, colour);
  ellipse(ctx, x, y - 6 * scale, 36 * scale, 20 * scale, colour);
  ellipse(ctx, x + 32 * scale, y + 3 * scale, 29 * scale, 14 * scale, colour);
  ellipse(ctx, x + 4 * scale, y + 8 * scale, 42 * scale, 13 * scale, colour);
}

// A simple flying bird: two swept arcs and a tiny body.
export function gull(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, y);
  ctx.quadraticCurveTo(x - 6 * scale, y - 8 * scale, x, y - 1 * scale);
  ctx.quadraticCurveTo(x + 6 * scale, y - 8 * scale, x + 15 * scale, y);
  ctx.stroke();
  ellipse(ctx, x, y, 4.5 * scale, 2.6 * scale, colour);
}

// A sitting cat in profile, used as a recurring gallery resident.
export function sittingCat(ctx, x, y, scale, body, dark) {
  softShadow(ctx, x, y + 4 * scale, 24 * scale, 6 * scale, 0.25);
  // Tail curling around the front paws.
  ctx.strokeStyle = body;
  ctx.lineWidth = 7 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 14 * scale, y - 4 * scale);
  ctx.quadraticCurveTo(x + 30 * scale, y + 2 * scale, x + 8 * scale, y + 4 * scale);
  ctx.stroke();
  strokeLine(ctx, x + 22 * scale, y + 1 * scale, x + 27 * scale, y - 3 * scale, dark, 3 * scale);
  // Haunch and chest.
  ellipse(ctx, x + 4 * scale, y - 16 * scale, 17 * scale, 20 * scale, body);
  ellipse(ctx, x - 8 * scale, y - 20 * scale, 12 * scale, 22 * scale, body);
  // Front legs.
  fillRounded(ctx, x - 16 * scale, y - 24 * scale, 6 * scale, 27 * scale, 3 * scale, body);
  fillRounded(ctx, x - 7 * scale, y - 24 * scale, 6 * scale, 27 * scale, 3 * scale, body);
  ellipse(ctx, x - 13 * scale, y + 3 * scale, 6 * scale, 3.4 * scale, body);
  ellipse(ctx, x - 4 * scale, y + 3 * scale, 6 * scale, 3.4 * scale, body);
  // Head with ears.
  polygon(ctx, [[x - 20 * scale, y - 50 * scale], [x - 17 * scale, y - 66 * scale], [x - 7 * scale, y - 55 * scale]], body);
  polygon(ctx, [[x + 2 * scale, y - 55 * scale], [x + 9 * scale, y - 67 * scale], [x + 12 * scale, y - 49 * scale]], body);
  polygon(ctx, [[x - 17 * scale, y - 54 * scale], [x - 15.5 * scale, y - 62 * scale], [x - 10 * scale, y - 55 * scale]], '#f2a7a7');
  polygon(ctx, [[x + 4 * scale, y - 55 * scale], [x + 8 * scale, y - 62 * scale], [x + 9.5 * scale, y - 52 * scale]], '#f2a7a7');
  circle(ctx, x - 4 * scale, y - 46 * scale, 15 * scale, body);
  // Closed contented eye, nose and whiskers.
  curvedLine(ctx, x - 15 * scale, y - 47 * scale, x - 11 * scale, y - 44 * scale, x - 7 * scale, y - 47 * scale, dark, 1.8 * scale);
  polygon(ctx, [[x - 19 * scale, y - 41 * scale], [x - 15 * scale, y - 41 * scale], [x - 17 * scale, y - 38 * scale]], '#d96a6a');
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x - 17 * scale, y - (40 - i * 3) * scale, x - 30 * scale, y - (42 - i * 4) * scale, 'rgba(255,255,255,0.75)', 1.1 * scale);
  }
  // Tabby stripes on the back.
  for (let i = 0; i < 3; i++) {
    curvedLine(ctx, x + (2 + i * 6) * scale, y - 34 * scale, x + (6 + i * 6) * scale, y - 26 * scale, x + (3 + i * 6) * scale, y - 18 * scale, dark, 2.4 * scale);
  }
}

// A sleeping curled cat, seen from the side.
export function sleepingCat(ctx, x, y, scale, body, dark) {
  softShadow(ctx, x, y + 5 * scale, 34 * scale, 7 * scale, 0.22);
  ellipse(ctx, x, y - 10 * scale, 34 * scale, 17 * scale, body);
  circle(ctx, x - 27 * scale, y - 13 * scale, 13 * scale, body);
  polygon(ctx, [[x - 38 * scale, y - 20 * scale], [x - 36 * scale, y - 32 * scale], [x - 28 * scale, y - 23 * scale]], body);
  polygon(ctx, [[x - 24 * scale, y - 24 * scale], [x - 18 * scale, y - 33 * scale], [x - 15 * scale, y - 20 * scale]], body);
  curvedLine(ctx, x - 34 * scale, y - 13 * scale, x - 30 * scale, y - 10 * scale, x - 25 * scale, y - 13 * scale, dark, 1.7 * scale);
  ctx.strokeStyle = body;
  ctx.lineWidth = 6.5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 30 * scale, y - 8 * scale);
  ctx.quadraticCurveTo(x + 42 * scale, y + 4 * scale, x + 12 * scale, y + 4 * scale);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    curvedLine(ctx, x + (-8 + i * 11) * scale, y - 25 * scale, x + (-4 + i * 11) * scale, y - 16 * scale, x + (-8 + i * 11) * scale, y - 7 * scale, dark, 2.2 * scale);
  }
  ellipse(ctx, x - 16 * scale, y + 3 * scale, 9 * scale, 4 * scale, body);
}

// A small standing figure with a coat, hat and scarf; colours vary by scene.
export function person(ctx, x, y, scale, coat, hat, skin = '#e8b48c') {
  softShadow(ctx, x, y + 3 * scale, 13 * scale, 4 * scale, 0.25);
  // Legs and boots.
  fillRounded(ctx, x - 8 * scale, y - 26 * scale, 6 * scale, 26 * scale, 3 * scale, '#33324a');
  fillRounded(ctx, x + 2 * scale, y - 26 * scale, 6 * scale, 26 * scale, 3 * scale, '#33324a');
  ellipse(ctx, x - 6 * scale, y + 1 * scale, 6 * scale, 3 * scale, '#241f2e');
  ellipse(ctx, x + 6 * scale, y + 1 * scale, 6 * scale, 3 * scale, '#241f2e');
  // Coat with a lighter front panel and buttons.
  polygon(ctx, [[x - 13 * scale, y - 24 * scale], [x - 10 * scale, y - 58 * scale], [x + 10 * scale, y - 58 * scale], [x + 13 * scale, y - 24 * scale]], coat);
  polygon(ctx, [[x - 3 * scale, y - 24 * scale], [x - 2 * scale, y - 58 * scale], [x + 3 * scale, y - 58 * scale], [x + 3 * scale, y - 24 * scale]], 'rgba(255,255,255,0.18)');
  for (let i = 0; i < 3; i++) circle(ctx, x, y - (50 - i * 9) * scale, 1.7 * scale, '#f5d98b');
  // Arms.
  strokeLine(ctx, x - 10 * scale, y - 54 * scale, x - 17 * scale, y - 32 * scale, coat, 7 * scale);
  strokeLine(ctx, x + 10 * scale, y - 54 * scale, x + 17 * scale, y - 32 * scale, coat, 7 * scale);
  circle(ctx, x - 17 * scale, y - 30 * scale, 3.6 * scale, skin);
  circle(ctx, x + 17 * scale, y - 30 * scale, 3.6 * scale, skin);
  // Head, scarf and hat.
  circle(ctx, x, y - 68 * scale, 10 * scale, skin);
  ellipse(ctx, x, y - 58 * scale, 10 * scale, 4.5 * scale, hat);
  fillRounded(ctx, x - 11 * scale, y - 80 * scale, 22 * scale, 7 * scale, 3 * scale, hat);
  fillRounded(ctx, x - 8 * scale, y - 92 * scale, 16 * scale, 13 * scale, 4 * scale, hat);
  circle(ctx, x - 3.5 * scale, y - 68 * scale, 1.3 * scale, '#2b2430');
  circle(ctx, x + 3.5 * scale, y - 68 * scale, 1.3 * scale, '#2b2430');
  curvedLine(ctx, x - 3 * scale, y - 62 * scale, x, y - 60 * scale, x + 3 * scale, y - 62 * scale, '#9a5a44', 1.4 * scale);
}

// A leafy plant in a terracotta pot.
export function pottedPlant(ctx, x, y, scale, leaf, leafDark, pot = '#b45f3d') {
  softShadow(ctx, x, y + 3 * scale, 20 * scale, 5 * scale, 0.22);
  for (let i = 0; i < 7; i++) {
    const angle = -Math.PI / 2 + (i - 3) * 0.34;
    const tipX = x + Math.cos(angle) * 42 * scale;
    const tipY = y - 26 * scale + Math.sin(angle) * 40 * scale;
    curvedLine(ctx, x, y - 24 * scale, x + Math.cos(angle) * 22 * scale, y - 44 * scale, tipX, tipY, leafDark, 2.4 * scale);
    ellipse(ctx, tipX, tipY, 13 * scale, 6 * scale, i % 2 ? leaf : leafDark, angle + 0.5);
  }
  polygon(ctx, [[x - 17 * scale, y - 26 * scale], [x + 17 * scale, y - 26 * scale], [x + 12 * scale, y], [x - 12 * scale, y]], pot);
  fillRounded(ctx, x - 19 * scale, y - 32 * scale, 38 * scale, 9 * scale, 3 * scale, pot);
  fillRounded(ctx, x - 19 * scale, y - 32 * scale, 38 * scale, 4 * scale, 2 * scale, 'rgba(255,255,255,0.22)');
}

// A round paper lantern with ribs and a tassel.
export function lantern(ctx, x, y, radius, colour, rib) {
  radialGlow(ctx, x, y, radius * 2.1, 'rgba(255, 205, 110, 0.35)', 'rgba(255, 205, 110, 0)');
  ellipse(ctx, x, y, radius, radius * 0.86, colour);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, radius * Math.abs(i) / 2.6), radius * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 0.3, 0, 0, Math.PI * 2);
  ctx.stroke();
  fillRounded(ctx, x - radius * 0.34, y - radius * 0.98, radius * 0.68, 6, 2, '#7a4a26');
  fillRounded(ctx, x - radius * 0.34, y + radius * 0.86, radius * 0.68, 6, 2, '#7a4a26');
  strokeLine(ctx, x, y + radius * 0.92, x, y + radius * 1.35, '#d9a441', 2.4);
  for (let i = -1; i <= 1; i++) {
    strokeLine(ctx, x + i * 3, y + radius * 1.32, x + i * 4.5, y + radius * 1.62, '#d9a441', 1.6);
  }
}

// A five-pointed star, filled.
export function star(ctx, x, y, radius, colour, rotation = -Math.PI / 2) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const a = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// A crescent moon: a bright disc with a sky-coloured bite taken out.
export function crescentMoon(ctx, x, y, radius, colour, biteColour, biteOffset = 0.42) {
  circle(ctx, x, y, radius, colour);
  circle(ctx, x + radius * biteOffset, y - radius * 0.22, radius * 0.86, biteColour);
}

// A wooden crate with cross braces.
export function crate(ctx, x, y, size, wood, dark) {
  ctx.fillStyle = wood;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3);
  strokeLine(ctx, x + 3, y + 3, x + size - 3, y + size - 3, dark, 3);
  strokeLine(ctx, x + size - 3, y + 3, x + 3, y + size - 3, dark, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.13)';
  ctx.fillRect(x, y, size, size * 0.18);
}

// A barrel with metal hoops.
export function barrel(ctx, x, y, w, h, wood, dark) {
  ellipse(ctx, x + w / 2, y + 4, w / 2, 6, wood);
  ctx.fillStyle = wood;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 4);
  ctx.quadraticCurveTo(x - 3, y + h / 2, x + 3, y + h);
  ctx.lineTo(x + w - 3, y + h);
  ctx.quadraticCurveTo(x + w + 3, y + h / 2, x + w - 2, y + 4);
  ctx.closePath();
  ctx.fill();
  for (const at of [0.18, 0.52, 0.86]) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h * at, w / 2 + 1, 5, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }
  for (let i = 1; i < 4; i++) {
    strokeLine(ctx, x + (w * i) / 4, y + 7, x + (w * i) / 4, y + h - 3, 'rgba(70,40,20,0.35)', 1.6);
  }
}

// A lit window with a frame, cross bars and a warm gradient.
export function litWindow(ctx, x, y, w, h, frame, warm = '#ffd98a') {
  fillRounded(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  verticalGradient(ctx, x, y, w, h, [[0, '#fff3c4'], [0.55, warm], [1, '#e89a4e']]);
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  polygon(ctx, [[x + 3, y + h - 3], [x + w * 0.45, y + 3], [x + w * 0.68, y + 3], [x + w * 0.3, y + h - 3]], 'rgba(255,255,255,0.28)');
}

// A row of book spines with varied heights and colours.
export function bookRow(ctx, x, y, width, height, rng, palette) {
  let cursor = x;
  while (cursor < x + width - 8) {
    const bw = range(rng, 9, 17);
    const bh = height * range(rng, 0.78, 1);
    const colour = pick(rng, palette);
    fillRounded(ctx, cursor, y + height - bh, bw - 2, bh, 2, colour);
    ctx.fillStyle = 'rgba(255, 230, 170, 0.85)';
    ctx.fillRect(cursor + 2, y + height - bh + 6, bw - 6, 2.4);
    ctx.fillRect(cursor + 2, y + height - 10, bw - 6, 2.4);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(cursor + bw - 5, y + height - bh, 3, bh);
    cursor += bw;
  }
}

// Scattered speckles for texture: snow, stars, gravel, petals.
export function speckle(ctx, rng, count, x, y, w, h, colour, minR, maxR) {
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * h;
    circle(ctx, px, py, range(rng, minR, maxR), colour);
  }
}

// Gentle horizontal wave strokes for water.
export function waveStrokes(ctx, rng, count, x, y, w, h, colour) {
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * h;
    const len = range(rng, 14, 42);
    ctx.lineWidth = range(rng, 1.4, 2.8);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + len / 2, py - 3, px + len, py);
    ctx.stroke();
  }
}

// A string of bunting flags sagging between two points.
export function bunting(ctx, x1, y1, x2, y2, sag, colours, flagW = 16, flagH = 20) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  curvedLine(ctx, x1, y1, midX, midY, x2, y2, 'rgba(60,44,40,0.8)', 2);
  const flags = Math.max(4, Math.floor(Math.hypot(x2 - x1, y2 - y1) / (flagW + 7)));
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    polygon(ctx, [[px - flagW / 2, py], [px + flagW / 2, py], [px, py + flagH]], colours[i % colours.length]);
    polygon(ctx, [[px - flagW / 2, py], [px, py + flagH], [px - flagW / 4, py]], 'rgba(0,0,0,0.14)');
  }
}

// A string of glowing bulbs sagging between two points.
export function bulbString(ctx, x1, y1, x2, y2, sag, colours, count = 9) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  curvedLine(ctx, x1, y1, midX, midY, x2, y2, 'rgba(30,26,44,0.9)', 2);
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    strokeLine(ctx, px, py, px, py + 7, 'rgba(30,26,44,0.9)', 2);
    radialGlow(ctx, px, py + 13, 17, 'rgba(255,214,130,0.5)', 'rgba(255,214,130,0)');
    circle(ctx, px, py + 13, 5.2, colours[i % colours.length]);
    circle(ctx, px - 1.6, py + 11, 1.7, 'rgba(255,255,255,0.9)');
  }
}
