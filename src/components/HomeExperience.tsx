"use client";

import Link from "next/link";
import { useWorld } from "./WorldShell";

export default function HomeExperience() {
  const { mode, enter } = useWorld();
  const busy = mode === "loading" || mode === "transitioning";
  return <main className="home-experience">
    <header className="home-header">
      <strong><span aria-hidden="true">🌱</span> FARM ISLAND</strong>
      <nav aria-label="Primary navigation"><span aria-current="page">Island Map</span><Link href="/clasic">Portfolio</Link></nav>
    </header>
    <section className="home-hero" aria-labelledby="home-title">
      <p className="eyebrow">COZY FARMING ADVENTURE</p>
      <h1 id="home-title">Grow your<br /><em>island story.</em></h1>
      <p>Start in the vegetable garden, harvest your first crops, and open the paths to every corner of the island.</p>
    </section>
    <div className="home-actions">
      <button className="primary" disabled={busy} aria-busy={busy} onClick={enter}>{mode === "loading" ? "LOADING ISLAND…" : mode === "transitioning" ? "ENTERING…" : "PLAY NOW"}</button>
      <span className="home-scroll" aria-hidden="true">DRAG TO EXPLORE · SCROLL TO ZOOM</span>
    </div>
  </main>;
}
