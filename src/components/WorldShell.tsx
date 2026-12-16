"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import type { FarmNavigationInput } from "./world/FarmAvatar";
import type { FarmObjectId } from "../game/navigation";
import { useGame } from "../store/game";
import type { CameraCommand } from "./world/Camera";

const GameCanvas = dynamic(() => import("./world/GameCanvas"), { ssr: false, loading: () => <div className="canvas-fallback">Preparing your island…</div> });
type WorldSession = { now: number; mode: "loading" | "home" | "transitioning" | "exploring" | "paused"; nearby: FarmObjectId | null; input: MutableRefObject<FarmNavigationInput>; camera: (action: CameraCommand["action"]) => void; enter: () => boolean; pause: () => void; resume: () => void };
const WorldContext = createContext<WorldSession | null>(null);
export function useWorld() {
  const session = useContext(WorldContext);
  if (!session) throw new Error("World session requires WorldShell.");
  return session;
}

export default function WorldShell({ children }: { children: ReactNode }) {
  const exploring = usePathname() === "/explore";
  const router = useRouter();
  const [available, setAvailable] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0);
  const [command, setCommand] = useState<CameraCommand | null>(null);
  const [nearby, setNearby] = useState<FarmObjectId | null>(null);
  const input = useRef<FarmNavigationInput>({ keys: new Set(), paused: true, sprint: false, locomotion: "idle" });
  const transitionTimer = useRef<number | null>(null);
  const hydrate = useGame(s => s.hydrate);
  useEffect(() => {
    hydrate();
    const sync = () => { if (!document.hidden) setNow(Date.now()); };
    sync();
    const timer = window.setInterval(sync, 500);
    document.addEventListener("visibilitychange", sync);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [hydrate]);
  useEffect(() => {
    if (!available) return;
    input.current.paused = !exploring;
    if (!exploring) { input.current.keys.clear(); setPaused(false); }
    setCommand(c => ({ serial: (c?.serial ?? 0) + 1, action: exploring ? "play" : "home" }));
    setTransitioning(false);
  }, [available, exploring]);
  useEffect(() => {
    const clear = () => { input.current.keys.clear(); input.current.sprint = false; input.current.locomotion = "idle"; };
    const down = (event: KeyboardEvent) => {
      if (exploring && event.key === "Escape" && !event.repeat && !useGame.getState().selected) { event.preventDefault(); setPaused(value => !value); return; }
      if (!exploring || input.current.paused || document.hidden || (document.activeElement instanceof HTMLElement && document.activeElement.matches("button, input, textarea, select, a, [contenteditable]"))) return;
      const key = event.key.toLowerCase();
      if (key === "shift") { input.current.sprint = true; return; }
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) { event.preventDefault(); input.current.keys.add(key); }
    };
    const up = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      input.current.keys.delete(key);
      if (key === "shift") input.current.sprint = false;
    };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", clear); document.addEventListener("visibilitychange", clear);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", clear); document.removeEventListener("visibilitychange", clear); };
  }, [exploring]);
  useEffect(() => {
    input.current.paused = !exploring || paused;
    if (paused) { input.current.keys.clear(); input.current.sprint = false; input.current.locomotion = "idle"; }
  }, [exploring, paused]);
  useEffect(() => () => { if (transitionTimer.current) window.clearTimeout(transitionTimer.current); }, []);
  const enter = useCallback(() => {
    if (!available || exploring || transitioning) return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPaused(false);
    setTransitioning(true);
    setCommand(c => ({ serial: (c?.serial ?? 0) + 1, action: "play" }));
    transitionTimer.current = window.setTimeout(() => router.push("/explore"), reduced ? 0 : 700);
    return true;
  }, [available, exploring, router, transitioning]);
  const pause = useCallback(() => { if (exploring) setPaused(true); }, [exploring]);
  const resume = useCallback(() => setPaused(false), []);
  const mode = !available ? "loading" : transitioning ? "transitioning" : exploring ? paused ? "paused" : "exploring" : "home";
  // ponytail: settings and leaderboard stay absent until working systems exist.
  return <WorldContext.Provider value={{ now, mode, nearby, input, enter, pause, resume, camera: action => setCommand(c => ({ serial: (c?.serial ?? 0) + 1, action })) }}>
    <div className={`world-session ${exploring ? "session-exploring" : "session-home"} ${transitioning ? "is-entering" : ""}`} data-experience={mode}>
      <div className="world session-world" aria-label="Interactive 3D portfolio island" inert={!exploring}>
        <GameCanvas now={now} command={command} interactive={mode === "exploring"} onAvailable={setAvailable} input={input} onNearby={setNearby} />
      </div>
      {children}
    </div>
  </WorldContext.Provider>;
}
