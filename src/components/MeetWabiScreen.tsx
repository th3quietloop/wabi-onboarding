"use client";

import { forwardRef } from "react";

const MeetWabiScreen = forwardRef<HTMLDivElement>(
  function MeetWabiScreen(_props, ref) {
    return (
      <div
        ref={ref}
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          zIndex: 8,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        {/* Frosted sphere */}
        <div
          className="frosted-sphere mb-8"
          style={{
            width: 100,
            height: 100,
          }}
        />

        <h2
          className="text-center"
          style={{
            fontSize: "clamp(28px, 7vw, 42px)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            color: "#1A1A1A",
          }}
        >
          Meet Wabi.
        </h2>
      </div>
    );
  }
);

export default MeetWabiScreen;
