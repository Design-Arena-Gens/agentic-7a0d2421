"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Html,
  Line,
  OrbitControls,
  PerspectiveCamera,
  Sparkles,
  Stars,
  Trail,
} from "@react-three/drei";
import * as THREE from "three";

type PlanetConfig = {
  name: string;
  radius: number;
  distance: number;
  color: string;
  orbitSpeed: number;
  rotationSpeed: number;
  emissive?: string;
  hasRing?: boolean;
  ringInnerRadius?: number;
  ringOuterRadius?: number;
};

const PLANETS: PlanetConfig[] = [
  {
    name: "Mercury",
    radius: 0.35,
    distance: 3.5,
    color: "#9fa0a1",
    orbitSpeed: 0.22,
    rotationSpeed: 0.4,
  },
  {
    name: "Venus",
    radius: 0.6,
    distance: 5,
    color: "#f4c48d",
    orbitSpeed: 0.18,
    rotationSpeed: 0.35,
  },
  {
    name: "Terra",
    radius: 0.65,
    distance: 6.5,
    color: "#5aa9e6",
    orbitSpeed: 0.16,
    rotationSpeed: 1,
  },
  {
    name: "Mars",
    radius: 0.5,
    distance: 8,
    color: "#d1674b",
    orbitSpeed: 0.14,
    rotationSpeed: 0.8,
  },
  {
    name: "Jupiter",
    radius: 1.4,
    distance: 11.5,
    color: "#d7b48b",
    orbitSpeed: 0.09,
    rotationSpeed: 1.5,
  },
  {
    name: "Saturn",
    radius: 1.2,
    distance: 15,
    color: "#f0d19a",
    orbitSpeed: 0.07,
    rotationSpeed: 1.2,
    hasRing: true,
    ringInnerRadius: 1.8,
    ringOuterRadius: 2.6,
  },
  {
    name: "Uranus",
    radius: 0.9,
    distance: 19,
    color: "#7dcbd5",
    orbitSpeed: 0.05,
    rotationSpeed: 0.6,
    hasRing: true,
    ringInnerRadius: 1.2,
    ringOuterRadius: 1.6,
  },
  {
    name: "Neptune",
    radius: 0.95,
    distance: 22.5,
    color: "#4a6fe3",
    orbitSpeed: 0.045,
    rotationSpeed: 0.7,
  },
];

function Sun() {
  const sunRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!sunRef.current) return;
    sunRef.current.rotation.y += delta * 0.35;
  });

  return (
    <group>
      <mesh ref={sunRef}>
        <sphereGeometry args={[2.3, 88, 88]} />
        <meshStandardMaterial
          emissive="#ffae00"
          emissiveIntensity={1.6}
          color="#ffd966"
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      <Sparkles
        count={120}
        size={2.5}
        color="#ffdd88"
        opacity={0.6}
        scale={6}
        speed={0.4}
      />
      <pointLight intensity={6.5} distance={80} color="#ffe78a" />
      <Glow />
    </group>
  );
}

function Glow() {
  return (
    <mesh>
      <sphereGeometry args={[3.3, 32, 32]} />
      <meshBasicMaterial color="#ffb347" transparent opacity={0.08} />
    </mesh>
  );
}

function Planet({
  radius,
  distance,
  color,
  orbitSpeed,
  rotationSpeed,
  name,
  hasRing,
  ringInnerRadius,
  ringOuterRadius,
}: PlanetConfig) {
  const orbit = useRef<THREE.Group>(null);
  const planet = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (orbit.current) {
      orbit.current.rotation.y += orbitSpeed * delta;
    }
    if (planet.current) {
      planet.current.rotation.y += rotationSpeed * delta;
    }
  });

  const ringGeometry = useMemo(() => {
    if (!hasRing || !ringInnerRadius || !ringOuterRadius) {
      return null;
    }
    const geometry = new THREE.RingGeometry(
      ringInnerRadius,
      ringOuterRadius,
      64
    );
    geometry.rotateX(-Math.PI / 2);
    return geometry;
  }, [hasRing, ringInnerRadius, ringOuterRadius]);

  return (
    <group ref={orbit}>
      <Trail
        width={0.45}
        color={new THREE.Color(color)}
        length={3}
        decay={0.74}
        attenuation={(w) => w * w}
      >
        <mesh ref={planet} position={[distance, 0, 0]} castShadow>
          <sphereGeometry args={[radius, 64, 64]} />
          <meshStandardMaterial
            color={color}
            roughness={0.5}
            metalness={0.14}
            emissiveIntensity={0.1}
          />
          <Sparkles
            count={hasRing ? 60 : 20}
            scale={radius * 3}
            opacity={0.35}
            speed={0.8}
            size={1.2}
            color={color}
          />
        </mesh>
      </Trail>
      {hasRing && ringGeometry && (
        <mesh position={[distance, 0, 0]}>
          <primitive object={ringGeometry} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.35}
            side={THREE.DoubleSide}
            metalness={0.2}
            roughness={0.3}
          />
        </mesh>
      )}
      <Line
        points={new THREE.EllipseCurve(
          0,
          0,
          distance,
          distance,
          0,
          2 * Math.PI,
          false,
          0
        )
          .getSpacedPoints(128)
          .map((p) => [p.x, 0, p.y])}
        color="#333a60"
        lineWidth={0.4}
        dashed={false}
      />
      <Html
        position={[distance + radius + 0.2, radius + 0.2, 0]}
        distanceFactor={12}
        center
        className="pointer-events-none select-none text-xs uppercase tracking-[0.3em] text-slate-200/80"
      >
        {name}
      </Html>
    </group>
  );
}

function AsteroidBelt() {
  const points = useMemo(() => {
    const particles: number[] = [];
    const count = 800;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 12 + Math.random() * 2.5;
      const height = (Math.random() - 0.5) * 0.5;
      particles.push(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
    }
    return new Float32Array(particles);
  }, []);
  const attribute = useMemo(
    () => new THREE.Float32BufferAttribute(points, 3),
    [points]
  );

  return (
    <points>
      <bufferGeometry>
        <primitive attach="attributes-position" object={attribute} />
      </bufferGeometry>
      <pointsMaterial
        color="#9198e5"
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.8}
      />
    </points>
  );
}

function Nebula() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z += delta * 0.02;
  });

  return (
    <mesh ref={meshRef} position={[0, -6, -20]}>
      <sphereGeometry args={[18, 32, 32]} />
      <meshBasicMaterial
        color="#3b51b8"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

function Comet() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.elapsedTime * 0.15;
    const radius = 26;
    const angle = t % (Math.PI * 2);
    const height = Math.sin(angle * 2) * 2;
    group.current.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );
    group.current.rotation.y = -angle + Math.PI / 2;
  });

  return (
    <group ref={group}>
      <Trail
        width={0.8}
        length={4}
        color={new THREE.Color("#95c5ff")}
        decay={0.8}
        attenuation={(t) => Math.pow(1 - t, 1.5)}
      >
        <mesh>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshBasicMaterial color="#d8f1ff" />
        </mesh>
      </Trail>
      <mesh position={[-1.6, 0, 0]} rotation={[0, 0, Math.PI / 12]}>
        <coneGeometry args={[0.2, 3, 16]} />
        <meshBasicMaterial
          color="#95c5ff"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function BackgroundStars() {
  return (
    <>
      <Stars
        radius={120}
        depth={80}
        count={4000}
        factor={6}
        saturation={0}
        fade
        speed={0.4}
      />
      <Sparkles count={220} scale={90} size={2} speed={0.2} opacity={0.4} />
    </>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#05040a"]} />
      <PerspectiveCamera
        makeDefault
        position={[0, 7, 24]}
        fov={45}
        near={0.1}
        far={200}
      />
      <ambientLight intensity={0.3} />
      <Sun />
      {PLANETS.map((planet) => (
        <Planet key={planet.name} {...planet} />
      ))}
      <AsteroidBelt />
      <Comet />
      <Float speed={1} rotationIntensity={0.5} floatIntensity={0.8}>
        <Nebula />
      </Float>
      <Environment preset="night" background={false} />
      <BackgroundStars />
      <OrbitControls
        enablePan={false}
        maxDistance={38}
        minDistance={12}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </>
  );
}

export function SolarSystemScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas frameloop="always">
        <Suspense
          fallback={
            <Html center className="text-sm text-slate-300">
              Initializing astral core...
            </Html>
          }
        >
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
