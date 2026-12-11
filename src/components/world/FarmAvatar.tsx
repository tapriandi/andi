"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type MutableRefObject } from "react";
import { Group, Vector3 } from "three";
import { FARM_PLOTS } from "../../game/farming";
import { nearbyFarmObject, moveFarmPlayer, type FarmObjectId, type FarmPoint } from "../../game/navigation";
import { useGame } from "../../store/game";

export type FarmNavigationInput = { keys: Set<string>; paused: boolean };
export default function FarmAvatar({ input, onNearby }: { input: MutableRefObject<FarmNavigationInput>; onNearby: (id: FarmObjectId | null) => void }) {
  const invalidate = useThree(state => state.invalidate);
  const avatar = useRef<Group>(null);
  const last = useRef<FarmObjectId | null>(null);
  const forward = useRef(new Vector3());
  const unlockedZones = useGame(state => state.data.progression.unlockedZones);
  const setPosition = (position: FarmPoint) => {
    const model = avatar.current;
    if (!model) return;
    model.position.set(position.x, 0.2, position.z);
    const nearby = nearbyFarmObject(position, unlockedZones);
    last.current = nearby;
    onNearby(nearby);
    invalidate();
  };
  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener("keydown", wake);
    window.addEventListener("pointerdown", wake);
    return () => { window.removeEventListener("keydown", wake); window.removeEventListener("pointerdown", wake); };
  }, [invalidate]);
  useEffect(() => {
    const unlockedPlots = FARM_PLOTS.filter(plot => unlockedZones.includes(plot.zone));
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (!input.current.paused || !["1", "2", "3", "4", "5", "6", "7", "8"].includes(key)) return;
      const plot = unlockedPlots[Number(key) - 1];
      if (!plot) return;
      event.preventDefault();
      setPosition({ x: plot.x, z: plot.z });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [invalidate, input, onNearby, unlockedZones]);
  useFrame(({ camera, invalidate }, delta) => {
    const model = avatar.current;
    if (!model || input.current.paused || document.hidden) return;
    const keys = input.current.keys;
    const horizontal = Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
    const vertical = Number(keys.has("w") || keys.has("arrowup")) - Number(keys.has("s") || keys.has("arrowdown"));
    if (!horizontal && !vertical) return;
    camera.getWorldDirection(forward.current);
    const facing = forward.current.setY(0).normalize();
    const direction = { x: facing.x * vertical - facing.z * horizontal, z: facing.z * vertical + facing.x * horizontal };
    const next = moveFarmPlayer({ x: model.position.x, z: model.position.z }, direction, delta, unlockedZones);
    model.position.set(next.x, 0.2, next.z);
    model.rotation.y = Math.atan2(direction.x, direction.z);
    const nearby = nearbyFarmObject(next, unlockedZones);
    if (nearby !== last.current) { last.current = nearby; onNearby(nearby); }
    invalidate();
  });
  return <group ref={avatar} position={[0, 0.2, 3.5]}>
    <mesh position={[0, 0.42, 0]} castShadow><capsuleGeometry args={[0.2, 0.35, 3, 6]} /><meshStandardMaterial color="#b16b48" flatShading /></mesh>
    <mesh position={[0, 0.9, 0]} castShadow><sphereGeometry args={[0.21, 8, 6]} /><meshStandardMaterial color="#ecd0a1" flatShading /></mesh>
    <mesh position={[0, 1.03, 0]} castShadow><cylinderGeometry args={[0.25, 0.25, 0.12, 8]} /><meshStandardMaterial color="#405d52" /></mesh>
    {[-0.12, 0.12].map(x => <mesh key={x} position={[x, 0.12, 0.04]} castShadow><boxGeometry args={[0.15, 0.24, 0.24]} /><meshStandardMaterial color="#405d52" /></mesh>)}
  </group>;
}
