/* =====================================================
   GAME RULES: edit these to tune the battle
   ===================================================== */
export const CONFIG = {
  maxHp: 100,
  damageLine: 20, // row or column
  damageDiagonal: 30, // either diagonal
  streakMultiplier: 1.25,
  woundedHp: 60, // at or below: wounded look
  lowHp: 25, // at or below: critical look and low-HP warning
};

export const INFO = {
  ember: { name: 'Ember', skill: 'Inferno Burst', side: 'left' },
  frost: { name: 'Frost', skill: 'Glacier Spike', side: 'right' },
};

export const PLAYERS = ['ember', 'frost'];

export const LINES = [
  { cells: [0, 1, 2], kind: 'Row' },
  { cells: [3, 4, 5], kind: 'Row' },
  { cells: [6, 7, 8], kind: 'Row' },
  { cells: [0, 3, 6], kind: 'Column' },
  { cells: [1, 4, 7], kind: 'Column' },
  { cells: [2, 5, 8], kind: 'Column' },
  { cells: [0, 4, 8], kind: 'Diagonal' },
  { cells: [2, 4, 6], kind: 'Diagonal' },
];
