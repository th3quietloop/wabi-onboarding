"use client";

import { useRef, useMemo, forwardRef, useImperativeHandle } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import fluidOrbVert from "@/shaders/fluidOrb.vert";
import fluidOrbFrag from "@/shaders/fluidOrb.frag";
import portalVert from "@/shaders/portal.vert";
import portalFrag from "@/shaders/portal.frag";

// === Fluid Orb Mesh ===
interface FluidOrbProps {
  uniforms: Record<string, { value: unknown }>;
}

function FluidOrb({ uniforms }: FluidOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: fluidOrbVert,
        fragmentShader: fluidOrbFrag,
        uniforms,
        transparent: true,
        depthWrite: false,
      }),
    [uniforms]
  );

  const glowMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: fluidOrbVert,
        fragmentShader: fluidOrbFrag,
        uniforms: {
          ...uniforms,
          u_intensity: { value: 0.3 },
        },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [uniforms]
  );

  useFrame(() => {
    if (glowMaterial.uniforms.u_time) {
      glowMaterial.uniforms.u_time.value = uniforms.u_time.value;
    }
    if (glowMaterial.uniforms.u_intensity) {
      glowMaterial.uniforms.u_intensity.value =
        (uniforms.u_intensity.value as number) * 0.3;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} material={material}>
        <sphereGeometry args={[1, 64, 64]} />
      </mesh>
      <mesh ref={glowRef} material={glowMaterial} scale={1.4}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>
    </group>
  );
}

// === Portal Fullscreen Quad ===
interface PortalQuadProps {
  uniforms: Record<string, { value: unknown }>;
}

function PortalQuad({ uniforms }: PortalQuadProps) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: portalVert,
        fragmentShader: portalFrag,
        uniforms,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    [uniforms]
  );

  return (
    <mesh material={material} frustumCulled={false} renderOrder={10}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

// === Scene (inside Canvas) ===
export interface OrbSceneHandle {
  orbUniforms: Record<string, { value: unknown }>;
  portalUniforms: Record<string, { value: unknown }>;
  orbGroup: THREE.Group | null;
}

interface SceneContentProps {
  onReady: (handle: OrbSceneHandle) => void;
}

function SceneContent({ onReady }: SceneContentProps) {
  const orbGroupRef = useRef<THREE.Group>(null);

  const orbUniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_intensity: { value: 0 },
      u_scale: { value: 0 },
      u_color1: { value: new THREE.Color("#4A90D9").toArray() },
      u_color2: { value: new THREE.Color("#6CB8FF").toArray() },
    }),
    []
  );

  const portalUniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_radius: { value: 0 },
      u_aberration: { value: 0 },
      u_resolution: { value: [window.innerWidth, window.innerHeight] },
      u_center: { value: [0.5, 0.5] },
      u_portalProgress: { value: 0 },
    }),
    []
  );

  const readyRef = useRef(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    orbUniforms.u_time.value = t;
    portalUniforms.u_time.value = t;

    if (orbGroupRef.current) {
      orbGroupRef.current.scale.setScalar(orbUniforms.u_scale.value as number);
    }

    if (!readyRef.current) {
      readyRef.current = true;
      onReady({
        orbUniforms,
        portalUniforms,
        orbGroup: orbGroupRef.current,
      });
    }
  });

  return (
    <>
      <group ref={orbGroupRef} position={[0, -2, 0]}>
        <FluidOrb uniforms={orbUniforms} />
      </group>
      <PortalQuad uniforms={portalUniforms} />
    </>
  );
}

// === Main OrbScene Component ===
interface OrbSceneProps {
  visible: boolean;
}

const OrbScene = forwardRef<OrbSceneHandle, OrbSceneProps>(
  function OrbScene({ visible }, ref) {
    const handleRef = useRef<OrbSceneHandle>({
      orbUniforms: {},
      portalUniforms: {},
      orbGroup: null,
    });

    useImperativeHandle(ref, () => handleRef.current);

    return (
      <div
        className="absolute inset-0"
        style={{
          zIndex: 5,
          pointerEvents: "none",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      >
        <Canvas
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, 4], fov: 50 }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <SceneContent
            onReady={(handle) => {
              handleRef.current = handle;
            }}
          />
        </Canvas>
      </div>
    );
  }
);

export default OrbScene;
