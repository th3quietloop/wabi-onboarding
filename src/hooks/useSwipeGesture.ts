"use client";

import { useRef, useState, useEffect, useCallback, RefObject } from "react";

interface SwipeGestureResult {
  progress: number;
  isActive: boolean;
  hasTriggered: boolean;
  ref: RefObject<HTMLDivElement | null>;
}

export function useSwipeGesture(threshold = 0.35): SwipeGestureResult {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const startY = useRef(0);
  const currentProgress = useRef(0);

  const handleStart = useCallback(
    (clientY: number) => {
      if (hasTriggered) return;
      startY.current = clientY;
      setIsActive(true);
    },
    [hasTriggered]
  );

  const handleMove = useCallback(
    (clientY: number) => {
      if (!isActive || hasTriggered) return;
      const delta = startY.current - clientY;
      const viewportHeight = window.innerHeight;
      const raw = Math.max(0, Math.min(1, delta / (viewportHeight * 0.5)));
      // Ease the progress for a more satisfying feel
      const eased = raw * raw * (3 - 2 * raw); // smoothstep
      currentProgress.current = eased;
      setProgress(eased);

      if (eased >= threshold) {
        setHasTriggered(true);
        setIsActive(false);
        setProgress(1);
      }
    },
    [isActive, hasTriggered, threshold]
  );

  const handleEnd = useCallback(() => {
    if (hasTriggered) return;
    setIsActive(false);
    if (currentProgress.current < threshold) {
      // Spring back
      setProgress(0);
      currentProgress.current = 0;
    }
  }, [hasTriggered, threshold]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      handleStart(e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientY);
    };
    const onTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      handleEnd();
    };

    const onMouseDown = (e: MouseEvent) => handleStart(e.clientY);
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientY);
    const onMouseUp = () => handleEnd();

    // Wheel support for desktop testing
    const onWheel = (e: WheelEvent) => {
      if (hasTriggered) return;
      e.preventDefault();
      const delta = e.deltaY;
      if (delta > 0) {
        const newProgress = Math.min(1, currentProgress.current + delta / 500);
        currentProgress.current = newProgress;
        setProgress(newProgress);
        if (newProgress >= threshold) {
          setHasTriggered(true);
          setProgress(1);
        }
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: false });
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, [handleStart, handleMove, handleEnd, hasTriggered, threshold]);

  return { progress, isActive, hasTriggered, ref };
}
