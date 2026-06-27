"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NeuralNodes() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { pointsGeometry, linesGeometry, originalPositions } = useMemo(() => {
    const count = 80;
    const pos = new Float32Array(count * 3);
    const conns: number[] = [];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 3.5) {
          conns.push(
            pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
            pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]
          );
        }
      }
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos.slice(), 3));

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(conns), 3));

    return {
      pointsGeometry: pGeo,
      linesGeometry: lGeo,
      originalPositions: pos.slice(),
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3] = originalPositions[i * 3] + Math.sin(t * 0.3 + i * 0.5) * 0.15;
        arr[i * 3 + 1] = originalPositions[i * 3 + 1] + Math.cos(t * 0.2 + i * 0.3) * 0.15;
        arr[i * 3 + 2] = originalPositions[i * 3 + 2] + Math.sin(t * 0.25 + i * 0.7) * 0.1;
      }
      posAttr.needsUpdate = true;
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.02;
      linesRef.current.rotation.x = Math.sin(t * 0.01) * 0.05;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02;
      pointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.05;
    }
  });

  useEffect(() => {
    return () => {
      pointsGeometry.dispose();
      linesGeometry.dispose();
    };
  }, [pointsGeometry, linesGeometry]);

  return (
    <>
      <points ref={pointsRef} geometry={pointsGeometry}>
        <pointsMaterial
          size={0.06}
          color="#22d3ee"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef} geometry={linesGeometry}>
        <lineBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.08}
        />
      </lineSegments>
    </>
  );
}

export function NeuralMesh() {
  return (
    <div className="absolute inset-0 z-0" style={{
      maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 70%)",
      WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 70%)",
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <NeuralNodes />
      </Canvas>
    </div>
  );
}
