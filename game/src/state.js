// Second Glance - game state and rules, kept apart from drawing and input.
// The renderer reads this object; input calls its methods; sounds and
// particles are queued as events for the main loop to play back.

import { LEVELS } from './levels.js';

export const HINTS_PER_LEVEL = 3;
export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 40;
export const HINT_SCORE_COST = 75;

export function formatClock(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

export class GameState {
  constructor() {
    this.mode = 'title'; // title | playing | paused | help | complete | summary
    this.levelIndex = 0;
    this.unlocked = 1;
    this.totalScore = 0;
    this.levelResults = [];
    this.events = [];
    this.resetLevelFields();
  }

  resetLevelFields() {
    this.foundIds = new Set();
    this.foundOrder = [];
    this.mistakes = 0;
    this.hintsLeft = HINTS_PER_LEVEL;
    this.hintsUsed = 0;
    this.elapsed = 0;
    this.penaltySeconds = 0;
    this.levelScore = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.hintTargetId = null;
    this.hintUntil = 0;
    this.lastFoundId = null;
    this.lastFoundAt = -10;
    this.wrongMarks = [];
    this.message = '';
    this.messageUntil = 0;
    this.levelBonus = null;
    this.stars = 0;
  }

  get level() {
    return LEVELS[this.levelIndex];
  }

  get foundCount() {
    return this.foundIds.size;
  }

  get totalCount() {
    return this.level.differences.length;
  }

  get remaining() {
    return this.totalCount - this.foundCount;
  }

  get displaySeconds() {
    return this.elapsed + this.penaltySeconds;
  }

  get streakMultiplier() {
    return 1 + Math.min(this.streak, 6) * 0.25;
  }

  emit(type, detail = {}) {
    this.events.push({ type, ...detail });
  }

  drainEvents() {
    const events = this.events;
    this.events = [];
    return events;
  }

  startLevel(index, { keepTotal = true } = {}) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    if (!keepTotal) {
      this.totalScore = 0;
      this.levelResults = [];
    }
    this.resetLevelFields();
    this.mode = 'playing';
    this.message = `Find ${this.totalCount} differences`;
    this.messageUntil = 3.2;
    this.emit('level-start', { levelIndex: this.levelIndex });
  }

  restartLevel() {
    // Restarting forfeits this attempt's score but keeps the gallery total
    // from earlier pictures.
    this.totalScore -= this.levelScore;
    if (this.levelBonus) this.totalScore -= this.levelBonus.total;
    this.startLevel(this.levelIndex);
  }

  setMessage(text, seconds = 2.6) {
    this.message = text;
    this.messageUntil = this.elapsed + seconds;
  }

  // A mark attempt at scene coordinates. Returns 'found', 'already',
  // 'wrong' or 'ignored' so input and tests can react precisely.
  markAt(x, y, now, panel = 0) {
    if (this.mode !== 'playing') return 'ignored';
    let nearest = null;
    let nearestDistance = Infinity;
    for (const diff of this.level.differences) {
      const distance = Math.hypot(x - diff.x, y - diff.y);
      if (distance < nearestDistance) {
        nearest = diff;
        nearestDistance = distance;
      }
    }
    if (nearest && nearestDistance <= nearest.radius) {
      if (this.foundIds.has(nearest.id)) {
        this.setMessage('Already found: ' + nearest.label, 1.8);
        this.emit('already', { id: nearest.id, x, y });
        return 'already';
      }
      this.foundIds.add(nearest.id);
      this.foundOrder.push(nearest.id);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = Math.round(100 * this.streakMultiplier);
      this.levelScore += points;
      this.totalScore += points;
      this.lastFoundId = nearest.id;
      this.lastFoundAt = now;
      if (this.hintTargetId === nearest.id) this.hintTargetId = null;
      this.setMessage(nearest.label, 2.8);
      this.emit('found', {
        id: nearest.id, x: nearest.x, y: nearest.y,
        points, streak: this.streak, label: nearest.label,
      });
      if (this.remaining === 0) this.completeLevel();
      return 'found';
    }
    this.streak = 0;
    this.mistakes += 1;
    this.penaltySeconds += WRONG_TIME_PENALTY;
    const lost = Math.min(WRONG_SCORE_PENALTY, this.levelScore);
    this.levelScore -= lost;
    this.totalScore -= lost;
    this.wrongMarks.push({ x, y, at: now, panel });
    this.setMessage(`Not there. +${WRONG_TIME_PENALTY}s`, 1.8);
    this.emit('wrong', { x, y, mistakes: this.mistakes });
    return 'wrong';
  }

  useHint(now) {
    if (this.mode !== 'playing') return null;
    if (this.hintsLeft <= 0) {
      this.setMessage('No hints left in this picture', 2);
      this.emit('locked');
      return null;
    }
    const unfound = this.level.differences.filter((diff) => !this.foundIds.has(diff.id));
    if (unfound.length === 0) return null;
    // Hint at the unfound difference nearest the middle of the picture,
    // which keeps hints helpful without giving away the hardest corners.
    const target = unfound.reduce((best, diff) => {
      const score = Math.hypot(diff.x - 284, diff.y - 270);
      return !best || score < best.score ? { diff, score } : best;
    }, null).diff;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    const lost = Math.min(HINT_SCORE_COST, this.levelScore);
    this.levelScore -= lost;
    this.totalScore -= lost;
    this.hintTargetId = target.id;
    this.hintUntil = now + 4.5;
    this.setMessage('Look inside the amber ring', 2.4);
    this.emit('hint', { id: target.id, x: target.x, y: target.y });
    return target;
  }

  completeLevel() {
    const timeBonus = Math.max(0, Math.round((this.level.parSeconds - this.displaySeconds) * 5));
    const cleanBonus = this.mistakes === 0 ? 300 : 0;
    const streakBonus = this.bestStreak >= 5 ? 150 : 0;
    const total = timeBonus + cleanBonus + streakBonus;
    this.levelBonus = { timeBonus, cleanBonus, streakBonus, total };
    this.totalScore += total;
    this.levelScore += total;
    // Stars reward a clean, quick, unaided hunt.
    let stars = 1;
    if (this.mistakes <= 2 && this.hintsUsed <= 1) stars = 2;
    if (this.mistakes === 0 && this.hintsUsed === 0 && this.displaySeconds <= this.level.parSeconds) stars = 3;
    this.stars = stars;
    this.levelResults[this.levelIndex] = {
      title: this.level.title,
      seconds: Math.round(this.displaySeconds),
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
      score: this.levelScore,
      stars,
    };
    this.unlocked = Math.max(this.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this.mode = this.levelIndex === LEVELS.length - 1 ? 'summary' : 'complete';
    this.emit(this.mode === 'summary' ? 'gallery-complete' : 'level-complete', {
      stars, bonus: total,
    });
  }

  nextLevel() {
    if (this.levelIndex < LEVELS.length - 1) this.startLevel(this.levelIndex + 1);
  }

  togglePause() {
    if (this.mode === 'playing') {
      this.mode = 'paused';
      this.emit('click');
    } else if (this.mode === 'paused') {
      this.mode = 'playing';
      this.emit('click');
    }
  }

  showHelp() {
    if (this.mode === 'playing' || this.mode === 'paused' || this.mode === 'title') {
      this.helpReturn = this.mode;
      this.mode = 'help';
      this.emit('click');
    }
  }

  closeOverlay() {
    if (this.mode === 'help') {
      this.mode = this.helpReturn || 'playing';
      this.emit('click');
    } else if (this.mode === 'paused') {
      this.mode = 'playing';
      this.emit('click');
    }
  }

  goToTitle() {
    this.mode = 'title';
    this.emit('click');
  }

  // Advance timers and expire transient marks. `now` is a monotonic clock
  // in seconds owned by the main loop; `dt` is this frame's slice.
  update(dt, now) {
    if (this.mode === 'playing') this.elapsed += dt;
    this.wrongMarks = this.wrongMarks.filter((mark) => now - mark.at < 1.1);
    if (this.hintTargetId && now > this.hintUntil) this.hintTargetId = null;
  }

  summaryTotals() {
    const played = this.levelResults.filter(Boolean);
    return {
      pictures: played.length,
      seconds: played.reduce((sum, r) => sum + r.seconds, 0),
      mistakes: played.reduce((sum, r) => sum + r.mistakes, 0),
      hints: played.reduce((sum, r) => sum + r.hintsUsed, 0),
      stars: played.reduce((sum, r) => sum + r.stars, 0),
      maxStars: LEVELS.length * 3,
    };
  }

  // Deterministic pre-found state for the maker's screenshots: the exact
  // same game, simply part-way through a hunt with plausible numbers.
  applyShotPreset(preset) {
    const presets = {
      cover: { level: 0, found: [0, 3, 6], elapsed: 84, score: 1450, streak: 3, mistakes: 1, hintsLeft: 2 },
      greenhouse: { level: 1, found: [0, 2, 3, 4, 7], elapsed: 112, score: 2380, streak: 4, mistakes: 1, hintsLeft: 2, hintIndex: 1 },
      market: { level: 2, found: [1, 2, 4, 7], elapsed: 97, score: 1975, streak: 2, mistakes: 2, hintsLeft: 3 },
      observatory: { level: 4, found: [0, 2, 3, 5, 7, 8], elapsed: 141, score: 3260, streak: 5, mistakes: 1, hintsLeft: 1 },
    };
    const chosen = presets[preset];
    if (!chosen) return false;
    this.unlocked = LEVELS.length;
    this.startLevel(chosen.level, { keepTotal: false });
    this.drainEvents();
    for (const index of chosen.found) {
      const diff = this.level.differences[index];
      if (diff) {
        this.foundIds.add(diff.id);
        this.foundOrder.push(diff.id);
      }
    }
    this.elapsed = chosen.elapsed;
    this.levelScore = chosen.score;
    this.totalScore = chosen.score;
    this.streak = chosen.streak;
    this.bestStreak = chosen.streak;
    this.mistakes = chosen.mistakes;
    this.hintsLeft = chosen.hintsLeft;
    this.hintsUsed = HINTS_PER_LEVEL - chosen.hintsLeft;
    const last = this.level.differences[chosen.found[chosen.found.length - 1]];
    this.lastFoundId = last ? last.id : null;
    this.message = '';
    this.messageUntil = 0;
    if (chosen.hintIndex !== undefined) {
      const hintDiff = this.level.differences[chosen.hintIndex];
      if (hintDiff && !this.foundIds.has(hintDiff.id)) {
        this.hintTargetId = hintDiff.id;
        this.hintUntil = Number.POSITIVE_INFINITY;
      }
    }
    return true;
  }
}
