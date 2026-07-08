"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import type { Group } from "three";

/** Tablette de chocolat 3D : 4×5 carreaux en relief, pivote doucement. */
function Bar({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    // rotation lente + suivi de la souris
    group.current.rotation.y = t * 0.25 + pointer.current.x * 0.5;
    group.current.rotation.x = -0.35 + pointer.current.y * 0.3;
  });

  const cols = 4;
  const rows = 5;
  const size = 0.62;
  const gap = 0.04;

  return (
    <group ref={group}>
      {/* socle de la tablette */}
      <RoundedBox
        args={[cols * (size + gap) + 0.15, 0.18, rows * (size + gap) + 0.15]}
        radius={0.05}
        smoothness={4}
        position={[0, -0.08, 0]}
      >
        <meshStandardMaterial color="#3a1e12" roughness={0.35} metalness={0.15} />
      </RoundedBox>
      {/* carreaux en relief */}
      {Array.from({ length: cols }).map((_, c) =>
        Array.from({ length: rows }).map((_, r) => (
          <RoundedBox
            key={`${c}-${r}`}
            args={[size, 0.16, size]}
            radius={0.04}
            smoothness={4}
            position={[
              (c - (cols - 1) / 2) * (size + gap),
              0.08,
              (r - (rows - 1) / 2) * (size + gap),
            ]}
          >
            <meshStandardMaterial color="#4a2617" roughness={0.28} metalness={0.2} />
          </RoundedBox>
        )),
      )}
    </group>
  );
}

export function ChocolateBar3D() {
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      className="size-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
    >
      <Canvas camera={{ position: [0, 1.6, 3.4], fov: 42 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.4} />
        <spotLight position={[4, 6, 3]} angle={0.4} penumbra={0.8} intensity={40} color="#f3e9dd" />
        <directionalLight position={[-3, 2, -2]} intensity={1.2} color="#c9a24b" />
        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
            <Bar pointer={pointer} />
          </Float>
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  );
}
