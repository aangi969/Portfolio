// High-resolution website atlas rebuilt from Buddy's original transparent artwork.
// Nine 384 × 416 rows: seven animation states and sixteen gaze directions.
// The former horizontal running rows are intentionally omitted.
export const BUDDY_COLUMNS = 8;
export const BUDDY_ROWS = 9;
export const NEUTRAL_FRAME = { row: 0, column: 6 } as const;

export const BUDDY_ANIMATIONS = {
  idle: { row: 0, durations: [280, 110, 110, 140, 140, 320], label: 'Idle only', representative: 0 },
  wave: { row: 1, durations: [140, 140, 140, 280], label: 'Wave', representative: 2 },
  jump: { row: 2, durations: [140, 140, 140, 140, 280], label: 'Jump', representative: 2 },
  oops: { row: 3, durations: [140, 140, 140, 140, 140, 140, 140, 240], label: 'Oops', representative: 3 },
  waiting: { row: 4, durations: [150, 150, 150, 150, 150, 260], label: 'Waiting', representative: 2 },
  working: { row: 5, durations: [150, 150, 110, 220, 150, 250], label: 'Working on laptop', representative: 0 },
  review: { row: 6, durations: [150, 150, 150, 150, 150, 280], label: 'Reviewing', representative: 3 },
} satisfies Record<string, { row: number; durations: number[]; label: string; representative: number }>;

export type BuddyAnimation = keyof typeof BUDDY_ANIMATIONS;
export type BuddyMode = 'auto' | 'still' | BuddyAnimation;
export type BuddyFrame = { row: number; column: number };
export type AvatarBounds = { left: number; top: number; width: number; height: number };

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

// The sprite cell contains transparent margins. Track only within a small
// radius of the visible character, not the rest of the hero or viewport.
export function isPointerNearAvatar(x: number, y: number, bounds: AvatarBounds): boolean {
  if (bounds.width <= 0 || bounds.height <= 0) return false;
  const left = bounds.left + bounds.width * 0.22;
  const right = bounds.left + bounds.width * 0.78;
  const top = bounds.top + bounds.height * 0.04;
  const bottom = bounds.top + bounds.height * 0.97;
  const dx = Math.max(left - x, 0, x - right);
  const dy = Math.max(top - y, 0, y - bottom);
  const radius = Math.min(88, Math.max(42, bounds.width * 0.23));
  return Math.hypot(dx, dy) <= radius;
}

// The final two rows are the head/eye poses; 000° is screen-up.
export function lookFrame(dx: number, dy: number): BuddyFrame {
  if (Math.hypot(dx, dy) < 18) return NEUTRAL_FRAME;
  const clockwise = (Math.atan2(dx, -dy) + 2 * Math.PI) % (2 * Math.PI);
  const direction = Math.round(clockwise / (Math.PI / 8)) % 16;
  return { row: 7 + Math.floor(direction / 8), column: direction % 8 };
}

export function spritePosition(frame: BuddyFrame): string {
  return `${(frame.column / (BUDDY_COLUMNS - 1)) * 100}% ${(frame.row / (BUDDY_ROWS - 1)) * 100}%`;
}
