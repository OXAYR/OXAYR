"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, MathUtils, Vector3 } from "three";

export type SkillGroup = { title: string; skills: string[] };

const R = 1.55;
const drag = { active: false, x: 0, y: 0, vx: 0, vy: 0 };

/** Evenly spread unit vectors (Fibonacci sphere). */
function fibonacci(n: number, radius: number) {
  const out: Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), t = i * Math.PI * (3 - Math.sqrt(5));
    out.push(new Vector3(Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius));
  }
  return out;
}

export default function SkillOrbit({ groups, labels, motion, active }: { groups: SkillGroup[]; labels: React.RefObject<HTMLDivElement | null>; motion: boolean; active: boolean }) {
  return (
    <Canvas dpr={[1, 2]} frameloop={active ? "always" : "never"} camera={{ fov: 30, position: [0, 0, 7.2] }} gl={{ antialias: true, alpha: true }}>
      <Globe groups={groups} labels={labels} motion={motion} />
    </Canvas>
  );
}

function Globe({ groups, labels, motion }: { groups: SkillGroup[]; labels: React.RefObject<HTMLDivElement | null>; motion: boolean }) {
  const globe = useRef<Group>(null);
  const { camera, size, gl } = useThree();

  // Dust of fine points that defines the sphere surface.
  const dust = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(fibonacci(2600, R).flatMap((v) => v.toArray()), 3));
    return g;
  }, []);

  // One node per skill; nodes of the same group sit near each other and are joined by thin lines.
  const { nodes, lines } = useMemo(() => {
    const all = groups.flatMap((g) => g.skills);
    const pts = fibonacci(all.length, R * 1.02);
    // Order points so each group gets a contiguous band of the sphere.
    pts.sort((a, b) => b.y - a.y);
    let k = 0;
    const nodes = groups.flatMap((g, gi) => g.skills.map((skill) => ({ skill, group: gi, pos: pts[k++] })));
    const seg: number[] = [];
    groups.forEach((_, gi) => {
      const members = nodes.filter((n) => n.group === gi);
      members.forEach((a) => {
        // Arc along the surface (normalized lerp) so the line never cuts through the globe.
        // Join each tool to its nearest neighbour in the same family: short arcs read as a constellation.
        const b = members.filter((m) => m !== a).reduce((best, m) => (m.pos.distanceTo(a.pos) < best.pos.distanceTo(a.pos) ? m : best));
        const A = a.pos.clone().normalize(), B = b.pos.clone().normalize();
        for (let t = 0; t < 24; t++) {
          const p = A.clone().lerp(B, t / 24).normalize().multiplyScalar(R * 1.025);
          const q = A.clone().lerp(B, (t + 1) / 24).normalize().multiplyScalar(R * 1.025);
          seg.push(...p.toArray(), ...q.toArray());
        }
      });
    });
    const lines = new BufferGeometry();
    lines.setAttribute("position", new Float32BufferAttribute(seg, 3));
    return { nodes, lines };
  }, [groups]);

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => { drag.active = true; drag.x = e.clientX; drag.y = e.clientY; };
    const move = (e: PointerEvent) => {
      if (!drag.active) return;
      drag.vy = (e.clientX - drag.x) * 0.005; drag.vx = (e.clientY - drag.y) * 0.004;
      drag.x = e.clientX; drag.y = e.clientY;
    };
    const up = () => { drag.active = false; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [gl]);

  const world = useMemo(() => new Vector3(), []);
  const toCam = useMemo(() => new Vector3(), []);

  useFrame((_, dt) => {
    const g = globe.current;
    if (!g) return;
    g.rotation.y += drag.vy + (motion && !drag.active ? dt * 0.12 : 0);
    g.rotation.x = MathUtils.clamp(g.rotation.x + drag.vx, -0.6, 0.6);
    drag.vx *= 0.9; drag.vy *= 0.92;
    // Place each DOM label over its node; fade it as it turns away from the camera.
    const spans = labels.current?.children;
    if (!spans) return;
    nodes.forEach((n, i) => {
      const span = spans[i] as HTMLElement | undefined;
      if (!span) return;
      world.copy(n.pos).applyEuler(g.rotation);
      toCam.copy(camera.position).sub(world).normalize();
      const facing = world.clone().normalize().dot(toCam); // 1 = facing us, -1 = behind
      world.project(camera);
      const x = (world.x * 0.5 + 0.5) * size.width, y = (-world.y * 0.5 + 0.5) * size.height;
      const vis = MathUtils.clamp((facing + 0.15) * 1.6, 0, 1);
      span.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -140%) scale(${(0.85 + vis * 0.15).toFixed(3)})`;
      span.style.opacity = (0.06 + vis * 0.94).toFixed(3);
      span.style.filter = vis < 0.3 ? `blur(${((0.3 - vis) * 4).toFixed(1)}px)` : "";
    });
  });

  return (
    <group ref={globe} rotation={[0.35, 0.6, 0]}>
      <points geometry={dust}>
        <pointsMaterial size={0.017} sizeAttenuation color="#ece5d8" transparent opacity={0.75} depthWrite={false} blending={AdditiveBlending} />
      </points>
      <mesh>
        <sphereGeometry args={[R * 0.985, 64, 64]} />
        <meshBasicMaterial color="#07090f" transparent opacity={0.72} />
      </mesh>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#e07a4f" transparent opacity={0.7} blending={AdditiveBlending} />
      </lineSegments>
      {nodes.map((n) => (
        <mesh key={n.skill} position={n.pos}>
          <sphereGeometry args={[n.group === 0 ? 0.034 : 0.022, 16, 16]} />
          <meshBasicMaterial color={n.group === 0 ? "#ffb08a" : "#ece5d8"} />
        </mesh>
      ))}
      {[0.4, -0.5, 1.2].map((tilt, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + tilt, tilt * 0.6, 0]}>
          <torusGeometry args={[R * (1.18 + i * 0.1), 0.0025, 8, 200]} />
          <meshBasicMaterial color={i === 0 ? "#e07a4f" : "#ece5d8"} transparent opacity={i === 0 ? 0.5 : 0.14} />
        </mesh>
      ))}
    </group>
  );
}
