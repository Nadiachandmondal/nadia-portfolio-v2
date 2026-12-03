
"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const CYAN = "#38d9ff";

// ========================================
// DOTTED EARTH
// ========================================

function DottedEarth() {
  const earthRef = useRef<THREE.Group>(null);
  const texture = useTexture("/textures/earth.jpg");

  const landPositions = useMemo(() => {
    const image = texture.image as HTMLImageElement | undefined;

    if (
      typeof document === "undefined" ||
      !image?.width ||
      !image?.height
    ) {
      return new Float32Array();
    }

    const canvas = document.createElement("canvas");

    canvas.width = image.width;
    canvas.height = image.height;

    const context = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!context) return new Float32Array();

    context.drawImage(image, 0, 0);

    const { data, width, height } = context.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );

    const positions: number[] = [];
    const radius = 1.365;

    for (let lat = -82; lat <= 82; lat += 2.2) {
      for (let lon = -180; lon < 180; lon += 2.2) {
        const u = (lon + 180) / 360;
        const v = (90 - lat) / 180;

        const px = Math.min(
          width - 1,
          Math.floor(u * width)
        );

        const py = Math.min(
          height - 1,
          Math.floor(v * height)
        );

        const index = (py * width + px) * 4;

        const r = data[index];
        const g = data[index + 1];
        const b = data[index + 2];

        const isLand =
          (r > b * 0.88 && g > b * 0.72) ||
          (r > 90 && r > b * 0.75);

        if (!isLand) continue;

        const phi = THREE.MathUtils.degToRad(90 - lat);
        const theta = THREE.MathUtils.degToRad(lon);

        positions.push(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        );
      }
    }

    return new Float32Array(positions);
  }, [texture]);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.055;
    }
  });

  return (
    <group ref={earthRef} rotation={[0.12, -0.6, 0]}>
      {/* Dark Earth */}
      <mesh>
        <sphereGeometry args={[1.34, 48, 32]} />
        <meshBasicMaterial color="#03121e" />
      </mesh>

      {/* Dotted Continents */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[landPositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#b5f5ff"
          size={0.032}
          sizeAttenuation
          transparent
          opacity={1}
          depthWrite={false}
          toneMapped={false}
        />
      </points>

      {/* Subtle Wireframe */}
      <mesh scale={1.004}>
        <sphereGeometry args={[1.34, 32, 20]} />

        <meshBasicMaterial
          color="#1378a6"
          wireframe
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere */}
      <mesh scale={1.035}>
        <sphereGeometry args={[1.34, 48, 32]} />

        <meshBasicMaterial
          color={CYAN}
          transparent
          opacity={0.055}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

// ========================================
// ORBITAL RINGS
// ========================================

function OrbitRings() {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ringRef.current) return;

    ringRef.current.rotation.y += delta * 0.045;
    ringRef.current.rotation.z += delta * 0.01;
  });

  return (
    <group ref={ringRef}>
      <group rotation={[Math.PI / 2.7, 0.1, 0.2]}>
        <mesh>
          <torusGeometry args={[1.87, 0.012, 8, 180]} />
          <meshBasicMaterial
            color="#6aeaff"
            toneMapped={false}
          />
        </mesh>

        <mesh>
          <torusGeometry args={[1.87, 0.045, 8, 180]} />
          <meshBasicMaterial
            color={CYAN}
            transparent
            opacity={0.11}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      <mesh rotation={[0.5, 0.45, 0.85]}>
        <torusGeometry args={[1.68, 0.007, 8, 160]} />
        <meshBasicMaterial
          color="#168fff"
          transparent
          opacity={0.75}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[1.1, 0.2, -0.65]}>
        <torusGeometry args={[1.96, 0.005, 8, 160]} />
        <meshBasicMaterial
          color={CYAN}
          transparent
          opacity={0.38}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

// ========================================
// FLOATING GLOBE
// ========================================

function GlobeModel() {
  const modelRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!modelRef.current) return;

    const floatY =
      Math.sin(state.clock.elapsedTime * 0.45) * 0.045;

    modelRef.current.position.y = THREE.MathUtils.damp(
      modelRef.current.position.y,
      floatY,
      2,
      delta
    );
  });

  return (
    <group ref={modelRef} scale={0.88}>
      <DottedEarth />
      <OrbitRings />
    </group>
  );
}

// ========================================
// MAIN SCENE
// ========================================

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      {/* Main Glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[240px] w-[240px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full blur-[75px]
          sm:h-[320px] sm:w-[320px]
          lg:left-auto lg:right-[-6%]
          lg:top-[13%]
          lg:h-[440px] lg:w-[440px]
          lg:translate-x-0 lg:translate-y-0
          lg:blur-[90px]
        "
        style={{
          background:
            "radial-gradient(circle, rgba(0,175,255,0.16), rgba(0,75,160,0.06) 45%, transparent 72%)",
        }}
      />

      {/* Secondary Glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[200px] w-[200px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full blur-[85px]
          lg:left-auto lg:right-[0%]
          lg:top-[23%]
          lg:h-[340px] lg:w-[340px]
          lg:translate-x-0 lg:translate-y-0
          lg:blur-[100px]
        "
        style={{
          background:
            "radial-gradient(circle, rgba(0,90,255,0.10), transparent 70%)",
        }}
      />

      {/* Mobile centered / Desktop right */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[310px] w-[310px]
          -translate-x-1/2 -translate-y-1/2
          sm:h-[400px] sm:w-[400px]
          lg:left-auto lg:right-[-10%]
          lg:top-[5%]
          lg:h-[650px] lg:w-[650px]
          lg:translate-x-0 lg:translate-y-0
        "
      >
        <Canvas
          camera={{
            position: [0, 0, 6.8],
            fov: 40,
          }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={null}>
            <GlobeModel />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
