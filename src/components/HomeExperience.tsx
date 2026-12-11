"use client";

import Link from "next/link";
import { useWorld } from "./WorldShell";

export default function HomeExperience() {
  const { mode, enter } = useWorld();
  const busy = mode === "loading" || mode === "transitioning";
  return <main className="home-experience">
    <header className="home-header"><strong>FARM ISLAND</strong><nav aria-label="Primary navigation"><span aria-current="page">Home</span><Link href="/clasic">Classic</Link></nav></header>
    <section className="home-hero" aria-labelledby="home-title">
      <p className="eyebrow">A COZY INTERACTIVE WORLD</p>
      <h1 id="home-title">Your Little World<br /><em>of Adventure</em></h1>
      <p>Explore, grow, discover, and create your own story.</p>
      <div className="home-actions">
        <button className="primary" disabled={busy} aria-busy={busy} onClick={enter}>{mode === "loading" ? "LOADING ISLAND…" : mode === "transitioning" ? "ENTERING…" : "PLAY NOW"}</button>
        <Link className="home-secondary" href="/clasic">VIEW PORTFOLIO</Link>
      </div>
    </section>
    <p className="home-scroll" aria-hidden="true">EXPLORE THE ISLAND</p>
  </main>;
}
