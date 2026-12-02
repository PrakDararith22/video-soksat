import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {C, H, W} from '../theme';
import {rand} from '../lib/anim';

/**
 * Deterministic 3D stage. Every animated value is derived from the current
 * frame passed as a prop — there is no useFrame() anywhere in this project.
 *
 * Contents: a scrolling emissive perspective grid, a drifting particle field,
 * slowly orbiting glow rings, and a soft halo behind the composition.
 */

const GRID_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GRID_FRAG = /* glsl */ `
  precision highp float;
  uniform float uFrame;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv * vec2(40.0, 26.0);
    uv.y -= uFrame * 0.018;
    vec2 g = abs(fract(uv) - 0.5) / max(fwidth(uv), vec2(0.0001));
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float fadeX = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float fadeY = smoothstep(0.0, 0.30, vUv.y) * smoothstep(1.0, 0.62, vUv.y);
    float horizon = smoothstep(0.08, 0.55, vUv.y);
    float pulse = 0.75 + 0.25 * sin(uFrame * 0.03);
    gl_FragColor = vec4(uColor, line * fadeX * fadeY * horizon * uOpacity * pulse);
  }
`;

const GlowGrid: React.FC<{frame: number; color: string; opacity: number}> = ({frame, color, opacity}) => {
  const uniforms = useMemo(
    () => ({
      uFrame: {value: 0},
      uColor: {value: new THREE.Color(color)},
      uOpacity: {value: opacity},
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  uniforms.uFrame.value = frame;
  uniforms.uColor.value.set(color);
  uniforms.uOpacity.value = opacity;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.25, -1]}>
      <planeGeometry args={[38, 26, 1, 1]} />
      <shaderMaterial
        vertexShader={GRID_VERT}
        fragmentShader={GRID_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

const useParticleTexture = () =>
  useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.7)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

const ParticleField: React.FC<{
  frame: number;
  color: string;
  count: number;
  spread?: number;
  size?: number;
  opacity?: number;
  speed?: number;
}> = ({frame, color, count, spread = 9, size = 0.055, opacity = 0.8, speed = 0.0009}) => {
  const texture = useParticleTexture();
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      values[i * 3] = (rand(i * 3 + 1) - 0.5) * spread * 2;
      values[i * 3 + 1] = (rand(i * 3 + 2) - 0.5) * spread * 1.1;
      values[i * 3 + 2] = (rand(i * 3 + 3) - 0.5) * spread * 1.4;
    }
    return values;
  }, [count, spread]);

  return (
    <points rotation={[0.1, frame * speed, 0.16]} position={[0, 0.4, -1.5]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        map={texture ?? undefined}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

type Ring = {
  radius: number;
  position: [number, number, number];
  tilt: [number, number, number];
  speed: number;
  opacity: number;
};

const RINGS: Ring[] = [
  {radius: 2.9, position: [5.6, 0.6, -4.5], tilt: [1.1, 0.2, 0.3], speed: 0.0009, opacity: 0.34},
  {radius: 1.9, position: [-6.2, -0.9, -3.6], tilt: [0.4, 0.9, 1.4], speed: -0.0013, opacity: 0.26},
  {radius: 4.4, position: [0.4, 0.2, -8.5], tilt: [0.9, 0.1, -0.5], speed: 0.0004, opacity: 0.16},
];

const GlowRings: React.FC<{frame: number; color: string; intensity: number}> = ({frame, color, intensity}) => (
  <>
    {RINGS.map((ring, i) => (
      <mesh
        key={i}
        position={ring.position}
        rotation={[
          ring.tilt[0] + Math.sin(frame * 0.002 + i) * 0.05,
          ring.tilt[1] + frame * ring.speed,
          ring.tilt[2],
        ]}
      >
        <torusGeometry args={[ring.radius, 0.012, 10, 140]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={ring.opacity * intensity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    ))}
  </>
);

const Halo: React.FC<{color: string; intensity: number; y?: number}> = ({color, intensity, y = 0.8}) => (
  <mesh position={[0, y, -9]}>
    <circleGeometry args={[6.2, 64]} />
    <meshBasicMaterial
      color={color}
      transparent
      opacity={0.055 * intensity}
      blending={THREE.AdditiveBlending}
      depthWrite={false}
    />
  </mesh>
);

export type BackdropProps = {
  frame: number;
  accent?: string;
  intensity?: number;
  gridOpacity?: number;
  particleCount?: number;
  rings?: boolean;
  halo?: boolean;
};

export const Backdrop3D: React.FC<BackdropProps> = ({
  frame,
  accent = C.tealBright,
  intensity = 1,
  gridOpacity = 0.34,
  particleCount = 240,
  rings = true,
  halo = true,
}) => (
  <ThreeCanvas
    width={W}
    height={H}
    camera={{fov: 42, position: [0, 1.7, 9.2], near: 0.1, far: 80}}
    gl={{antialias: true, alpha: true, powerPreference: 'high-performance'}}
    style={{position: 'absolute', inset: 0, width: W, height: H, pointerEvents: 'none'}}
  >
    <ambientLight intensity={0.55} />
    <directionalLight position={[6, 7, 4]} intensity={1.1} color="#B9CCFF" />
    <pointLight position={[-5, 2, 2]} intensity={45} distance={26} color={accent} />
    {halo ? <Halo color={accent} intensity={intensity} /> : null}
    <GlowGrid frame={frame} color={accent} opacity={gridOpacity * intensity} />
    <ParticleField frame={frame} color={accent} count={particleCount} opacity={0.75 * intensity} />
    <ParticleField
      frame={frame}
      color={C.cream}
      count={Math.round(particleCount * 0.22)}
      spread={12}
      size={0.03}
      opacity={0.35 * intensity}
      speed={-0.0006}
    />
    {rings ? <GlowRings frame={frame} color={accent} intensity={intensity} /> : null}
  </ThreeCanvas>
);
