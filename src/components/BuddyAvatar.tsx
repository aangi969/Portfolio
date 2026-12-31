'use client';

import { MousePointer2, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  animationDuration,
  animationFrame,
  BUDDY_ANIMATIONS,
  BUDDY_COLUMNS,
  BUDDY_ROWS,
  lookFrame,
  NEUTRAL_FRAME,
  spritePosition,
  type BuddyAnimation,
  type BuddyFrame,
  type BuddyMode,
} from './buddyAnimation';

const CLAMP = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function BuddyAvatar() {
  const stageRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLButtonElement>(null);
  const modeRef = useRef<BuddyMode>('follow');
  const waveUntilRef = useRef<number | null>(null);
  const wakePlaybackRef = useRef<() => void>(() => {});
  const [mode, setMode] = useState<BuddyMode>('follow');
  const [frame, setFrame] = useState<BuddyFrame>(NEUTRAL_FRAME);
  const [reducedMotion, setReducedMotion] = useState(false);

  function selectMode(next: BuddyMode) {
    waveUntilRef.current = null;
    modeRef.current = next;
    setMode(next);
    wakePlaybackRef.current();
  }

  function greet() {
    if (modeRef.current === 'still') return;
    modeRef.current = 'wave';
    waveUntilRef.current = performance.now() + animationDuration('wave');
    setMode('wave');
    wakePlaybackRef.current();
  }

  useEffect(() => {
    const stage = stageRef.current;
    const sprite = spriteRef.current;
    if (!stage || !sprite) return;

    const hero = stage.closest<HTMLElement>('.hero-section');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointer: { x: number; y: number } | null = null;
    let visible = true;
    let raf = 0;
    let lastTime = 0;
    let currentX = 0;
    let appliedX = 0;
    let currentAnimation: BuddyAnimation | 'look' = 'idle';
    let animationStart = 0;
    let lastFrame: BuddyFrame = NEUTRAL_FRAME;

    function show(next: BuddyFrame) {
      if (lastFrame.row === next.row && lastFrame.column === next.column) return;
      lastFrame = next;
      setFrame(next);
    }

    function track(event: PointerEvent) {
      if (event.pointerType === 'touch' || motion.matches || modeRef.current === 'still') return;
      pointer = { x: event.clientX, y: event.clientY };
    }

    function clearPointer() {
      pointer = null;
    }

    function syncMotion() {
      setReducedMotion(motion.matches);
      if (motion.matches) clearPointer();
    }

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;

      const elapsed = lastTime ? Math.min(now - lastTime, 50) : 16;
      lastTime = now;

      if (waveUntilRef.current !== null && now >= waveUntilRef.current) {
        waveUntilRef.current = null;
        modeRef.current = 'follow';
        setMode('follow');
      }

      const activeMode = modeRef.current;
      // The user-requested still mode stops playback entirely, not just gaze.
      // Selecting an animation later wakes the loop again.
      if (activeMode === 'still') {
        clearPointer();
        currentX = 0;
        if (appliedX !== 0) {
          sprite!.style.transform = 'translateX(0px)';
          appliedX = 0;
        }
        currentAnimation = 'idle';
        animationStart = now;
        show(NEUTRAL_FRAME);
        return;
      }

      let activeAnimation: BuddyAnimation | 'look' = activeMode === 'follow' ? 'idle' : activeMode;
      let nextFrame: BuddyFrame | null = null;
      let targetX = 0;

      if (!motion.matches && activeMode === 'follow' && pointer) {
        const bounds = stage!.getBoundingClientRect();
        const heroBounds = hero?.getBoundingClientRect() ?? bounds;
        if (pointer.x >= heroBounds.left && pointer.x <= heroBounds.right &&
            pointer.y >= heroBounds.top && pointer.y <= heroBounds.bottom) {
          const travel = Math.max(0, Math.min(bounds.width * 0.24, (bounds.width - sprite!.offsetWidth) / 2 - 8));
          targetX = CLAMP((pointer.x - (bounds.left + bounds.width / 2)) * 0.24, -travel, travel);
          const distance = targetX - currentX;
          if (Math.abs(distance) > 12) {
            activeAnimation = distance > 0 ? 'run-right' : 'run-left';
          } else {
            activeAnimation = 'look';
            const character = sprite!.getBoundingClientRect();
            nextFrame = lookFrame(pointer.x - (character.left + character.width / 2),
              pointer.y - (character.top + character.height * 0.29));
          }
        }
      }

      // Run back to the center when the cursor leaves the hero instead of
      // sliding in a resting pose. Explicit demo modes remain stationary.
      if (activeMode === 'follow' && !motion.matches && activeAnimation === 'idle' &&
          Math.abs(targetX - currentX) > 12) {
        activeAnimation = targetX > currentX ? 'run-right' : 'run-left';
      }

      if (motion.matches) {
        currentX = 0;
      } else {
        currentX += (targetX - currentX) * (1 - Math.exp(-elapsed / 125));
        if (Math.abs(targetX - currentX) < 0.15) currentX = targetX;
      }
      const roundedX = Math.round(currentX * 100) / 100;
      if (roundedX !== appliedX) {
        sprite!.style.transform = `translateX(${roundedX}px)`;
        appliedX = roundedX;
      }

      if (activeAnimation !== currentAnimation) {
        currentAnimation = activeAnimation;
        animationStart = now;
      }

      if (motion.matches && activeMode === 'follow') {
        show(NEUTRAL_FRAME);
      } else if (nextFrame) {
        show(nextFrame);
      } else if (activeAnimation !== 'look') {
        show(animationFrame(activeAnimation, now - animationStart, motion.matches));
      }

      raf = window.requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (visible && !document.hidden && !raf) {
        lastTime = 0;
        raf = window.requestAnimationFrame(tick);
      } else if ((!visible || document.hidden) && raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (!visible) clearPointer();
          syncPlayback();
        })
      : null;
    observer?.observe(stage);

    hero?.addEventListener('pointermove', track, { passive: true });
    hero?.addEventListener('pointerleave', clearPointer);
    window.addEventListener('blur', clearPointer);
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', syncMotion);
    wakePlaybackRef.current = syncPlayback;
    syncMotion();
    syncPlayback();

    return () => {
      wakePlaybackRef.current = () => {};
      observer?.disconnect();
      window.cancelAnimationFrame(raf);
      hero?.removeEventListener('pointermove', track);
      hero?.removeEventListener('pointerleave', clearPointer);
      window.removeEventListener('blur', clearPointer);
      document.removeEventListener('visibilitychange', syncPlayback);
      motion.removeEventListener('change', syncMotion);
    };
  }, []);

  const currentLabel = mode === 'follow' ? 'Follow cursor' : mode === 'still' ? 'Paused' : BUDDY_ANIMATIONS[mode].label;

  return (
    <div className="buddy-avatar" aria-label="Buddy, Aangi's animated designer avatar">
      <div className="buddy-stage" ref={stageRef}>
        <button
          type="button"
          ref={spriteRef}
          className="buddy-sprite"
          aria-label={mode === 'still' ? 'Buddy is paused' : 'Say hello to Buddy'}
          title={mode === 'still' ? 'Choose an animation to resume' : 'Click or tap to wave'}
          disabled={mode === 'still'}
          onClick={greet}
          data-row={frame.row}
          data-column={frame.column}
          style={{
            backgroundSize: `${BUDDY_COLUMNS * 100}% ${BUDDY_ROWS * 100}%`,
            backgroundPosition: spritePosition(frame),
          }}
        />
      </div>
      <div className="buddy-control-bar">
        <div className="buddy-avatar-caption">
          {mode === 'follow' ? <MousePointer2 size={15} aria-hidden="true" /> : <Sparkles size={15} aria-hidden="true" />}
          {mode === 'still' ? <span>Animation paused</span> : reducedMotion ? <span>Still poses · tap to greet</span> : mode === 'follow' ? (
            <>
              <span className="buddy-pointer-hint">Move your cursor · click to greet</span>
              <span className="buddy-touch-hint">Tap Buddy to greet</span>
            </>
          ) : <span>{currentLabel}</span>}
        </div>
        <label className="buddy-mode-label">
          <span>Animation</span>
          <select value={mode} onChange={(event) => selectMode(event.target.value as BuddyMode)}>
            <option value="follow">Follow cursor</option>
            <option value="still">Pause / still</option>
            {Object.entries(BUDDY_ANIMATIONS).map(([value, animation]) => (
              <option value={value} key={value}>{animation.label}</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
