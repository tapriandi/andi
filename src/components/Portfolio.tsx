"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CameraCommand } from "./world/Camera";
import type { NavigationInput } from "./world/Avatar";
import { DESTINATIONS } from "./world/portfolio-world";
import { portfolio, sectionAvailable } from "../data/portfolio";
import PortfolioSection from "./portfolio/PortfolioSection";
import type { DestinationId } from "../lib/navigation";

const PortfolioCanvas = dynamic(() => import("./world/PortfolioCanvas"), { ssr: false, loading: () => <div className="canvas-fallback" role="status">Preparing the island… <a href="/portfolio">Read Classic Portfolio</a></div> });
const TOOLS = [["zoom-in", "+", "Zoom in"], ["zoom-out", "−", "Zoom out"], ["rotate", "↻", "Rotate camera"], ["reset", "⌂", "Reset camera"], ["left", "←", "Pan left"], ["up", "↑", "Pan up"], ["down", "↓", "Pan down"], ["right", "→", "Pan right"]] as const;
const MOVEMENT = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);

export default function Portfolio() {
  const [command, setCommand] = useState<CameraCommand | null>(null);
  const [near, setNear] = useState<DestinationId | null>(null);
  const [selected, setSelected] = useState<DestinationId | null>(null);
  const [hint, setHint] = useState("");
  const input = useRef<NavigationInput>({ keys: new Set(), paused: false });
  const world = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const destination = DESTINATIONS.find(d => d.id === selected);

  const open = useCallback((id: DestinationId) => {
    if (!sectionAvailable(id)) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    input.current.keys.clear();
    input.current.paused = true;
    setSelected(id);
  }, []);

  const close = () => {
    dialog.current?.close();
    setSelected(null);
    input.current.paused = false;
    input.current.keys.clear();
    returnFocus.current?.focus();
  };

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  useEffect(() => {
    const clear = () => input.current.keys.clear();
    const down = (e: KeyboardEvent) => {
      const inWorld = document.activeElement === world.current || !!world.current?.contains(document.activeElement);
      if (input.current.paused || document.hidden || !inWorld || (document.activeElement instanceof HTMLElement && document.activeElement.matches("button, input, textarea, select, a, [contenteditable]"))) return;
      const key = e.key.toLowerCase();
      if (MOVEMENT.has(key)) {
        e.preventDefault();
        input.current.keys.add(key);
      }
      if ((key === "e" || key === "enter") && !e.repeat && near) {
        e.preventDefault();
        open(near);
      }
    };
    const up = (e: KeyboardEvent) => input.current.keys.delete(e.key.toLowerCase());
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
    };
  }, [near, open]);

  return <main className="portfolio portfolio-explore">
    <header className="portfolio-header explore-header">
      <div><p className="eyebrow">A SMALL WORLD OF IDEAS</p><h1>{portfolio.profile.name.toUpperCase()}<span className="title-dot">.</span></h1><p className="portfolio-headline">{portfolio.profile.headline}</p></div>
      <nav className="explore-nav" aria-label="Portfolio modes and destinations">
        <details className="destination-menu">
          <summary>Destinations</summary>
          <div className="destination-menu-list">{DESTINATIONS.filter(d => d.active && sectionAvailable(d.id)).map(d => <button key={d.id} type="button" aria-label={d.label} onClick={() => open(d.id)}><span>{d.label}</span><small>{d.building}</small></button>)}</div>
        </details>
        <a href="/portfolio">Classic</a>
        <a href="/">Home</a>
      </nav>
    </header>
    <section className="portfolio-stage" aria-label="3D portfolio island preview" aria-describedby="island-help">
      <div className="portfolio-intro"><span className="tiny-label">AN ISLAND, FIVE DESTINATIONS</span><h2>A little world.<br />A different perspective.</h2><p>House, workshop, exhibition, office and lighthouse. One connected landscape.</p></div>
      <div ref={world} className="portfolio-world" tabIndex={0} role="group" aria-label="Island movement area" onPointerDown={() => world.current?.focus()} onBlur={() => input.current.keys.clear()}><PortfolioCanvas command={command} input={input} onNearby={id => { setNear(id); setHint(""); }} onSelect={id => { if (id === near) open(id); else setSelectedHint(id); }} /></div>
      <div className="portfolio-camera" role="group" aria-label="Camera controls">{TOOLS.map(([action, symbol, label]) => <button key={action} type="button" aria-label={label} title={label} onClick={() => setCommand(c => ({ serial: (c?.serial ?? 0) + 1, action }))}>{symbol}</button>)}</div>
      <p id="island-help" className="portfolio-help">Focus island, then WASD / arrows to walk · E / Enter to interact · Drag to rotate · Middle drag to pan · Scroll to zoom.</p>
      <div className="movement-controls" role="group" aria-label="Walking controls">{([['w', '↑', 'Walk forward'], ['a', '←', 'Walk left'], ['s', '↓', 'Walk backward'], ['d', '→', 'Walk right']] as const).map(([key, symbol, label]) => <button key={key} aria-label={label} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); input.current.keys.add(key); }} onPointerUp={() => input.current.keys.delete(key)} onPointerCancel={() => input.current.keys.delete(key)} onLostPointerCapture={() => input.current.keys.delete(key)} onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); input.current.keys.add(key); } }} onKeyUp={() => input.current.keys.delete(key)} onBlur={() => input.current.keys.delete(key)}>{symbol}</button>)}<button disabled={!near} onClick={() => near && open(near)}>Interact{near ? ` · ${DESTINATIONS.find(d => d.id === near)?.label}` : " · walk closer"}</button></div>
      <p className="navigation-status" role="status">{hint || (near ? `Near ${DESTINATIONS.find(d => d.id === near)?.building}. Press E or Interact.` : "Follow the paths to a destination, or choose one from Destinations.")}</p>
    </section>
    <dialog ref={dialog} aria-labelledby="destination-title" onKeyDown={e => {
      if (e.key !== "Tab") return;
      const controls = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], summary, input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex="0"]')).filter(element => element.getClientRects().length > 0);
      const target = e.shiftKey ? controls.at(-1) : controls[0];
      if (document.activeElement === (e.shiftKey ? controls[0] : controls.at(-1))) {
        e.preventDefault();
        target?.focus();
      }
    }} onCancel={e => { e.preventDefault(); close(); }} onClose={() => { if (selected) close(); }}><div className="content-panel-header"><div><span className="tiny-label">{destination?.building}</span><h2 id="destination-title">{destination?.label}</h2></div><button autoFocus onClick={close}>Close destination</button></div>{selected && <PortfolioSection id={selected} />}</dialog>
    <footer className="portfolio-footer"><span>BUILT AS A WORLD, NOT A WALL OF TEXT.</span><span>Procedural geometry · Explore and Classic share one verified content source.</span></footer>
  </main>;

  function setSelectedHint(id: DestinationId) {
    const label = DESTINATIONS.find(d => d.id === id)?.building;
    setHint(`${label}: walk closer to interact, or use Destinations.`);
  }
}
