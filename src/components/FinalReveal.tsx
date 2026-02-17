"use client";

import { forwardRef, useRef } from "react";
import GlassBubble from "./GlassBubble";

const BUBBLE_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#FFE66D",
  "#A78BFA",
  "#F97316",
  "#06B6D4",
  "#EC4899",
];

const BUBBLE_SIZES = [90, 70, 55, 45, 65, 50, 40];

export interface FinalRevealHandle {
  bubbleRefs: (HTMLDivElement | null)[];
  containerRef: HTMLDivElement | null;
  buttonsRef: HTMLDivElement | null;
  subtitleRef: HTMLDivElement | null;
}

const FinalReveal = forwardRef<FinalRevealHandle>(
  function FinalReveal(_props, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLDivElement>(null);
    const bubbleRefsArr = useRef<(HTMLDivElement | null)[]>([]);

    // Expose refs
    if (typeof ref === "function") {
      ref({
        bubbleRefs: bubbleRefsArr.current,
        containerRef: containerRef.current,
        buttonsRef: buttonsRef.current,
        subtitleRef: subtitleRef.current,
      });
    } else if (ref) {
      ref.current = {
        bubbleRefs: bubbleRefsArr.current,
        containerRef: containerRef.current,
        buttonsRef: buttonsRef.current,
        subtitleRef: subtitleRef.current,
      };
    }

    return (
      <div
        ref={containerRef}
        className="absolute inset-0 flex flex-col items-center justify-end"
        style={{
          zIndex: 7,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        {/* Bubble container - centered */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {BUBBLE_SIZES.map((size, i) => (
            <GlassBubble
              key={i}
              ref={(el) => {
                bubbleRefsArr.current[i] = el;
              }}
              size={size}
              color={BUBBLE_COLORS[i]}
            />
          ))}
        </div>

        {/* Text section */}
        <div className="flex flex-col items-center px-8 mb-8" style={{ zIndex: 2 }}>
          <h2
            className="text-center mb-2"
            style={{
              fontSize: "clamp(28px, 7vw, 42px)",
              fontWeight: 300,
              letterSpacing: "-0.02em",
              color: "#1A1A1A",
            }}
          >
            Meet Wabi.
          </h2>
          <p
            ref={subtitleRef}
            className="text-center"
            style={{
              fontSize: "clamp(20px, 5vw, 32px)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
              color: "#1A1A1A",
              opacity: 0,
            }}
          >
            The first personal
            <br />
            software platform.
          </p>
        </div>

        {/* Sign-in buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col gap-3 w-full px-6 pb-12"
          style={{ opacity: 0, transform: "translateY(40px)" }}
        >
          <button
            className="flex items-center justify-center gap-3 w-full py-4 rounded-full"
            style={{
              background: "rgba(255, 255, 255, 0.9)",
              border: "1px solid rgba(0, 0, 0, 0.08)",
              fontSize: 16,
              fontWeight: 500,
              color: "#1A1A1A",
              cursor: "pointer",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              />
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              />
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              />
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              />
            </svg>
            Continue with Google
          </button>

          <button
            className="flex items-center justify-center gap-3 w-full py-4 rounded-full"
            style={{
              background: "#000",
              fontSize: 16,
              fontWeight: 500,
              color: "#fff",
              cursor: "pointer",
              border: "none",
            }}
          >
            <svg width="18" height="22" viewBox="0 0 18 22" fill="white">
              <path d="M14.94 5.19A4.38 4.38 0 0 0 16 2.5a4.44 4.44 0 0 0-2.93 1.52 4.17 4.17 0 0 0-1.02 2.61 3.7 3.7 0 0 0 2.89-1.44zm2.52 7.44a4.51 4.51 0 0 1 .54-2.23 4.73 4.73 0 0 1 1.52-1.66A4.87 4.87 0 0 0 16.56 6.5a4.88 4.88 0 0 0-2.23.55 4.2 4.2 0 0 1-1.63.42 4.2 4.2 0 0 1-1.56-.4A5.3 5.3 0 0 0 9 6.5c-1.42 0-2.7.57-3.65 1.74A6.45 6.45 0 0 0 4 13.5c.01 1.45.36 2.93 1.06 4.44A12.1 12.1 0 0 0 7.14 21c.58.63 1.12.95 1.62.95.43 0 .93-.16 1.5-.49a4.09 4.09 0 0 1 1.86-.49c.66 0 1.23.16 1.7.49.48.33.93.49 1.36.49.56 0 1.13-.36 1.7-1.08a13.3 13.3 0 0 0 1.58-2.87z" />
            </svg>
            Continue with Apple
          </button>
        </div>
      </div>
    );
  }
);

export default FinalReveal;
