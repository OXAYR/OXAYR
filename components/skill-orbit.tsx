"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, BufferGeometry, CanvasTexture, Float32BufferAttribute, Group, LineBasicMaterial, MathUtils, Mesh, SRGBColorSpace, Vector3 } from "three";

export type SkillGroup = { title: string; skills: string[] };

const R = 1.55;
const drag = { active: false, x: 0, y: 0, vx: 0, vy: 0 };
// Four tool families sit on the corners of a tetrahedron, as far apart as four points on a sphere can be.
const CENTERS = [new Vector3(1, 1, 1), new Vector3(-1, -1, 1), new Vector3(-1, 1, -1), new Vector3(1, -1, -1)].map((v) => v.normalize());

/** A family's tools spiral out from its centre (golden angle), so each family reads as one constellation. */
function clusterPoints(center: Vector3, n: number) {
  const u = new Vector3(0, 1, 0).cross(center).normalize(), v = center.clone().cross(u).normalize();
  return Array.from({ length: n }, (_, k) => {
    const a = k * 2.39996, r = 0.62 * Math.sqrt((k + 0.6) / n);
    return center.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r).normalize().multiplyScalar(R * 1.02);
  });
}

/** Points along the great-circle arc a→b, lifted slightly off the surface. */
function arc(a: Vector3, b: Vector3, steps = 28) {
  const A = a.clone().normalize(), B = b.clone().normalize();
  return Array.from({ length: steps + 1 }, (_, t) => A.clone().lerp(B, t / steps).normalize().multiplyScalar(R * 1.03));
}

/** Greedy nearest-neighbour chain through a family: a clean constellation line instead of a tangle. */
function chain(points: Vector3[]) {
  const left = points.slice(1), order = [points[0]];
  while (left.length) {
    const last = order[order.length - 1];
    let best = 0;
    left.forEach((p, i) => { if (p.distanceTo(last) < left[best].distanceTo(last)) best = i; });
    order.push(left.splice(best, 1)[0]);
  }
  return order.slice(1).flatMap((p, i) => arc(order[i], p).slice(i ? 1 : 0));
}

type Props = { groups: SkillGroup[]; labels: React.RefObject<HTMLDivElement | null>; focus: React.RefObject<number | null>; motion: boolean; active: boolean };

export default function SkillOrbit({ active, ...props }: Props) {
  return (
    <Canvas dpr={[1, 2]} frameloop={active ? "always" : "never"} camera={{ fov: 30, position: [0, 0, 8.2] }} gl={{ antialias: true, alpha: true }}>
      <Globe {...props} />
    </Canvas>
  );
}

function Globe({ groups, labels, focus, motion }: Omit<Props, "active">) {
  const globe = useRef<Group>(null);
  const pulses = useRef<(Mesh | null)[]>([]);
  const { camera, size, gl } = useThree();

  const dust = useMemo(() => {
    const g = new BufferGeometry();
    const pts: number[] = [];
    const n = 4200;
    for (let i = 0; i < n; i++) {
      const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), t = i * Math.PI * (3 - Math.sqrt(5));
      pts.push(Math.cos(t) * r * R, y * R, Math.sin(t) * r * R);
    }
    g.setAttribute("position", new Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  const { nodes, paths, lines } = useMemo(() => {
    const nodes = groups.flatMap((g, gi) => clusterPoints(CENTERS[gi % 4], g.skills.length).map((pos, k) => ({ skill: g.skills[k], group: gi, pos })));
    const paths = groups.map((_, gi) => chain(nodes.filter((n) => n.group === gi).map((n) => n.pos)));
    const lines = paths.map((path) => {
      const geo = new BufferGeometry();
      geo.setAttribute("position", new Float32BufferAttribute(path.slice(1).flatMap((p, i) => [...path[i].toArray(), ...p.toArray()]), 3));
      return { geo, mat: new LineBasicMaterial({ color: "#e07a4f", transparent: true, opacity: 0.6, blending: AdditiveBlending }) };
    });
    return { nodes, paths, lines };
  }, [groups]);

  // Soft atmospheric rim: a radial glow behind the sphere that only shows around its edge.
  const glow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(224,122,79,0)"); g.addColorStop(0.72, "rgba(224,122,79,0)"); g.addColorStop(0.79, "rgba(224,122,79,0.22)"); g.addColorStop(0.86, "rgba(143,166,255,0.08)"); g.addColorStop(1, "rgba(143,166,255,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
    return t;
  }, []);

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

  useFrame(({ clock }, dt) => {
    const g = globe.current;
    if (!g) return;
    const f = focus.current;
    if (f !== null && !drag.active) {
      // Turn the focused family's centre to face the camera (yaw first, then pitch, matching Euler XYZ).
      const c = CENTERS[f % 4], h = Math.hypot(c.x, c.z);
      const yaw = Math.atan2(-c.x, c.z), pitch = Math.atan2(c.y, h);
      g.rotation.y += Math.atan2(Math.sin(yaw - g.rotation.y), Math.cos(yaw - g.rotation.y)) * (1 - Math.exp(-4 * dt));
      g.rotation.x = MathUtils.damp(g.rotation.x, pitch, 4, dt);
    } else {
      g.rotation.y += drag.vy + (motion && !drag.active ? dt * 0.1 : 0);
      g.rotation.x = MathUtils.clamp(g.rotation.x + drag.vx, -0.7, 0.7);
    }
    drag.vx *= 0.9; drag.vy *= 0.92;

    lines.forEach((l, gi) => { l.mat.opacity = MathUtils.damp(l.mat.opacity, f === null ? 0.55 : f === gi ? 1 : 0.08, 6, dt); });
    // One light travels each constellation line, like data moving between the tools.
    paths.forEach((path, gi) => {
      const m = pulses.current[gi];
      if (!m) return;
      const t = ((clock.elapsedTime * 0.12 + gi * 0.27) % 1) * (path.length - 1);
      const i = Math.floor(t);
      m.position.copy(path[i]).lerp(path[Math.min(i + 1, path.length - 1)], t - i);
      m.visible = motion && (f === null || f === gi);
    });

    const spans = labels.current?.children;
    if (!spans) return;
    nodes.forEach((n, i) => {
      const span = spans[i] as HTMLElement | undefined;
      if (!span) return;
      world.copy(n.pos).applyEuler(g.rotation);
      const facing = world.z / world.length(); // 1 = straight at the camera, -1 = behind
      world.project(camera);
      const vis = MathUtils.clamp((facing - 0.05) * 2.2, 0, 1) * (f === null || f === n.group ? 1 : 0.18);
      span.style.transform = `translate(${((world.x * 0.5 + 0.5) * size.width).toFixed(1)}px, ${((-world.y * 0.5 + 0.5) * size.height).toFixed(1)}px) translate(-50%, -150%)`;
      span.style.opacity = vis.toFixed(3);
      span.dataset.focus = f === n.group ? "1" : "";
    });
  });

  return (
    <>
      <sprite scale={[R * 2.55, R * 2.55, 1]} renderOrder={-1}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={AdditiveBlending} />
      </sprite>
      <group ref={globe} rotation={[0.35, 0.6, 0]}>
        <mesh>
          <sphereGeometry args={[R * 0.985, 64, 64]} />
          <meshBasicMaterial color="#07090f" transparent opacity={0.82} />
        </mesh>
        <points geometry={dust}>
          <pointsMaterial size={0.014} sizeAttenuation color="#ece5d8" transparent opacity={0.55} depthWrite={false} blending={AdditiveBlending} />
        </points>
        {lines.map((l, i) => <lineSegments key={i} geometry={l.geo} material={l.mat} />)}
        {nodes.map((n) => (
          <mesh key={n.skill} position={n.pos}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshBasicMaterial color={n.group === 0 ? "#ffb08a" : "#ece5d8"} />
          </mesh>
        ))}
        {paths.map((_, gi) => (
          <mesh key={gi} ref={(m) => { pulses.current[gi] = m; }}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color="#ffd2bd" transparent opacity={0.95} blending={AdditiveBlending} />
          </mesh>
        ))}
      </group>
      <mesh rotation={[Math.PI / 2 - 0.28, 0, 0.12]}>
        <torusGeometry args={[R * 1.28, 0.002, 6, 220]} />
        <meshBasicMaterial color="#ece5d8" transparent opacity={0.12} />
      </mesh>
    </>
  );
}
