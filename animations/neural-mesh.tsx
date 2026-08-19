"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return mouse;
}

function NeuralNodes() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouse = useMousePosition();
  const mouseTarget = useRef({ x: 0, y: 0 });

  const { pointsGeometry, linesGeometry, originalPositions } = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    const conns: number[] = [];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 3.0) {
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

    // Smooth mouse follow
    mouseTarget.current.x += (mouse.x - mouseTarget.current.x) * 0.05;
    mouseTarget.current.y += (mouse.y - mouseTarget.current.y) * 0.05;

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3] = originalPositions[i * 3] + Math.sin(t * 0.2 + i * 0.4) * 0.12;
        arr[i * 3 + 1] = originalPositions[i * 3 + 1] + Math.cos(t * 0.15 + i * 0.25) * 0.12;
        arr[i * 3 + 2] = originalPositions[i * 3 + 2] + Math.sin(t * 0.18 + i * 0.6) * 0.08;
      }
      posAttr.needsUpdate = true;
    }

    // Mouse-reactive rotation — subtle
    const baseRotY = t * 0.015;
    const baseRotX = Math.sin(t * 0.008) * 0.03;
    const mouseRotY = mouseTarget.current.x * 0.15;
    const mouseRotX = mouseTarget.current.y * 0.1;

    if (linesRef.current) {
      linesRef.current.rotation.y = baseRotY + mouseRotY;
      linesRef.current.rotation.x = baseRotX + mouseRotX;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = baseRotY + mouseRotY;
      pointsRef.current.rotation.x = baseRotX + mouseRotX;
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
          size={0.05}
          color="#22d3ee"
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef} geometry={linesGeometry}>
        <lineBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.06}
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
