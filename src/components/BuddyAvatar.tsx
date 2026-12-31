'use client';

import { MousePointer2, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  animationDuration,
  animationFrame,
  BUDDY_ANIMATIONS,
  BUDDY_COLUMNS,
  BUDDY_ROWS,
  isPointerNearAvatar,
  lookFrame,
  NEUTRAL_FRAME,
  spritePosition,
  type BuddyAnimation,
  type BuddyFrame,
  type BuddyMode,
} from './buddyAnimation';

type Gesture = { animation: 'wave' | 'jump'; start: number };

export default function BuddyAvatar() {
  const stageRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<BuddyMode>('auto');
  const gestureRef = useRef<Gesture | null>(null);
  const wakePlaybackRef = useRef<() => void>(() => {});
  const [mode, setMode] = useState<BuddyMode>('auto');
  const [frame, setFrame] = useState<BuddyFrame>(NEUTRAL_FRAME);
  const [reducedMotion, setReducedMotion] = useState(false);

  function selectMode(next: BuddyMode) {
    gestureRef.current = null;
    modeRef.current = next;
    setMode(next);
    wakePlaybackRef.current();
  }

  function startGesture(animation: Gesture['animation']) {
    if (modeRef.current === 'still') return;
    // A click/tap jump takes priority over a hover greeting.
    if (animation === 'wave' && (modeRef.current !== 'auto' || gestureRef.current?.animation === 'jump')) return;
    gestureRef.current = { animation, start: performance.now() };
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
    let currentAnimation: BuddyAnimation | 'look' | null = null;
    let animationStart = 0;
    let lastFrame: BuddyFrame = NEUTRAL_FRAME;

    function show(next: BuddyFrame) {
      if (lastFrame.row === next.row && lastFrame.column === next.column) return;
      lastFrame = next;
      setFrame(next);
    }

    function clearPointer() {
      pointer = null;
    }

    function track(event: PointerEvent) {
      if (event.pointerType === 'touch' || motion.matches || modeRef.current !== 'auto') {
        clearPointer();
        return;
      }
      const bounds = sprite!.getBoundingClientRect();
      pointer = isPointerNearAvatar(event.clientX, event.clientY, bounds)
        ? { x: event.clientX, y: event.clientY }
        : null;
    }

    function syncMotion() {
      setReducedMotion(motion.matches);
      if (motion.matches) clearPointer();
      syncPlayback();
    }

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;

      const activeMode = modeRef.current;
      if (activeMode === 'still') {
        clearPointer();
        gestureRef.current = null;
        currentAnimation = null;
        show(NEUTRAL_FRAME);
        return;
      }

      const gesture = gestureRef.current;
      if (gesture) {
        const elapsed = Math.max(0, now - gesture.start);
        if (elapsed < animationDuration(gesture.animation)) {
          show(animationFrame(gesture.animation, elapsed, motion.matches));
          currentAnimation = null;
          raf = window.requestAnimationFrame(tick);
          return;
        }
        gestureRef.current = null;
      }

      let animation: BuddyAnimation | 'look' = activeMode === 'auto' ? 'idle' : activeMode;
      let nextFrame: BuddyFrame | null = null;

      // No translation or rotation of the sprite itself. Only switch to the
      // registered head/eye frames while the pointer is near the character.
      if (!motion.matches && activeMode === 'auto' && pointer) {
        const bounds = sprite!.getBoundingClientRect();
        if (isPointerNearAvatar(pointer.x, pointer.y, bounds)) {
          animation = 'look';
          nextFrame = lookFrame(
            pointer.x - (bounds.left + bounds.width / 2),
            pointer.y - (bounds.top + bounds.height * 0.29),
          );
        } else {
          clearPointer();
        }
      }

      if (animation !== currentAnimation) {
        currentAnimation = animation;
        animationStart = now;
      }

      if (motion.matches && activeMode === 'auto') {
        show(NEUTRAL_FRAME);
      } else if (nextFrame) {
        show(nextFrame);
      } else if (animation !== 'look') {
        show(animationFrame(animation, now - animationStart, motion.matches));
      }

      raf = window.requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (visible && !document.hidden && !raf) {
        raf = window.requestAnimationFrame(tick);
      } else if ((!visible || document.hidden) && raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
        clearPointer();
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

  const currentLabel = mode === 'auto' ? 'Idle · interactive' : mode === 'still' ? 'Paused' : BUDDY_ANIMATIONS[mode].label;

  return (
    <div className="buddy-avatar" aria-label="Buddy, Aangi's animated designer avatar">
      <div className="buddy-stage" ref={stageRef}>
        <div
          ref={spriteRef}
          className="buddy-sprite"
          data-row={frame.row}
          data-column={frame.column}
          style={{
            backgroundSize: `${BUDDY_COLUMNS * 100}% ${BUDDY_ROWS * 100}%`,
            backgroundPosition: spritePosition(frame),
          }}
        >
          <button
            type="button"
            className="buddy-hit-target"
            aria-label={mode === 'still' ? 'Buddy is paused' : 'Make Buddy jump'}
            title={mode === 'still' ? 'Choose an animation to resume' : 'Hover to wave, click or tap to jump'}
            disabled={mode === 'still'}
            onPointerEnter={(event) => {
              if (event.pointerType !== 'touch') startGesture('wave');
            }}
            onClick={() => startGesture('jump')}
          />
        </div>
      </div>
      <div className="buddy-control-bar">
        <div className="buddy-avatar-caption">
          {mode === 'still' ? (
            <Pause size={16} strokeWidth={1.5} aria-hidden="true" />
          ) : mode === 'auto' ? (
            <MousePointer2 size={16} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Play size={16} strokeWidth={1.5} aria-hidden="true" />
          )}
          {mode === 'still' ? <span>Animation paused</span> : reducedMotion ? <span>Still poses · tap to jump</span> : mode === 'auto' ? (
            <>
              <span className="buddy-pointer-hint">Move nearby · hover to wave · click to jump</span>
              <span className="buddy-touch-hint">Tap Buddy to jump</span>
            </>
          ) : <span>{currentLabel}</span>}
        </div>
        <label className="buddy-mode-label">
          <span>Pose</span>
          <select value={mode} onChange={(event) => selectMode(event.target.value as BuddyMode)}>
            <option value="auto">Idle · interactive</option>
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
