export enum OnboardingPhase {
  WELCOME = "welcome",
  SWIPING = "swiping",
  ORB_APPEARING = "orb-appearing",
  PORTAL_EXPANDING = "portal-expanding",
  SETTLED = "settled",
  FINAL_REVEAL = "final-reveal",
}

export interface BubbleConfig {
  id: number;
  x: number;
  y: number;
  size: number;
  image: string;
  delay: number;
}

export interface OrbUniforms {
  u_time: { value: number };
  u_intensity: { value: number };
  u_scale: { value: number };
  u_color1: { value: [number, number, number] };
  u_color2: { value: [number, number, number] };
}

export interface PortalUniforms {
  u_time: { value: number };
  u_radius: { value: number };
  u_aberration: { value: number };
  u_resolution: { value: [number, number] };
  u_center: { value: [number, number] };
}
