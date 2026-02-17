"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface SwipeHintProps {
  visible: boolean;
}

export default function SwipeHint({ visible }: SwipeHintProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!arrowRef.current || !visible) return;

    const ctx = gsap.context(() => {
      gsap.to(arrowRef.current, {
        y: -8,
        duration: 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, [visible]);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.to(containerRef.current, {
      opacity: visible ? 1 : 0,
      duration: 0.3,
    });
  }, [visible]);

  return (
    <div
      ref={containerRef}
      className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      style={{ opacity: 0 }}
    >
      <svg
        ref={arrowRef}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#999]"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
      <span
        className="text-sm tracking-wider"
        style={{ color: "#999", fontWeight: 300 }}
      >
        Swipe up to enter
      </span>
    </div>
  );
}
