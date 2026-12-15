// Second Glance - the five gallery pictures and where they quietly change.
// Coordinates live in scene space (568 x 540) and are shared by both panels,
// so a mark made on either picture lands on the same spot in the other.

function difference(id, x, y, radius, label, kind) {
  return { id, x, y, radius, label, kind };
}

export const LEVELS = [
  {
    id: 'harbour',
    title: 'Harbour at Dawn',
    subtitle: 'Fishing boats, first light, and one very patient cat',
    leftLabel: 'Morning',
    rightLabel: 'Slightly Later',
    parSeconds: 150,
    accent: '#e8875a',
    frame: '#5a3d2b',
    differences: [
      difference('sun-cloud', 438, 86, 42, 'A cloud drifts across the sun', 'added'),
      difference('lighthouse-stripes', 82, 214, 44, 'The lighthouse bands change colour', 'colour'),
      difference('gulls', 196, 72, 40, 'One gull leaves the sky', 'count'),
      difference('sail-emblem', 302, 318, 42, 'The sail emblem turns from star to moon', 'pattern'),
      difference('cafe-sign', 478, 292, 46, 'The cafe sign swaps its special', 'text'),
      difference('crates', 138, 472, 46, 'A crate vanishes from the pier', 'missing'),
      difference('pier-cat', 392, 468, 40, 'The pier cat wanders off', 'missing'),
      difference('reflection', 82, 438, 42, 'The lighthouse reflection fades', 'reflection'),
    ],
  },
  {
    id: 'greenhouse',
    title: 'The Glasshouse',
    subtitle: 'Ferns, orchids and warm green light',
    leftLabel: 'Before Watering',
    rightLabel: 'After Watering',
    parSeconds: 165,
    accent: '#4f9d69',
    frame: '#33503c',
    differences: [
      difference('hanging-lantern', 196, 74, 38, 'A hanging lantern is taken down', 'missing'),
      difference('butterfly', 262, 128, 36, 'A butterfly arrives', 'added'),
      difference('monstera-leaf', 116, 206, 48, 'The great monstera leaf is pruned', 'missing'),
      difference('orchid-colour', 452, 142, 42, 'The orchids bloom a new colour', 'colour'),
      difference('fern-sign', 330, 262, 48, 'The plant sign is rewritten', 'text'),
      difference('flower-pots', 486, 462, 44, 'One flower pot is carried away', 'count'),
      difference('watering-can', 322, 474, 54, 'The watering can moves along the path', 'moved'),
      difference('bench-cat', 150, 486, 44, 'The sleeping cat wakes and leaves', 'missing'),
    ],
  },
  {
    id: 'market',
    title: 'Night Market',
    subtitle: 'Lanterns, noodles and puddles full of neon',
    leftLabel: 'Opening Time',
    rightLabel: 'An Hour On',
    parSeconds: 180,
    accent: '#d94f6a',
    frame: '#43283e',
    differences: [
      difference('moon-phase', 502, 66, 38, 'The moon fills out', 'pattern'),
      difference('centre-lantern', 304, 92, 40, 'The middle lantern goes out', 'missing'),
      difference('lantern-colour', 128, 104, 40, 'A lantern changes its glow', 'colour'),
      difference('awning-stripes', 146, 252, 50, 'The stall awning is re-striped', 'pattern'),
      difference('noodle-sign', 366, 196, 52, 'The stall changes its menu', 'text'),
      difference('balloon', 478, 150, 40, 'A balloon escapes upward', 'added'),
      difference('vendor-hat', 262, 368, 42, 'The vendor swaps hats', 'colour'),
      difference('market-crates', 92, 478, 46, 'A crate is sold from the stack', 'count'),
      difference('puddle-neon', 408, 492, 48, 'The neon leaves the puddle', 'reflection'),
    ],
  },
  {
    id: 'cabin',
    title: 'Mountain Cabin',
    subtitle: 'Firelight, cocoa and snow against the window',
    leftLabel: 'Suppertime',
    rightLabel: 'Story Time',
    parSeconds: 195,
    accent: '#c46a3a',
    frame: '#4a3220',
    differences: [
      difference('snowman', 176, 168, 46, 'A snowman appears outside', 'added'),
      difference('painting', 338, 148, 44, 'The painting trades sun for moon', 'pattern'),
      difference('wall-clock', 472, 140, 42, 'The clock jumps ahead', 'moved'),
      difference('herb-bundle', 524, 238, 38, 'The hanging herbs are picked', 'missing'),
      difference('big-book', 452, 318, 46, 'The big book changes its cover', 'colour'),
      difference('fire-flame', 118, 372, 48, 'The fire burns a stranger colour', 'colour'),
      difference('cocoa-mug', 302, 404, 38, 'The cocoa mug is finished', 'missing'),
      difference('hearth-cat', 214, 470, 44, 'The hearth cat slips away', 'missing'),
      difference('rug-pattern', 360, 498, 54, 'The rug pattern is rewoven', 'pattern'),
    ],
  },
  {
    id: 'observatory',
    title: 'Observatory Library',
    subtitle: 'Star charts, telescopes and one watchful owl',
    leftLabel: 'Dusk Watch',
    rightLabel: 'Midnight Watch',
    parSeconds: 210,
    accent: '#6a6fd4',
    frame: '#2e2c52',
    differences: [
      difference('dome-moon', 284, 104, 44, 'The moon through the dome fills', 'pattern'),
      difference('shelf-owl', 478, 128, 40, 'The owl leaves its shelf', 'missing'),
      difference('star-chart', 138, 168, 48, 'A new star joins the chart', 'added'),
      difference('banner-word', 284, 224, 54, 'The banner names a new visitor', 'text'),
      difference('shelf-book', 508, 292, 44, 'A tall book changes colour', 'colour'),
      difference('hourglass', 368, 322, 38, 'The hourglass runs out', 'moved'),
      difference('telescope-band', 414, 402, 54, 'The telescope band is repainted', 'colour'),
      difference('globe-ocean', 112, 424, 48, 'The globe oceans turn violet', 'colour'),
      difference('candles', 214, 448, 42, 'One candle is snuffed', 'count'),
      difference('cushion-pattern', 322, 486, 48, 'The cushion pattern changes', 'pattern'),
    ],
  },
];

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) || LEVELS[0];
}

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}
