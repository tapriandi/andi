"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { useThree } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import { APPROACHES, move, nearby, type DestinationId } from "../../lib/navigation";

export type NavigationInput = { keys: Set<string>; paused: boolean };
export default function Avatar({ input, onNearby }: { input: MutableRefObject<NavigationInput>; onNearby: (id: DestinationId | null) => void }) {
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener("keydown", wake);
    window.addEventListener("pointerdown", wake);
    return () => { window.removeEventListener("keydown", wake); window.removeEventListener("pointerdown", wake); };
  }, [invalidate]);
  const avatar = useRef<Group>(null);
  const last = useRef<DestinationId | null>(null);
  const forward = useRef(new Vector3());
  useFrame(({ camera, invalidate }, delta) => {
    const model = avatar.current;
    if (!model || input.current.paused || document.hidden) return;
    const keys = input.current.keys;
    const horizontal = Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
    const vertical = Number(keys.has("w") || keys.has("arrowup")) - Number(keys.has("s") || keys.has("arrowdown"));
    if (!horizontal && !vertical) return;
    camera.getWorldDirection(forward.current);
    const f = forward.current.setY(0).normalize();
    const direction = { x: f.x * vertical - f.z * horizontal, z: f.z * vertical + f.x * horizontal };
    const next = move({ x: model.position.x, z: model.position.z }, direction, delta);
    model.position.set(next.x, 0.2, next.z);
    model.rotation.y = Math.atan2(direction.x, direction.z);
    const target = nearby(next);
    if (target !== last.current) { last.current = target; onNearby(target); }
    invalidate();
  });
  return <group ref={avatar} position={[APPROACHES.about.x + 3, 0.2, APPROACHES.about.z + 3]}>
    <mesh position={[0, 0.42, 0]} castShadow><capsuleGeometry args={[0.2, 0.35, 3, 6]} /><meshStandardMaterial color="#b16b48" flatShading /></mesh>
    <mesh position={[0, 0.9, 0]} castShadow><sphereGeometry args={[0.21, 8, 6]} /><meshStandardMaterial color="#ecd0a1" flatShading /></mesh>
    <mesh position={[0, 1.03, 0]} castShadow><cylinderGeometry args={[0.25, 0.25, 0.12, 8]} /><meshStandardMaterial color="#405d52" /></mesh>
    {[-0.12, 0.12].map(x => <mesh key={x} position={[x, 0.12, 0.04]} castShadow><boxGeometry args={[0.15, 0.24, 0.24]} /><meshStandardMaterial color="#405d52" /></mesh>)}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><ringGeometry args={[0.35, 0.42, 24]} /><meshBasicMaterial color="#faf0cc" /></mesh>
  </group>;
}
