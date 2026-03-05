"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { quotes } from "@/data/quotes";
import SpinButton from "./SpinButton";

export default function QuoteRoulette() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [speed, setSpeed] = useState(0); // 0-1, used for motion blur intensity
  const lastIndexRef = useRef(-1);
  const sequentialRef = useRef(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const spin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setIsRevealed(false);
    setHasSpun(true);
    setSpeed(1);

    // Pick a target that differs from the last result
    let targetIndex: number;
    do {
      targetIndex = Math.floor(Math.random() * quotes.length);
    } while (targetIndex === lastIndexRef.current && quotes.length > 1);
    lastIndexRef.current = targetIndex;

    sequentialRef.current = currentIndex;

    const totalDuration = 3500;
    const minInterval = 50;
    const maxInterval = 500;
    const startTime = performance.now();
    let lastTick = startTime;

    function tick(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);

      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const currentInterval =
        minInterval + (maxInterval - minInterval) * eased;

      // Speed factor for visual effects (1 = fast, 0 = stopped)
      setSpeed(1 - eased);

      if (now - lastTick >= currentInterval) {
        lastTick = now;
        if (t < 1) {
          // Sequential cycling for reel effect
          sequentialRef.current =
            (sequentialRef.current + 1) % quotes.length;
          setCurrentIndex(sequentialRef.current);
        }
      }

      if (t < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setCurrentIndex(targetIndex);
        setIsSpinning(false);
        setIsRevealed(true);
        setSpeed(0);
        animationRef.current = null;
      }
    }

    animationRef.current = requestAnimationFrame(tick);
  }, [isSpinning, currentIndex]);

  const quote = quotes[currentIndex];

  // Dynamic motion blur based on speed
  const motionBlur = isSpinning ? `blur(${speed * 2}px)` : "none";
  const motionStretch = isSpinning ? `scaleY(${1 + speed * 0.08})` : "scaleY(1)";

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8">
      {/* Card with slot-machine viewport */}
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-zinc-900"
        aria-live="polite"
      >
        {/* Top gradient mask */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-16 bg-gradient-to-b from-white via-white/80 to-transparent transition-opacity duration-300 dark:from-zinc-900 dark:via-zinc-900/80"
          style={{ opacity: isSpinning ? 1 : 0 }}
        />
        {/* Bottom gradient mask */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-16 bg-gradient-to-t from-white via-white/80 to-transparent transition-opacity duration-300 dark:from-zinc-900 dark:via-zinc-900/80"
          style={{ opacity: isSpinning ? 1 : 0 }}
        />

        {/* Reel viewport */}
        <div className="relative p-8 sm:p-10" style={{ minHeight: "200px" }}>
          {!hasSpun ? (
            <p className="text-center text-lg text-zinc-400 dark:text-zinc-500">
              ボタンを押して名言を引こう
            </p>
          ) : (
            <div
              key={currentIndex}
              className={
                isSpinning
                  ? "animate-[slot-up_80ms_ease-out]"
                  : isRevealed
                    ? "animate-[reveal-bounce_0.5s_ease-out]"
                    : ""
              }
              style={{
                filter: motionBlur,
                transform: motionStretch,
                willChange: isSpinning ? "transform, filter" : "auto",
              }}
            >
              <blockquote className="text-xl font-medium italic leading-relaxed text-zinc-800 dark:text-zinc-100 sm:text-2xl">
                &ldquo;{quote.text}&rdquo;
              </blockquote>

              {/* Japanese translation - hidden during fast spin, fades in as it slows */}
              <div
                className="overflow-hidden transition-all duration-200"
                style={{
                  maxHeight: isSpinning && speed > 0.4 ? "0px" : "200px",
                  opacity: isSpinning && speed > 0.4 ? 0 : 1,
                  marginTop: isSpinning && speed > 0.4 ? "0px" : "16px",
                }}
              >
                <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                  {quote.textJa}
                </p>
              </div>

              {/* Author - dimmed during spin */}
              <div
                className="mt-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 transition-opacity duration-200"
                style={{ opacity: isSpinning ? 0.3 : 1 }}
              >
                <span className="font-semibold">{quote.author}</span>
                <span>—</span>
                <span>{quote.origin}</span>
              </div>
            </div>
          )}
        </div>

        {/* Decorative side indicators during spin */}
        <div
          className="absolute top-1/2 left-0 h-[2px] w-6 -translate-y-1/2 bg-indigo-500 transition-opacity duration-300"
          style={{ opacity: isSpinning ? 0.6 : 0 }}
        />
        <div
          className="absolute top-1/2 right-0 h-[2px] w-6 -translate-y-1/2 bg-indigo-500 transition-opacity duration-300"
          style={{ opacity: isSpinning ? 0.6 : 0 }}
        />
      </div>

      <SpinButton onClick={spin} disabled={isSpinning} isSpinning={isSpinning} />
    </div>
  );
}
