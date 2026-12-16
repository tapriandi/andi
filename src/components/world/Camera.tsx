"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { MOUSE, TOUCH, Vector3 } from "three";
import type { OrbitControls as Controls } from "three-stdlib";

export type CameraCommand = { serial: number; action: "left" | "right" | "up" | "down" | "zoom-in" | "zoom-out" | "rotate" | "reset" | "home" | "play" | "focus-meadow" | "focus-orchard" | "focus-workshop" };

export default function Camera({ command, worldScale = 1, enabled = true, follow }: { command: CameraCommand | null; fitOverview?: boolean; worldScale?: number; enabled?: boolean; follow?: MutableRefObject<Vector3> }) {
  const ref = useRef<Controls>(null);
  const desiredTarget = useRef(new Vector3());
  const shift = useRef(new Vector3());
  const { camera, invalidate } = useThree();
  const gameplayOffset = useRef(new Vector3(7.5, 6.5, 9.5));
  const minDistance = follow ? 5 : 12 * worldScale;
  const maxDistance = follow ? 24 : 75 * worldScale;

  useEffect(() => {
    const controls = ref.current;
    if (!controls || !command) return;
    const { action } = command;
    if (action === "reset" || action === "play") {
      const target = follow?.current ?? new Vector3(0, 0, 0);
      controls.target.copy(target); controls.target.y += 0.7;
      camera.position.copy(target).add(gameplayOffset.current);
    } else if (action === "home") {
      camera.position.set(44 * worldScale, 54 * worldScale, 58 * worldScale);
      controls.target.set(0, 0, 0);
    } else if (action === "zoom-in" || action === "zoom-out") {
      const offset = camera.position.clone().sub(controls.target);
      offset.setLength(Math.max(minDistance, Math.min(maxDistance, offset.length() * (action === "zoom-in" ? 0.85 : 1.18))));
      camera.position.copy(controls.target).add(offset);
    } else if (action === "rotate") {
      camera.position.sub(controls.target).applyAxisAngle(new Vector3(0, 1, 0), Math.PI / 4).add(controls.target);
    } else if (action.startsWith("focus-")) {
      const target = action === "focus-meadow" ? new Vector3(-5.5, 0.7, 1) : action === "focus-orchard" ? new Vector3(5.5, 0.7, 1) : new Vector3(3, 0.7, -4);
      camera.position.add(target.clone().sub(controls.target)); controls.target.copy(target);
    } else {
      const amount = action === "left" ? [-1, 0] : action === "right" ? [1, 0] : action === "up" ? [0, -1] : [0, 1];
      shift.current.set(amount[0], 0, amount[1]); controls.target.add(shift.current); camera.position.add(shift.current);
    }
    controls.update(); invalidate();
  }, [camera, command, follow, invalidate, maxDistance, minDistance, worldScale]);

  useFrame((_, delta) => {
    const controls = ref.current;
    if (!controls || !follow || !enabled) return;
    desiredTarget.current.copy(follow.current); desiredTarget.current.y += 0.7;
    const alpha = 1 - Math.exp(-delta * 8);
    shift.current.copy(desiredTarget.current).sub(controls.target).multiplyScalar(alpha);
    controls.target.add(shift.current);
    camera.position.add(shift.current);
    controls.update();
  });

  return <OrbitControls
    enabled={enabled}
    ref={ref}
    makeDefault
    enableDamping
    dampingFactor={0.08}
    enablePan={!follow}
    minDistance={minDistance}
    maxDistance={maxDistance}
    minPolarAngle={0.25}
    maxPolarAngle={1.35}
    screenSpacePanning={false}
    mouseButtons={{ LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE }}
    touches={{ ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE }}
    onChange={() => invalidate()}
  />;
}
