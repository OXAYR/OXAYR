"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Persistent scroll-reactive starfield.
 * - 800 particles in 3D space
 * - Scroll → stars drift upward (flying-through-space)
 * - Fast scroll → stars bloom/pulse (warp feel)
 * - Mouse → subtle parallax shift
 * - Colors shift cyan→purple→emerald→pink across sections
 */
function Stars() {
  const pointsRef = useRef<THREE.Points>(null);
  const scroll = useRef({ y: 0, velocity: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let lastY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 16);
      const y = window.scrollY;
      scroll.current.velocity = (y - lastY) / dt;
      scroll.current.y = y;
      lastY = y;
      lastTime = now;
    };

    const onMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const geometry = useMemo(() => {
    const n = 800;
    const pos = new Float32Array(n * 3);
    const sizes = new Float32Array(n);
    const randoms = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = Math.random() * -35;

      sizes[i] = 0.3 + Math.random() * 2.5;
      randoms[i] = Math.random() * 6.2832;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    return geo;
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScrollY: { value: 0 },
        uVelocity: { value: 0 },
        uMouseX: { value: 0 },
        uMouseY: { value: 0 },
        uColorMix: { value: 0 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aRandom;
        uniform float uTime;
        uniform float uScrollY;
        uniform float uVelocity;
        uniform float uMouseX;
        uniform float uMouseY;

        varying float vDepth;
        varying float vTwinkle;

        void main() {
          vec3 pos = position;

          // Scroll-driven upward drift → flying-through-space
          pos.y += mod(uScrollY * 0.004, 60.0);

          // Wrap particles infinitely
          pos.y = mod(pos.y + 30.0, 60.0) - 30.0;
          pos.x = mod(pos.x + 30.0, 60.0) - 30.0;

          // Mouse parallax — closer particles shift more
          float depthNorm = (-pos.z) / 35.0;
          pos.x += uMouseX * (1.0 - depthNorm) * 2.0;
          pos.y += uMouseY * (1.0 - depthNorm) * 1.2;

          // Gentle drift
          pos.x += sin(uTime * 0.15 + aRandom) * 0.12;
          pos.y += cos(uTime * 0.12 + aRandom * 1.4) * 0.1;

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);

          // Velocity bloom — fast scroll makes stars glow bigger
          float velocityBoost = 1.0 + min(abs(uVelocity) * 10.0, 4.0);
          gl_PointSize = aSize * (70.0 / -mvPos.z) * velocityBoost;
          gl_PointSize = min(gl_PointSize, 14.0);

          // Twinkle
          vTwinkle = 0.4 + 0.6 * sin(uTime * (0.8 + aRandom * 0.4) + aRandom * 12.0);
          vDepth = depthNorm;

          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uColorMix;

        varying float vDepth;
        varying float vTwinkle;

        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;

          // Soft glow
          float alpha = smoothstep(1.0, 0.0, d);
          alpha *= alpha;

          // Section-based color journey: cyan → purple → emerald → pink
          vec3 cyan    = vec3(0.133, 0.827, 0.933);
          vec3 purple  = vec3(0.655, 0.545, 0.984);
          vec3 emerald = vec3(0.204, 0.827, 0.600);
          vec3 pink    = vec3(0.957, 0.447, 0.722);

          float t = uColorMix * 3.0;
          vec3 col;
          if (t < 1.0) {
            col = mix(cyan, purple, t);
          } else if (t < 2.0) {
            col = mix(purple, emerald, t - 1.0);
          } else {
            col = mix(emerald, pink, clamp(t - 2.0, 0.0, 1.0));
          }

          // Closer stars are brighter/whiter
          col = mix(col, vec3(1.0), (1.0 - vDepth) * 0.25);

          // Apply twinkle + depth opacity
          alpha *= vTwinkle;
          alpha *= 0.1 + (1.0 - vDepth) * 0.9;
          alpha *= 0.65;

          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const u = material.uniforms;

    u.uTime.value = t;
    u.uScrollY.value = scroll.current.y;

    // Smooth velocity
    u.uVelocity.value += (scroll.current.velocity - u.uVelocity.value) * 0.08;
    scroll.current.velocity *= 0.9;

    // Smooth mouse
    smoothMouse.current.x += (mouse.current.x - smoothMouse.current.x) * 0.025;
    smoothMouse.current.y += (mouse.current.y - smoothMouse.current.y) * 0.025;
    u.uMouseX.value = smoothMouse.current.x;
    u.uMouseY.value = smoothMouse.current.y;

    // Color mix from scroll progress
    const pageH = document.documentElement.scrollHeight - window.innerHeight;
    u.uColorMix.value = pageH > 0 ? scroll.current.y / pageH : 0;
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function ShootingStars() {
  const [stars, setStars] = useState<
    {
      id: number;
      top: number;
      left: number;
      delay: number;
      duration: number;
      size: number;
    }[]
  >([]);

  useEffect(() => {
    // Generate a random, sparse amount of shooting stars (1 or 2)
    const generateStars = () => {
      const numStars = Math.random() > 0.5 ? 1 : 2; // Randomly 1 or 2

      return Array.from({ length: numStars }).map(() => ({
        id: Math.random(),
        top: Math.random() * 40, // upper half mostly
        left: Math.random() * 40, // left half mostly
        delay: Math.random() * 5, // Random delay up to 5s before they shoot
        duration: 1 + Math.random() * 2, // 1.5s to 3.5s speed
        size: 100 + Math.random() * 150,
      }));
    };

    // Initial spawn
    setStars(generateStars());

    // Every 10 to 20 seconds we might see 1 or 2 shooting stars
    const interval = setInterval(() => {
      setStars(generateStars());
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full opacity-0"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), white)",
            animationName: "shootingStar",
            animationDuration: `${star.duration}s`,
            animationTimingFunction: "ease-in-out",
            animationFillMode: "forwards",
            animationDelay: `${star.delay}s`,
            transform: "rotate(35deg)",
            transformOrigin: "left center",
          }}
        >
          {/* Glowing head of the shooting star */}
          <span className="absolute right-0 top-1/2 h-[2px] w-[2px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_15px_4px_rgba(167,139,250,0.6)]" />
        </span>
      ))}
      <style>{`
        @keyframes shootingStar {
          0% {
            transform: rotate(35deg) translateX(-500px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: rotate(35deg) translateX(3000px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export function Starfield() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Stars />
      </Canvas>
      <ShootingStars />
    </div>
  );
}
