"use client";

import { Component, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import Island from "./Island";
import Camera, { type CameraCommand } from "./Camera";
import { useGame } from "../../store/game";
import FarmAvatar, { type FarmNavigationInput } from "./FarmAvatar";
import type { FarmObjectId } from "../../game/navigation";
import type { MutableRefObject } from "react";

class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="canvas-fallback" role="alert">3D view unavailable. All farming actions remain available in the controls below.</div> : this.props.children; }
}
export default function GameCanvas({ now, command, interactive = true, onAvailable, input, onNearby }: { now: number; command: CameraCommand | null; interactive?: boolean; onAvailable?: (ready: boolean) => void; input?: MutableRefObject<FarmNavigationInput>; onNearby?: (id: FarmObjectId | null) => void }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  const select = useGame(s => s.select);
  useEffect(() => { const probe = document.createElement("canvas"); const gl = probe.getContext("webgl2"); setSupported(!!gl); gl?.getExtension("WEBGL_lose_context")?.loseContext(); }, []);
  useEffect(() => { if (supported === false || lost) onAvailable?.(true); }, [supported, lost, onAvailable]);
  if (supported === null) return <div className="canvas-fallback">Preparing your island…</div>;
  if (!supported || lost) return <div className="canvas-fallback" role="status">3D view unavailable. Use the plot list and farming controls to play. Reload to retry.</div>;
  return <CanvasBoundary><Canvas orthographic camera={{ position: [23, 23, 23], zoom: 28, near: 0.1, far: 200 }} shadows dpr={[1, 1.5]} frameloop="demand" onContextMenu={e => e.preventDefault()} onPointerMissed={e => { if (interactive && e.type === "click") select(null); }} onCreated={({ gl }) => { onAvailable?.(true); gl.domElement.addEventListener("webglcontextlost", e => { e.preventDefault(); setLost(true); }, { once: true }); }}>
    <color attach="background" args={["#c5dcd7"]} />
    <ambientLight intensity={1.1} />
    <hemisphereLight args={["#fff7da", "#9daf97", 1.4]} />
    <directionalLight position={[-10, 20, 10]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-16} shadow-normalBias={0.04} />
    <Island now={now} />
    {input && onNearby && <FarmAvatar input={input} onNearby={onNearby} />}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5.2, 0]} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#b2cfcb" roughness={1} /></mesh>
    <Camera command={command} enabled={interactive} />
  </Canvas></CanvasBoundary>;
}
