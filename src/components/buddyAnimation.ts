// Dot's validated v2 sprite atlas: 8 columns × 11 rows, 192 × 208 px per cell.
export const BUDDY_COLUMNS = 8;
export const BUDDY_ROWS = 11;
export const NEUTRAL_FRAME = { row: 0, column: 6 } as const;

export const BUDDY_ANIMATIONS = {
  idle: { row: 0, durations: [280, 110, 110, 140, 140, 320], label: 'Idle', representative: 0 },
  'run-right': { row: 1, durations: [120, 120, 120, 120, 120, 120, 120, 220], label: 'Run right', representative: 0 },
  'run-left': { row: 2, durations: [120, 120, 120, 120, 120, 120, 120, 220], label: 'Run left', representative: 0 },
  wave: { row: 3, durations: [140, 140, 140, 280], label: 'Wave', representative: 2 },
  jump: { row: 4, durations: [140, 140, 140, 140, 280], label: 'Jump', representative: 2 },
  oops: { row: 5, durations: [140, 140, 140, 140, 140, 140, 140, 240], label: 'Oops', representative: 3 },
  waiting: { row: 6, durations: [150, 150, 150, 150, 150, 260], label: 'Waiting', representative: 2 },
  working: { row: 7, durations: [150, 150, 110, 220, 150, 250], label: 'Working on laptop', representative: 0 },
  review: { row: 8, durations: [150, 150, 150, 150, 150, 280], label: 'Reviewing', representative: 3 },
} satisfies Record<string, { row: number; durations: number[]; label: string; representative: number }>;

export type BuddyAnimation = keyof typeof BUDDY_ANIMATIONS;
export type BuddyMode = 'follow' | 'still' | BuddyAnimation;
export type BuddyFrame = { row: number; column: number };

export function animationDuration(animation: BuddyAnimation): number {
  return BUDDY_ANIMATIONS[animation].durations.reduce((total, duration) => total + duration, 0);
}

export function animationFrame(animation: BuddyAnimation, elapsedMs: number, staticPose = false): BuddyFrame {
  const config = BUDDY_ANIMATIONS[animation];
  if (staticPose) return { row: config.row, column: config.representative };
  let elapsed = Math.max(0, elapsedMs) % animationDuration(animation);
  for (let column = 0; column < config.durations.length; column += 1) {
    if (elapsed < config.durations[column]) return { row: config.row, column };
    elapsed -= config.durations[column];
  }
  return { row: config.row, column: 0 };
}

// Row 9 starts at screen-up; the 16 directions proceed clockwise in 22.5° steps.
export function lookFrame(dx: number, dy: number): BuddyFrame {
  if (Math.hypot(dx, dy) < 18) return NEUTRAL_FRAME;
  const clockwise = (Math.atan2(dx, -dy) + 2 * Math.PI) % (2 * Math.PI);
  const direction = Math.round(clockwise / (Math.PI / 8)) % 16;
  return { row: 9 + Math.floor(direction / 8), column: direction % 8 };
}

export function spritePosition(frame: BuddyFrame): string {
  return `${(frame.column / (BUDDY_COLUMNS - 1)) * 100}% ${(frame.row / (BUDDY_ROWS - 1)) * 100}%`;
}
