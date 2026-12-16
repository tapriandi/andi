"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import { Group, Vector3 } from "three";
import { FARM_PLOTS } from "../../game/farming";
import { nearbyFarmObject, moveFarmPlayer, type FarmObjectId, type FarmPoint } from "../../game/navigation";
import { useGame } from "../../store/game";
import FarmerModel from "./FarmerModel";

export type Locomotion = "idle" | "walk" | "run";
export type FarmNavigationInput = { keys: Set<string>; paused: boolean; sprint: boolean; locomotion: Locomotion };
export default function FarmAvatar({ input, onNearby, position }: { input: MutableRefObject<FarmNavigationInput>; onNearby: (id: FarmObjectId | null) => void; position: MutableRefObject<Vector3> }) {
  const invalidate = useThree(state => state.invalidate);
  const avatar = useRef<Group>(null);
  const last = useRef<FarmObjectId | null>(null);
  const forward = useRef(new Vector3());
  const locomotion = useRef<Locomotion>("idle");
  const action = useRef(0);
  const effect = useGame(state => state.effect);
  const velocity = useRef(0);
  const targetAngle = useRef(0);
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
  useEffect(() => { position.current.set(-0.5, 0.2, 8); }, [position]);
  useEffect(() => { if (effect && ["plant", "water", "harvest"].includes(effect.kind)) action.current = effect.id; }, [effect]);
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
    if (!model) return;
    const blocked = input.current.paused || document.hidden;
    const keys = input.current.keys;
    const horizontal = blocked ? 0 : Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
    const vertical = blocked ? 0 : Number(keys.has("w") || keys.has("arrowup")) - Number(keys.has("s") || keys.has("arrowdown"));
    const moving = !!horizontal || !!vertical;
    const targetSpeed = moving ? input.current.sprint ? 5.2 : 3 : 0;
    velocity.current += (targetSpeed - velocity.current) * (1 - Math.exp(-delta * (moving ? 9 : 12)));
    const state: Locomotion = velocity.current > 4 ? "run" : velocity.current > 0.15 ? "walk" : "idle";
    locomotion.current = state;
    input.current.locomotion = state;
    if (!moving && velocity.current < 0.02) { velocity.current = 0; return; }
    camera.getWorldDirection(forward.current);
    const facing = forward.current.setY(0).normalize();
    const direction = { x: facing.x * vertical - facing.z * horizontal, z: facing.z * vertical + facing.x * horizontal };
    if (moving) {
      const length = Math.hypot(direction.x, direction.z);
      direction.x /= length; direction.z /= length;
      targetAngle.current = Math.atan2(direction.x, direction.z);
      const turn = Math.atan2(Math.sin(targetAngle.current - model.rotation.y), Math.cos(targetAngle.current - model.rotation.y));
      model.rotation.y += turn * (1 - Math.exp(-delta * 12));
      const next = moveFarmPlayer({ x: model.position.x, z: model.position.z }, direction, delta * velocity.current / 3, unlockedZones);
      model.position.set(next.x, 0.2, next.z);
      position.current.copy(model.position);
      const nearby = nearbyFarmObject(next, unlockedZones);
      if (nearby !== last.current) { last.current = nearby; onNearby(nearby); }
    }
    invalidate();
  });
  return <group ref={avatar} position={[-0.5, 0.2, 8]}>
    <Suspense fallback={<mesh position={[0, 0.88, 0]} castShadow><capsuleGeometry args={[0.28, 1.15, 4, 8]} /><meshStandardMaterial color="#b16b48" /></mesh>}>
      <FarmerModel locomotion={locomotion} action={action} />
    </Suspense>
  </group>;
}
