import { BubbleConfig } from "./types";

export const COLORS = {
  background: "#FFF5F0",
  orbBlue1: "#4A90D9",
  orbBlue2: "#6CB8FF",
  orbGlow: "#88CCFF",
  textPrimary: "#1A1A1A",
  textSecondary: "#666666",
  glassBg: "rgba(255, 255, 255, 0.12)",
  glassBorder: "rgba(255, 255, 255, 0.25)",
} as const;

export const TIMING = {
  swipeThreshold: 0.35,
  textFadeDuration: 0.4,
  orbAppearDuration: 0.6,
  orbGlowDuration: 0.3,
  orbRiseDuration: 0.8,
  portalExpandDuration: 1.2,
  portalFlashDuration: 0.15,
  settledFadeInDuration: 0.8,
  settledPauseDuration: 0.6,
  bubbleBurstDuration: 1.0,
  textExpandDuration: 0.5,
  buttonsInDuration: 0.6,
} as const;

export const BUBBLE_CONFIGS: BubbleConfig[] = [
  { id: 1, x: -120, y: -180, size: 90, image: "/images/app-preview-1.png", delay: 0 },
  { id: 2, x: 80, y: -220, size: 70, image: "/images/app-preview-2.png", delay: 0.05 },
  { id: 3, x: -60, y: -280, size: 55, image: "/images/app-preview-3.png", delay: 0.1 },
  { id: 4, x: 140, y: -140, size: 45, image: "/images/app-preview-4.png", delay: 0.08 },
  { id: 5, x: -140, y: -100, size: 65, image: "/images/app-preview-5.png", delay: 0.03 },
  { id: 6, x: 30, y: -320, size: 50, image: "/images/app-preview-6.png", delay: 0.12 },
  { id: 7, x: -30, y: -130, size: 40, image: "/images/app-preview-7.png", delay: 0.07 },
];
