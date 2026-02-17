"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";
import WelcomeScreen from "./WelcomeScreen";
import OrbScene, { OrbSceneHandle } from "./OrbScene";
import MeetWabiScreen from "./MeetWabiScreen";
import FinalReveal, { FinalRevealHandle } from "./FinalReveal";
import { useSwipeGesture } from "@/hooks/useSwipeGesture";
import { OnboardingPhase } from "@/lib/types";
import { BUBBLE_CONFIGS } from "@/lib/constants";

export default function OnboardingFlow() {
  const { progress, hasTriggered, ref: swipeRef } = useSwipeGesture(0.35);
  const [phase, setPhase] = useState<OnboardingPhase>(OnboardingPhase.WELCOME);
  const [orbVisible, setOrbVisible] = useState(false);

  const orbSceneRef = useRef<OrbSceneHandle>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const meetWabiRef = useRef<HTMLDivElement>(null);
  const finalRevealRef = useRef<FinalRevealHandle>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasStartedAnimation = useRef(false);

  // Run the main animation sequence after swipe triggers
  const runAnimation = useCallback(() => {
    if (hasStartedAnimation.current) return;
    hasStartedAnimation.current = true;
    setOrbVisible(true);
    setPhase(OnboardingPhase.ORB_APPEARING);

    const tl = gsap.timeline({
      onComplete: () => setPhase(OnboardingPhase.FINAL_REVEAL),
    });
    timelineRef.current = tl;

    // Wait a beat for the orb scene to initialize
    tl.to({}, { duration: 0.3 });

    // Phase 1: Orb appears at bottom
    tl.to(
      {},
      {
        duration: 0.8,
        ease: "back.out(1.7)",
        onStart: () => setPhase(OnboardingPhase.ORB_APPEARING),
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const handle = orbSceneRef.current;
          if (handle?.orbUniforms?.u_intensity) {
            (handle.orbUniforms.u_intensity as { value: number }).value = p;
          }
          if (handle?.orbUniforms?.u_scale) {
            (handle.orbUniforms.u_scale as { value: number }).value =
              p * 0.5;
          }
        },
      }
    );

    // Phase 2: Orb glows brighter
    tl.to(
      {},
      {
        duration: 0.4,
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const handle = orbSceneRef.current;
          if (handle?.orbUniforms?.u_intensity) {
            (handle.orbUniforms.u_intensity as { value: number }).value =
              1.0 + p * 0.5;
          }
        },
      }
    );

    // Phase 3: Orb rises to center
    tl.to(
      {},
      {
        duration: 0.8,
        ease: "power2.inOut",
        onStart: () => setPhase(OnboardingPhase.PORTAL_EXPANDING),
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const handle = orbSceneRef.current;
          if (handle?.orbGroup) {
            handle.orbGroup.position.y = -2 + p * 2; // rise from -2 to 0
          }
        },
      }
    );

    // Phase 4: Portal begins expanding
    tl.to(
      {},
      {
        duration: 1.2,
        ease: "power3.inOut",
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const handle = orbSceneRef.current;

          // Fade orb out as portal grows
          if (handle?.orbUniforms?.u_scale) {
            (handle.orbUniforms.u_scale as { value: number }).value =
              0.5 * (1 - p * 0.8);
          }

          // Grow portal
          if (handle?.portalUniforms?.u_radius) {
            (handle.portalUniforms.u_radius as { value: number }).value =
              p * 1.2;
          }
          if (handle?.portalUniforms?.u_aberration) {
            (handle.portalUniforms.u_aberration as { value: number }).value =
              p * 3.0;
          }
          if (handle?.portalUniforms?.u_portalProgress) {
            (
              handle.portalUniforms.u_portalProgress as { value: number }
            ).value = p;
          }
        },
      }
    );

    // Phase 5: Flash and clear - portal covers everything then disappears
    tl.to(
      {},
      {
        duration: 0.3,
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const handle = orbSceneRef.current;
          // Fade portal out
          if (handle?.portalUniforms?.u_portalProgress) {
            (
              handle.portalUniforms.u_portalProgress as { value: number }
            ).value = 1 - p;
          }
          if (handle?.orbUniforms?.u_scale) {
            (handle.orbUniforms.u_scale as { value: number }).value =
              0.1 * (1 - p);
          }
        },
        onComplete: () => {
          setOrbVisible(false);
          setPhase(OnboardingPhase.SETTLED);
        },
      }
    );

    // Phase 6: "Meet Wabi." fades in
    tl.to(
      {},
      {
        duration: 0.8,
        ease: "power2.out",
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          if (meetWabiRef.current) {
            meetWabiRef.current.style.opacity = String(p);
            meetWabiRef.current.style.transform = `translateY(${20 * (1 - p)}px)`;
          }
        },
      }
    );

    // Pause on "Meet Wabi."
    tl.to({}, { duration: 0.8 });

    // Phase 7: Transition to final reveal
    tl.to(
      {},
      {
        duration: 0.5,
        onStart: () => {
          setPhase(OnboardingPhase.FINAL_REVEAL);
          // Fade out Meet Wabi screen
          if (meetWabiRef.current) {
            gsap.to(meetWabiRef.current, {
              opacity: 0,
              duration: 0.4,
            });
          }
        },
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const finalHandle = finalRevealRef.current;
          if (finalHandle?.containerRef) {
            (finalHandle.containerRef as HTMLDivElement).style.opacity =
              String(p);
            (
              finalHandle.containerRef as HTMLDivElement
            ).style.pointerEvents = p > 0.5 ? "auto" : "none";
          }
        },
      }
    );

    // Phase 8: Bubbles burst outward
    tl.to(
      {},
      {
        duration: 0.01,
        onComplete: () => {
          const finalHandle = finalRevealRef.current;
          if (!finalHandle?.bubbleRefs) return;

          const positions = [
            { x: -120, y: -180 },
            { x: 80, y: -220 },
            { x: -60, y: -280 },
            { x: 140, y: -140 },
            { x: -140, y: -100 },
            { x: 30, y: -320 },
            { x: -30, y: -130 },
          ];

          finalHandle.bubbleRefs.forEach((bubble, i) => {
            if (!bubble) return;
            const pos = positions[i] || { x: 0, y: 0 };
            const delay = BUBBLE_CONFIGS[i]?.delay || 0;

            gsap.fromTo(
              bubble,
              {
                scale: 0,
                x: 0,
                y: 0,
                rotation: gsap.utils.random(-180, 180),
              },
              {
                scale: 1,
                x: pos.x,
                y: pos.y,
                rotation: 0,
                duration: 1.0,
                ease: "elastic.out(1, 0.5)",
                delay,
              }
            );

            // Floating animation after settling
            gsap.to(bubble, {
              y: pos.y + 8,
              duration: gsap.utils.random(2, 3.5),
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: 1.2 + delay,
            });
          });
        },
      }
    );

    // Phase 9: Subtitle fades in
    tl.to(
      {},
      {
        duration: 0.5,
        delay: 0.3,
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const finalHandle = finalRevealRef.current;
          if (finalHandle?.subtitleRef) {
            (finalHandle.subtitleRef as HTMLDivElement).style.opacity =
              String(p);
          }
        },
      }
    );

    // Phase 10: Buttons slide up
    tl.to(
      {},
      {
        duration: 0.6,
        ease: "back.out(1.7)",
        onUpdate: function (this: gsap.core.Tween) {
          const p = this.progress();
          const finalHandle = finalRevealRef.current;
          if (finalHandle?.buttonsRef) {
            (finalHandle.buttonsRef as HTMLDivElement).style.opacity =
              String(p);
            (
              finalHandle.buttonsRef as HTMLDivElement
            ).style.transform = `translateY(${40 * (1 - p)}px)`;
          }
        },
      }
    );
  }, []);

  // Trigger animation when swipe threshold is crossed
  useEffect(() => {
    if (hasTriggered && phase === OnboardingPhase.WELCOME) {
      runAnimation();
    }
  }, [hasTriggered, phase, runAnimation]);

  return (
    <div
      ref={swipeRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "#FFF5F0" }}
    >
      <WelcomeScreen
        ref={welcomeRef}
        swipeProgress={progress}
        hasTriggered={hasTriggered}
      />

      <OrbScene ref={orbSceneRef} visible={orbVisible} />

      <MeetWabiScreen ref={meetWabiRef} />

      <FinalReveal ref={finalRevealRef} />
    </div>
  );
}
