"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei/core/Environment";
import { Lightformer } from "@react-three/drei/core/Lightformer";
import { OrbitControls } from "@react-three/drei/core/OrbitControls";
import { MathUtils, type Group } from "three";
import { createRibbonGeometry } from "@/lib/sculpture-geometry";

export type SculptureFinish = "copper" | "chrome" | "structure";

interface SceneProps {
  animate: boolean;
  interactive: boolean;
  finish: SculptureFinish;
  scrollProgress: RefObject<number>;
}

function Ribbon({ animate, finish, scrollProgress }: Omit<SceneProps, "interactive">) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const geometry = useMemo(() => createRibbonGeometry(), []);
  const wireGeometry = useMemo(() => createRibbonGeometry(80, 8), []);

  useEffect(() => () => {
    geometry.dispose();
    wireGeometry.dispose();
  }, [geometry, wireGeometry]);

  useFrame(({ pointer }, delta) => {
    if (!group.current || !animate) return;
    const step = Math.min(delta, 0.05);
    elapsed.current += step;
    const time = elapsed.current;
    const scroll = scrollProgress.current;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -0.2 + Math.sin(time * 0.23) * 0.3 + pointer.x * 0.08 + scroll * 0.3, 2, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.24 + Math.sin(time * 0.17) * 0.12 + pointer.y * 0.06, 2, step);
    group.current.rotation.z = -0.3 + Math.sin(time * 0.2) * 0.07;
    group.current.position.y = Math.sin(time * 0.65) * 0.075 - scroll * 0.1;
  });

  return (
    <group ref={group} rotation={[0.24, -0.2, -0.3]}>
      <mesh geometry={finish === "structure" ? wireGeometry : geometry}>
        {finish === "structure" ? (
          <meshBasicMaterial color="#627658" wireframe transparent opacity={0.65} />
        ) : (
          <meshPhysicalMaterial
            color={finish === "chrome" ? "#d0d7d2" : "#e77b41"}
            metalness={finish === "chrome" ? 0.98 : 0.78}
            roughness={finish === "chrome" ? 0.19 : 0.3}
            clearcoat={0.25}
            clearcoatRoughness={0.3}
            envMapIntensity={1.2}
          />
        )}
      </mesh>
    </group>
  );
}

function ContextGuard({ onLost }: { onLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onLost(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [canvas, onLost]);
  return null;
}

export default function BrandSculpture(props: SceneProps) {
  const [lost, setLost] = useState(false);
  const fallback = <div className="sculpture-fallback"><div /><div /><div /></div>;
  if (lost) return fallback;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.9], fov: 38 }}
      frameloop={props.animate ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={fallback}
    >
      <ContextGuard onLost={() => setLost(true)} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 5, 5]} intensity={2} color="#fff4e3" />
      <directionalLight position={[-4, 0, -2]} intensity={1.5} color="#e0e8e3" />
      <Ribbon {...props} />
      {props.interactive && (
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} rotateSpeed={0.5} minPolarAngle={0.55} maxPolarAngle={2.5} />
      )}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[-4, 4, 3]} scale={[5, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} position={[4, 0, 3]} scale={[2, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} position={[0, -4, 2]} scale={[6, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={4} position={[1, 3, -4]} scale={[3, 5, 1]} target={[0, 0, 0]} />
      </Environment>
    </Canvas>
  );
}
