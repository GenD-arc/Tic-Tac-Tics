import { CONFIG, LINES } from './config';

export const other = (p) => (p === 'ember' ? 'frost' : 'ember');
export const coinFlip = () => (Math.random() < 0.5 ? 'ember' : 'frost');
export const rnd = (a, b) => a + Math.random() * (b - a);

export const baseFor = (kind) => (kind === 'Diagonal' ? CONFIG.damageDiagonal : CONFIG.damageLine);

/** Damage for a win, given the caster's streak BEFORE this win. */
export const damageFor = (streak, kind) =>
  Math.round(baseFor(kind) * Math.pow(CONFIG.streakMultiplier, streak));

export const findWin = (board, p) =>
  LINES.find((L) => L.cells.every((c) => board[c] === p)) || null;

/**
 * Best line = most of this player's marks in any single line (blocked lines count).
 * On a tie, the line that hits harder is shown.
 */
export function chargeOf(board, p) {
  let best = 0;
  let line = null;
  for (const L of LINES) {
    const c = L.cells.filter((i) => board[i] === p).length;
    if (c > best || (c === best && c > 0 && baseFor(L.kind) > baseFor(line.kind))) {
      best = c;
      line = L;
    }
  }
  return { count: best, line };
}

export function tierOf(hp) {
  if (hp <= 0) return 'ko';
  if (hp <= CONFIG.lowHp) return 'critical';
  if (hp <= CONFIG.woundedHp) return 'wounded';
  return 'healthy';
}
