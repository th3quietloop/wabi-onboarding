"use client";

import { forwardRef } from "react";
import SwipeHint from "./SwipeHint";

interface WelcomeScreenProps {
  swipeProgress: number;
  hasTriggered: boolean;
}

const WelcomeScreen = forwardRef<HTMLDivElement, WelcomeScreenProps>(
  function WelcomeScreen({ swipeProgress, hasTriggered }, ref) {
    const opacity = hasTriggered ? 0 : 1 - swipeProgress * 2;
    const translateY = -swipeProgress * 60;

    return (
      <div
        ref={ref}
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          opacity: Math.max(0, opacity),
          transform: `translateY(${translateY}px)`,
          pointerEvents: hasTriggered ? "none" : "auto",
          zIndex: 10,
        }}
      >
        <h1
          className="text-center px-8 leading-tight"
          style={{
            fontSize: "clamp(28px, 7vw, 42px)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            color: "#1A1A1A",
          }}
        >
          A new era of
          <br />
          software is here.
        </h1>

        <SwipeHint visible={!hasTriggered && swipeProgress < 0.1} />
      </div>
    );
  }
);

export default WelcomeScreen;
