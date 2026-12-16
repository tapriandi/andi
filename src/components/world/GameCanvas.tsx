"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import UnifiedIsland from "./UnifiedIsland";
import Camera, { type CameraCommand } from "./Camera";
import { useGame } from "../../store/game";
import FarmAvatar, { type FarmNavigationInput } from "./FarmAvatar";
import type { FarmObjectId } from "../../game/navigation";
import type { MutableRefObject } from "react";
import { Vector3 } from "three";

class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="canvas-fallback" role="alert">3D view unavailable. All farming actions remain available in the controls below.</div> : this.props.children; }
}
export default function GameCanvas({ now, command, interactive = true, onAvailable, input, onNearby }: { now: number; command: CameraCommand | null; interactive?: boolean; onAvailable?: (ready: boolean) => void; input?: MutableRefObject<FarmNavigationInput>; onNearby?: (id: FarmObjectId | null) => void }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  const playerPosition = useRef(new Vector3(-0.5, 0.2, 8));
  const select = useGame(s => s.select);
  useEffect(() => { const probe = document.createElement("canvas"); const gl = probe.getContext("webgl2"); setSupported(!!gl); gl?.getExtension("WEBGL_lose_context")?.loseContext(); }, []);
  useEffect(() => { if (supported === false || lost) onAvailable?.(true); }, [supported, lost, onAvailable]);
  if (supported === null) return <div className="canvas-fallback">Preparing your island…</div>;
  if (!supported || lost) return <div className="canvas-fallback" role="status">3D view unavailable. Use the plot list and farming controls to play. Reload to retry.</div>;
  return <CanvasBoundary><Canvas camera={{ position: [38, 44, 48], fov: 42, near: 0.1, far: 240 }} shadows dpr={[1, 1.5]} frameloop="demand" onContextMenu={e => e.preventDefault()} onPointerMissed={e => { if (interactive && e.type === "click") select(null); }} onCreated={({ gl }) => { gl.domElement.dataset.ready = "true"; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true; onAvailable?.(true); gl.domElement.addEventListener("webglcontextlost", e => { e.preventDefault(); setLost(true); }, { once: true }); }}>
    <color attach="background" args={["#25c8c8"]} />
    <fog attach="fog" args={["#8ce3dc", 75, 145]} />
    <ambientLight intensity={1.25} />
    <hemisphereLight args={["#fff8ce", "#3a9f87", 1.65]} />
    <directionalLight position={[-14, 24, 12]} intensity={2.7} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-42} shadow-camera-right={42} shadow-camera-top={42} shadow-camera-bottom={-42} shadow-normalBias={0.04} />
    <UnifiedIsland now={now} />
    {input && onNearby && <FarmAvatar input={input} onNearby={onNearby} position={playerPosition} />}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.85, 0]} receiveShadow><planeGeometry args={[240, 240, 24, 24]} /><meshStandardMaterial color="#20bfc4" roughness={0.28} metalness={0.03} /></mesh>
    <Camera command={command} enabled={interactive} follow={interactive ? playerPosition : undefined} />
  </Canvas></CanvasBoundary>;
}
