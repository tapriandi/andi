"use client";

import { Component, useCallback, useEffect, useState, type ReactNode, type MutableRefObject } from "react";
import { portfolio } from "../../data/portfolio";
import Avatar, { type NavigationInput } from "./Avatar";
import type { DestinationId } from "../../lib/navigation";
import { Canvas, useThree } from "@react-three/fiber";
import Camera, { type CameraCommand } from "./Camera";
import PortfolioIsland from "./PortfolioIsland";
import { WORLD_SCALE } from "./portfolio-world";

function Fallback() {
  return <div className="canvas-fallback" role="status"><strong>3D view unavailable.</strong><p>{portfolio.profile.name} — {portfolio.profile.headline}.</p><p>Portfolio sections remain accessible through Destinations, or <a href="/portfolio">read Classic Portfolio without 3D</a>.</p><button onClick={() => window.location.reload()}>Reload 3D view</button></div>;
}
class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Fallback /> : this.props.children; }
}
function ContextGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree(s => s.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => { event.preventDefault(); onLost(); };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.dataset.ready = "true";
    return () => { canvas.removeEventListener("webglcontextlost", lost); delete canvas.dataset.ready; };
  }, [gl, onLost]);
  return null;
}
export default function PortfolioCanvas({ command, input, onNearby, onSelect }: { command: CameraCommand | null; input: MutableRefObject<NavigationInput>; onNearby: (id: DestinationId | null) => void; onSelect: (id: DestinationId) => void }) {
  const [lost, setLost] = useState(false);
  const handleLost = useCallback(() => setLost(true), []);
  if (lost) return <Fallback />;
  return <CanvasBoundary><Canvas orthographic camera={{ position: [23 * WORLD_SCALE, 23 * WORLD_SCALE, 23 * WORLD_SCALE], zoom: 28, near: 0.1, far: 200 }} shadows dpr={[1, 1.5]} frameloop="demand" onContextMenu={e => e.preventDefault()} fallback={null}><ambientLight intensity={0.9} /><hemisphereLight args={["#fff3d8", "#9caa90", 1.5]} /><directionalLight position={[-30, 60, 30]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} shadow-camera-far={150} shadow-normalBias={0.04} /><group onPointerOver={e => { if (e.object.parent?.userData.destinationId) e.nativeEvent.target instanceof HTMLCanvasElement && (e.nativeEvent.target.style.cursor = "pointer"); }} onPointerOut={e => { if (e.nativeEvent.target instanceof HTMLCanvasElement) e.nativeEvent.target.style.cursor = ""; }} onClick={e => { if (e.delta > 5) return; const hit = e.intersections.find(i => i.object.parent?.userData.destinationId); const id = hit?.object.parent?.userData.destinationId as DestinationId | undefined; if (id) { e.stopPropagation(); onSelect(id); } }}><PortfolioIsland /></group><Avatar input={input} onNearby={onNearby} /><Camera command={command} fitOverview worldScale={WORLD_SCALE} /><ContextGuard onLost={handleLost} /></Canvas></CanvasBoundary>;
}
