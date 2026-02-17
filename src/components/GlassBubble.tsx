"use client";

import { forwardRef } from "react";

interface GlassBubbleProps {
  size: number;
  color?: string;
}

const GlassBubble = forwardRef<HTMLDivElement, GlassBubbleProps>(
  function GlassBubble({ size, color }, ref) {
    return (
      <div
        ref={ref}
        className="glass-bubble absolute"
        style={{
          width: size,
          height: size,
          background: color
            ? `radial-gradient(circle at 30% 30%, ${color}40, ${color}20)`
            : "rgba(255, 255, 255, 0.15)",
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.4) 0%, transparent 60%)",
          }}
        />
      </div>
    );
  }
);

export default GlassBubble;
