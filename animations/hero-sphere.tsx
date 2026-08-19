"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * High-tech holographic wireframe sphere for the Hero section.
 * - Positioned absolute inside the Hero section (scrolls away naturally)
 * - Fades out completely as you scroll down past the hero (opacity 0 when scrollY > 400px)
 * - Wireframe + glowing vertices with subtle breathing & mouse interaction
 */
function SphereContent() {
  const groupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });

  const { geo, origPos, count } = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1.6, 3);
    const pos = g.attributes.position.array as Float32Array;
    const n = pos.length / 3;

    const sizes = new Float32Array(n);
    for (let i = 0; i < n; i++) sizes[i] = 0.8 + Math.random() * 2.0;
    g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    return { geo: g, origPos: pos.slice(), count: n };
  }, []);

  const pointsMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor1: { value: new THREE.Color("#22d3ee") },
          uColor2: { value: new THREE.Color("#a78bfa") },
        },
        vertexShader: /* glsl */ `
        attribute float aSize;
        uniform float uTime;
        varying float vAlpha;
        varying float vHeight;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (45.0 / -mvPos.z);
          vAlpha = 0.4 + 0.6 * (0.5 + 0.5 * sin(uTime * 1.5 + position.x * 3.0 + position.y * 2.0));
          vHeight = position.y;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
        fragmentShader: /* glsl */ `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying float vAlpha;
        varying float vHeight;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float a = smoothstep(1.0, 0.0, d) * vAlpha * 0.22;
          vec3 col = mix(uColor1, uColor2, vHeight * 0.3 + 0.5);
          gl_FragColor = vec4(col, a);
        }
      `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        wireframe: true,
        color: new THREE.Color("#22d3ee"),
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    pointsMat.uniforms.uTime.value = t;

    smoothMouse.current.x += (mouseRef.current.x - smoothMouse.current.x) * 0.04;
    smoothMouse.current.y += (mouseRef.current.y - smoothMouse.current.y) * 0.04;

    const rotY = t * 0.12 + smoothMouse.current.x * 0.4;
    const rotX = Math.sin(t * 0.08) * 0.15 + smoothMouse.current.y * 0.3;

    if (groupRef.current) {
      groupRef.current.rotation.set(rotX, rotY, t * 0.05);
      const s = 1.0 + Math.sin(t * 0.7) * 0.03;
      groupRef.current.scale.setScalar(s);
    }

    const posAttr = geo.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const ox = origPos[i * 3];
      const oy = origPos[i * 3 + 1];
      const oz = origPos[i * 3 + 2];

      const len = Math.sqrt(ox * ox + oy * oy + oz * oz);
      const nx = ox / len;
      const ny = oy / len;
      const nz = oz / len;

      const breath = Math.sin(t * 1.0 + i * 0.04) * 0.025;
      const ripple = Math.sin(t * 1.5 + ox * 2.0 + oy * 2.0) * 0.015;

      const d = breath + ripple;
      arr[i * 3] = ox + nx * d;
      arr[i * 3 + 1] = oy + ny * d;
      arr[i * 3 + 2] = oz + nz * d;
    }
    posAttr.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      geo.dispose();
      pointsMat.dispose();
      wireMat.dispose();
    };
  }, [geo, pointsMat, wireMat]);

  return (
    <group ref={groupRef}>
      <mesh geometry={geo} material={wireMat} />
      <points geometry={geo} material={pointsMat} />
    </group>
  );
}

export function HeroSphere() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Fades out completely within the first 400px of scroll
      const newOpacity = Math.max(0, 1 - y / 400);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (opacity <= 0.01) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center transition-opacity duration-150"
      style={{ opacity }}
    >
      <div
        style={{
          width: "min(400px, 75vw)",
          height: "min(400px, 75vw)",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <SphereContent />
        </Canvas>
      </div>
    </div>
  );
}
