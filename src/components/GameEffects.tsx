"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "../store/game";

export default function GameEffects() {
  const effect = useGame(state => state.effect);
  const clearEffect = useGame(state => state.clearEffect);
  const [muted, setMuted] = useState(true);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!effect) return;
    const timer = window.setTimeout(() => clearEffect(effect.id), 2200);
    if (!muted) {
      const Context = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Context) {
        const context = audio.current ??= new Context();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const now = context.currentTime;
        oscillator.type = effect.kind === "water" ? "sine" : "triangle";
        oscillator.frequency.setValueAtTime(effect.kind === "harvest" ? 660 : effect.kind === "unlockZone" ? 520 : 380, now);
        gain.gain.setValueAtTime(0.0001, now); gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        oscillator.connect(gain).connect(context.destination); oscillator.start(now); oscillator.stop(now + 0.18);
      }
    }
    return () => window.clearTimeout(timer);
  }, [clearEffect, effect, muted]);
  useEffect(() => () => { void audio.current?.close(); }, []);
  return <><button type="button" className="sound-toggle" aria-pressed={!muted} onClick={() => setMuted(value => !value)}>{muted ? "Sound off" : "Sound on"}</button>{effect && <div className={`reward-toast effect-${effect.kind}`} aria-live="polite"><strong>{effect.kind === "harvest" ? "+ XP" : effect.kind === "water" ? "Watered" : effect.kind === "unlockZone" ? "New zone" : "Progress"}</strong><span>{effect.label}</span></div>}</>;
}
