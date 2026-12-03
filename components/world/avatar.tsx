"use client";
/* eslint-disable react-hooks/immutability, react-hooks/refs -- React Three Fiber mutates three.js objects inside useFrame by design. */

import { useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import { Group, MathUtils } from "three";

/** Shared with the chair so it stops swivelling while someone sits in it. */
export const avatarState = { sitting: false };

type Pose = { hipY: number; lean: number; headX: number; headZ: number; lSh: number; rSh: number; lEl: number; rEl: number; lTh: number; rTh: number; lKn: number; rKn: number; rShZ: number };
type Vec2 = [number, number];

const STAND: Pose = { hipY: 1.16, lean: 0, headX: 0, headZ: 0, lSh: 0.05, rSh: 0.05, lEl: -0.15, rEl: -0.15, lTh: 0, rTh: 0, lKn: 0, rKn: 0, rShZ: 0 };
const pose = (p: Partial<Pose>): Pose => ({ ...STAND, ...p });

// What he does at each spot: where to stand, which way to face, and the poses to cycle through.
const HUB: Vec2 = [0, -0.9];
const ACTIVITIES: { name: string; approach: Vec2; at: Vec2; yaw: number; steps: { pose: Pose; secs: number; typing?: boolean }[] }[] = [
  // Seated at the chair (z -2.25), torso leaning 0.3 rad: two-link IK puts the hands on the keys at z -2.95, y 1.27
  // (shoulder -1.01, elbow -1.43). Approach from the side so he doesn't walk through the chair.
  { name: "desk", approach: [1.3, -2.25], at: [0.7, -2.25], yaw: Math.PI, steps: [{ pose: pose({ hipY: 0.8, lean: 0.3, headX: -0.2, lTh: -1.25, rTh: -1.25, lKn: 1.25, rKn: 1.25, lSh: -1.01, rSh: -1.01, lEl: -1.43, rEl: -1.43 }), secs: 11, typing: true }] },
  { name: "shelf", approach: [-2.85, -0.4], at: [-2.85, -0.4], yaw: -Math.PI / 2, steps: [
    { pose: pose({ rSh: -2.75, rEl: -0.25, headX: -0.32 }), secs: 1.8 },
    { pose: pose({ lSh: -0.85, rSh: -0.85, lEl: -1.25, rEl: -1.25, headX: 0.38 }), secs: 4 },
  ] },
  { name: "corkboard", approach: [-2.8, -2.45], at: [-2.8, -2.45], yaw: -Math.PI / 2, steps: [{ pose: pose({ rSh: -1.05, rEl: -2.25, lSh: -0.3, lEl: -1.4, headZ: 0.12, headX: -0.08 }), secs: 4 }] },
  { name: "window", approach: [-2.3, -3.1], at: [-2.3, -3.1], yaw: Math.PI, steps: [
    { pose: pose({ rSh: -0.95, rEl: -2.05, headX: -0.18 }), secs: 2.6 },
    { pose: pose({ rSh: -1.25, rEl: -2.45, headX: -0.3 }), secs: 1.4 },
    { pose: pose({ rSh: -0.95, rEl: -2.05, headX: -0.18 }), secs: 2.2 },
  ] },
  { name: "plant", approach: [-2.75, -2.7], at: [-2.75, -2.7], yaw: Math.atan2(-0.65, -0.7), steps: [{ pose: pose({ rSh: -1.25, rEl: -0.25, rShZ: 0.15, lean: 0.22, headX: 0.3 }), secs: 3.5 }] },
];
const SPEED = 1.15;

const C = { hoodie: "#3a4256", pants: "#1d212b", skin: "#c99b7b", hair: "#141418", shoe: "#e9e1d2" };

export function Avatar({ motion, visible, onMeet }: { motion: boolean; visible: boolean; onMeet: () => void }) {
  const root = useRef<Group>(null);
  const j = useRef<Record<string, Group | null>>({});
  const set = (name: string) => (g: Group | null) => { j.current[name] = g; };
  const [hover, setHover] = useState(false);
  useCursor(hover && visible);

  // Walk/act state machine, kept in a ref so it never re-renders React.
  const s = useRef({ act: 0, step: 0, timer: 0, path: [] as Vec2[], walking: false, x: 0.7, z: -2.25, yaw: Math.PI, phase: 0, current: { ...ACTIVITIES[0].steps[0].pose } as Pose });

  useFrame(({ clock }, rawDt) => {
    const g = root.current;
    if (!g) return;
    const dt = Math.min(rawDt, 0.05);
    const st = s.current;
    const activity = ACTIVITIES[st.act];
    let target: Pose;

    if (motion && st.walking) {
      const [tx, tz] = st.path[0];
      const dx = tx - st.x, dz = tz - st.z, dist = Math.hypot(dx, dz);
      if (dist < 0.04) {
        st.path.shift();
        if (!st.path.length) { st.walking = false; st.step = 0; st.timer = 0; }
      } else {
        const stepLen = Math.min(dist, SPEED * dt);
        st.x += (dx / dist) * stepLen; st.z += (dz / dist) * stepLen;
        st.yaw = dampAngle(st.yaw, Math.atan2(dx, dz), 9, dt);
      }
      st.phase += dt * SPEED * 6.2;
      const sw = Math.sin(st.phase);
      target = pose({
        hipY: STAND.hipY - Math.abs(Math.cos(st.phase)) * 0.035,
        lTh: sw * 0.5, rTh: -sw * 0.5, lKn: Math.max(0, -sw) * 0.85, rKn: Math.max(0, sw) * 0.85,
        lSh: -sw * 0.42, rSh: sw * 0.42, lEl: -0.35, rEl: -0.35, lean: 0.05,
      });
    } else {
      const step = activity.steps[st.step];
      target = { ...step.pose };
      st.yaw = dampAngle(st.yaw, activity.yaw, 6, dt);
      if (step.typing && motion) {
        const t = clock.elapsedTime * 14;
        // Small finger-level motion only, so the hands stay on the keyboard.
        target.lEl += Math.sin(t) * 0.04; target.rEl += Math.sin(t + 2) * 0.04;
        target.lSh += Math.sin(t * 0.7 + 1) * 0.02; target.rSh += Math.sin(t * 0.7) * 0.02;
      }
      if (motion) {
        st.timer += dt;
        if (st.timer > step.secs) {
          st.timer = 0;
          if (++st.step >= activity.steps.length) {
            // Done here: walk out via the hub to the next activity.
            const next = (st.act + 1) % ACTIVITIES.length;
            st.path = [activity.approach, HUB, ACTIVITIES[next].approach, ACTIVITIES[next].at];
            st.act = next; st.walking = true; st.step = 0;
          }
        }
      }
    }
    avatarState.sitting = !st.walking && ACTIVITIES[st.act].name === "desk";

    // Blend every joint toward the target pose so transitions read as motion, not cuts.
    const k = motion ? 7 : 1000;
    const cur = st.current;
    (Object.keys(target) as (keyof Pose)[]).forEach((key) => { cur[key] = MathUtils.damp(cur[key], target[key], k, dt); });
    g.position.set(st.x, 0, st.z);
    g.rotation.y = st.yaw;
    const J = j.current;
    J.hips!.position.y = cur.hipY;
    J.torso!.rotation.x = cur.lean;
    J.head!.rotation.set(cur.headX, 0, cur.headZ);
    J.lSh!.rotation.set(cur.lSh, 0, 0.08); J.rSh!.rotation.set(cur.rSh, 0, -0.08 - cur.rShZ);
    J.lEl!.rotation.x = cur.lEl; J.rEl!.rotation.x = cur.rEl;
    J.lTh!.rotation.x = cur.lTh; J.rTh!.rotation.x = cur.rTh;
    J.lKn!.rotation.x = cur.lKn; J.rKn!.rotation.x = cur.rKn;
  });

  const limb = (len: number, r: number, color: string) => (
    <mesh position={[0, -len / 2, 0]} castShadow><capsuleGeometry args={[r, len - r * 2, 6, 12]} /><meshStandardMaterial color={color} roughness={0.85} /></mesh>
  );
  const arm = (side: 1 | -1) => (
    <group ref={set(side < 0 ? "lSh" : "rSh")} position={[side * 0.25, 0.58, 0]}>
      {limb(0.34, 0.068, C.hoodie)}
      <group ref={set(side < 0 ? "lEl" : "rEl")} position={[0, -0.34, 0]}>
        {limb(0.3, 0.058, C.hoodie)}
        <mesh position={[0, -0.33, 0]} castShadow><sphereGeometry args={[0.055, 12, 12]} /><meshStandardMaterial color={C.skin} roughness={0.7} /></mesh>
      </group>
    </group>
  );
  const leg = (side: 1 | -1) => (
    <group ref={set(side < 0 ? "lTh" : "rTh")} position={[side * 0.11, 0, 0]}>
      {limb(0.56, 0.085, C.pants)}
      <group ref={set(side < 0 ? "lKn" : "rKn")} position={[0, -0.56, 0]}>
        {limb(0.54, 0.072, C.pants)}
        <mesh position={[0, -0.56, 0.06]} castShadow><boxGeometry args={[0.13, 0.08, 0.27]} /><meshStandardMaterial color={C.shoe} roughness={0.6} /></mesh>
      </group>
    </group>
  );

  return (
    <group
      ref={root}
      visible={visible}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (visible) onMeet(); }}
    >
      <group ref={set("hips")} position={[0, STAND.hipY, 0]}>
        {leg(-1)}{leg(1)}
        <group ref={set("torso")}>
          <mesh position={[0, 0.34, 0]} castShadow><capsuleGeometry args={[0.2, 0.38, 8, 16]} /><meshStandardMaterial color={C.hoodie} roughness={0.9} /></mesh>
          <mesh position={[0, 0.72, -0.04]} castShadow><torusGeometry args={[0.11, 0.045, 8, 20]} /><meshStandardMaterial color={C.hoodie} roughness={0.9} /></mesh>
          {arm(-1)}{arm(1)}
          <group ref={set("head")} position={[0, 0.8, 0]}>
            <mesh position={[0, 0.1, 0]} castShadow><sphereGeometry args={[0.145, 24, 24]} /><meshStandardMaterial color={C.skin} roughness={0.7} /></mesh>
            <mesh position={[0, 0.16, -0.02]} scale={[1.05, 0.8, 1.08]} castShadow><sphereGeometry args={[0.145, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.9]} /><meshStandardMaterial color={C.hair} roughness={0.95} /></mesh>
          </group>
        </group>
      </group>
      {hover && visible && <Html position={[0, 2.45, 0]} center className="w-tag" zIndexRange={[20, 10]}>That’s me<span>→</span></Html>}
    </group>
  );
}

function dampAngle(from: number, to: number, lambda: number, dt: number) {
  const diff = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + diff * (1 - Math.exp(-lambda * dt));
}

if (process.env.NODE_ENV !== "production") {
  // Shortest-turn check: turning from 179° to -179° must move 2°, not 358°.
  const a = dampAngle(MathUtils.degToRad(179), MathUtils.degToRad(-179), 1000, 1);
  console.assert(Math.abs(Math.atan2(Math.sin(a), Math.cos(a)) - MathUtils.degToRad(-179)) < 1e-6, "dampAngle");
}
