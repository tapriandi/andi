"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { MOUSE, TOUCH, Vector3 } from "three";
import type { OrbitControls as Controls } from "three-stdlib";

export type CameraCommand = { serial: number; action: "left" | "right" | "up" | "down" | "zoom-in" | "zoom-out" | "rotate" | "reset" | "home" | "play" | "focus-meadow" | "focus-orchard" | "focus-workshop" };
export default function Camera({ command, fitOverview = false, worldScale = 1, enabled = true }: { command: CameraCommand | null; fitOverview?: boolean; worldScale?: number; enabled?: boolean }) {
  const ref = useRef<Controls>(null);
  const { camera, invalidate, size } = useThree();
  const overviewZoom = (fitOverview ? Math.min(size.width / 29, size.height / 25, 34) : Math.min(28, size.width / 28)) / worldScale;
  const baseZoom = overviewZoom * (worldScale > 1 ? 2 : 1);
  const minZoom = overviewZoom * 15 / 28;
  const maxZoom = overviewZoom * 65 / 28 * worldScale;
  useEffect(() => {
    camera.zoom = baseZoom;
    camera.updateProjectionMatrix();
    invalidate();
  }, [baseZoom, camera, invalidate]);
  useEffect(() => {
    const controls = ref.current;
    if (!controls || !command) return;
    const { action } = command;
    if (action === "reset" || action === "play") { camera.position.set(23 * worldScale, 23 * worldScale, 23 * worldScale); controls.target.set(0, 0, 0); if ("zoom" in camera) camera.zoom = baseZoom; }
    else if (action === "home") { camera.position.set(30 * worldScale, 19 * worldScale, 30 * worldScale); controls.target.set(-0.5 * worldScale, 0, 0.8 * worldScale); if ("zoom" in camera) camera.zoom = baseZoom * 0.92; }
    else if (action === "zoom-in" || action === "zoom-out") { if ("zoom" in camera) camera.zoom = Math.max(minZoom, Math.min(maxZoom, Number(camera.zoom) * (action === "zoom-in" ? 1.15 : 1 / 1.15))); }
    else if (action === "rotate") { camera.position.sub(controls.target).applyAxisAngle(new Vector3(0, 1, 0), Math.PI / 4).add(controls.target); }
    else if (action.startsWith("focus-")) {
      const target = action === "focus-meadow" ? new Vector3(-5.5, 0, 1) : action === "focus-orchard" ? new Vector3(5.5, 0, 1) : new Vector3(3, 0, -4);
      camera.position.add(target.clone().sub(controls.target)); controls.target.copy(target);
    } else { const shift = new Vector3(action === "left" ? -1 : action === "right" ? 1 : 0, 0, action === "up" ? -1 : action === "down" ? 1 : 0); controls.target.add(shift); camera.position.add(shift); }
    camera.updateProjectionMatrix(); controls.update(); invalidate();
  }, [command, camera, invalidate, baseZoom, minZoom, maxZoom, worldScale]);
  return <OrbitControls enabled={enabled} ref={ref} makeDefault enableDamping={false} minZoom={minZoom} maxZoom={maxZoom} minPolarAngle={0.4} maxPolarAngle={1.15} screenSpacePanning={false} mouseButtons={{ LEFT: worldScale > 1 ? MOUSE.ROTATE : undefined, MIDDLE: MOUSE.PAN, RIGHT: MOUSE.ROTATE }} touches={{ ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_ROTATE }} onChange={() => {
    const controls = ref.current;
    if (!controls) return;
    const x = Math.max(-5 * worldScale, Math.min(5 * worldScale, controls.target.x));
    const z = Math.max(-5 * worldScale, Math.min(5 * worldScale, controls.target.z));
    camera.position.x += x - controls.target.x;
    camera.position.y -= controls.target.y;
    camera.position.z += z - controls.target.z;
    controls.target.set(x, 0, z);
  }} />;
}
