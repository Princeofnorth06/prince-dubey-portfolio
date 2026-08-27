"use client";

import { ContactShadows, Float, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";

function useScreenTexture(url: string) {
  return useTexture(url, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
    loaded.anisotropy = 8;
  });
}

function Phone({
  url,
  position,
  rotation,
}: {
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const texture = useScreenTexture(url);

  return (
    <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.32}>
      <group position={position} rotation={rotation}>
        <mesh castShadow>
          <boxGeometry args={[0.74, 1.52, 0.07]} />
          <meshStandardMaterial color="#141a22" metalness={0.38} roughness={0.38} />
        </mesh>
        <mesh position={[0, 0, 0.038]}>
          <planeGeometry args={[0.64, 1.38]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

function Monitor() {
  const texture = useScreenTexture("/projects/billbook/windows-01.jpg");

  return (
    <group position={[0, 0.42, -1.15]}>
      <mesh position={[0, 0.02, 0]} castShadow>
        <boxGeometry args={[2.15, 1.28, 0.08]} />
        <meshStandardMaterial color="#161c24" metalness={0.28} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.02, 0.045]}>
        <planeGeometry args={[1.98, 1.12]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.78, 0.02]}>
        <boxGeometry args={[0.18, 0.34, 0.12]} />
        <meshStandardMaterial color="#1a222c" roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.98, 0.08]}>
        <boxGeometry args={[0.72, 0.06, 0.36]} />
        <meshStandardMaterial color="#12181f" roughness={0.7} />
      </mesh>
    </group>
  );
}

function BrandToken() {
  const texture = useScreenTexture("/projects/classniti/icon-dark.png");

  return (
    <Float speed={1.05} rotationIntensity={0.22} floatIntensity={0.28}>
      <group position={[0.02, 0.28, 0.72]} rotation={[-0.35, 0.18, 0.08]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.38, 0.045]} />
          <meshStandardMaterial color="#0a0a0c" metalness={0.2} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[0.34, 0.34]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[2.6, 3.4, 2.1]}
        intensity={1.12}
        color="#f2f7ff"
        castShadow
      />
      <directionalLight position={[-2.2, 1.1, -0.4]} intensity={0.5} color="#26d0ce" />
      <directionalLight position={[0.4, 1.8, 2.4]} intensity={0.28} color="#e8a54b" />
      <Monitor />
      <BrandToken />
      <Phone
        url="/projects/billbook/screen-01.png"
        position={[-1.05, -0.08, 0.28]}
        rotation={[0.1, 0.42, 0.06]}
      />
      <Phone
        url="/projects/yotrip/home.jpg"
        position={[1.08, 0.02, 0.18]}
        rotation={[-0.04, -0.4, -0.05]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.92, 0]} receiveShadow>
        <planeGeometry args={[7.2, 3.6]} />
        <meshStandardMaterial color="#0c1117" roughness={0.92} metalness={0.08} />
      </mesh>
      <ContactShadows position={[0, -0.91, 0]} opacity={0.52} scale={7} blur={2.5} far={3} />
    </>
  );
}

export default function BenchCanvas() {
  return (
    <div className="bench-canvas h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.42, 3.35], fov: 34 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
