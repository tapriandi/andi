"use client";

import Link from "next/link";
import { useWorld } from "./WorldShell";
import { useEffect, useRef, useState } from "react";
import { CROPS, CROP_IDS, ZONES, BUILDING_UPGRADES, ACHIEVEMENTS, LEVEL_THRESHOLDS, dailyQuests, cropProgress, cropState, type BuildingId, type CropId, type UnlockableZoneId } from "../game/farming";
import { useGame } from "../store/game";
import GameEffects from "./GameEffects";

export default function Game() {
  const { data, ready, selected, select, dispatch, reset, message, saveBlocked } = useGame();
  const { now, camera, nearby, input, mode, pause, resume } = useWorld();
  const [seed, setSeed] = useState<CropId>("carrot");
  const [confirmReset, setConfirmReset] = useState(false);
  const [farmOpen, setFarmOpen] = useState(false);
  const list = useRef<HTMLButtonElement>(null);
  const pauseButton = useRef<HTMLButtonElement>(null);
  const resumeButton = useRef<HTMLButtonElement>(null);
  const previousMode = useRef(mode);
  const move = (key: "w" | "a" | "s" | "d", active: boolean) => active ? input.current.keys.add(key) : input.current.keys.delete(key);
  const sprint = (active: boolean) => { input.current.sprint = active; };
  const interact = () => { if (nearby) select(nearby); };
  useEffect(() => {
    if (mode === "paused") resumeButton.current?.focus();
    else if (previousMode.current === "paused") pauseButton.current?.focus();
    previousMode.current = mode;
  }, [mode]);
  useEffect(() => { const key = (e: KeyboardEvent) => {
    if (e.key === "Escape" && mode === "exploring" && selected) { e.preventDefault(); const index = data.plots.findIndex(item => item.id === selected); select(null); requestAnimationFrame(() => (index >= 0 ? document.querySelectorAll<HTMLButtonElement>(".plot-list button")[index] : null)?.focus()); return; }
    if (e.key.toLowerCase() === "e" && !e.repeat && mode === "exploring" && nearby && !(document.activeElement instanceof HTMLElement && document.activeElement.matches("button, input, textarea, select, a, [contenteditable]"))) { e.preventDefault(); select(nearby); }
  }; window.addEventListener("keydown", key, true); return () => window.removeEventListener("keydown", key, true); }, [data.plots, mode, nearby, select, selected]);
  const closePause = () => { resume(); requestAnimationFrame(() => pauseButton.current?.focus()); };
  const plot = data.plots.find(p => p.id === selected);
  const state = plot ? cropState(plot, now) : null;
  const total = Object.values(data.harvest).reduce((a, b) => a + b, 0);
  const ripe = data.plots.filter(p => cropState(p, now) === "mature").length;
  const planted = data.plots.filter(p => p.crop).length;
  const quests = dailyQuests(data.progression, now);
  const nextThreshold = LEVEL_THRESHOLDS[data.progression.level] ?? LEVEL_THRESHOLDS.at(-1)!;
  const progressToNext = data.progression.level >= LEVEL_THRESHOLDS.length ? 1 : (data.progression.xp - LEVEL_THRESHOLDS[data.progression.level - 1]) / (nextThreshold - LEVEL_THRESHOLDS[data.progression.level - 1]);
  const unlockedZones = data.progression.unlockedZones;
  const nextUpgrade = (building: BuildingId) => BUILDING_UPGRADES[building].find(upgrade => upgrade.level > data.progression.buildingLevels[building]);
  return <main className="game"><GameEffects />
    <header className="game-header"><div className="player-card"><span className="player-avatar" aria-hidden="true">🧑‍🌾</span><span><strong>Farmer</strong><small>Level {data.progression.level}</small><progress aria-label="Player XP" max={1} value={progressToNext} /></span></div><div className="farm-header-tools"><div className="wallet" aria-label={`${data.coins} coins`}><span aria-hidden="true" className="coin">●</span><strong>{data.coins}</strong></div><button ref={pauseButton} type="button" className="icon-button" aria-label="Pause" title="Pause" aria-haspopup="dialog" aria-expanded={mode === "paused"} onClick={pause}>Ⅱ</button></div></header>
    <div className="gameplay-controls" aria-label="Movement and interaction controls"><div className="movement-pad" role="group" aria-label="Character movement">{([['w','↑','Walk forward'],['a','←','Walk left'],['s','↓','Walk backward'],['d','→','Walk right']] as const).map(([key,label,name]) => <button key={key} aria-label={name} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(key, true); }} onPointerUp={() => move(key, false)} onPointerCancel={() => move(key, false)} onLostPointerCapture={() => move(key, false)}>{label}</button>)}</div><button className="farm-shortcut" aria-label="Open farm tools" title="Farm tools" onClick={() => setFarmOpen(true)}>♜</button><button className="sprint-button" aria-label="Sprint" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); sprint(true); }} onPointerUp={() => sprint(false)} onPointerCancel={() => sprint(false)} onLostPointerCapture={() => sprint(false)}>⇧</button><button className="interact-button" aria-label={nearby ? `Interact with ${nearby.startsWith("plot") ? `Plot ${Number(nearby.at(-1))}` : nearby}` : "No interaction nearby"} title={nearby ? "Interact" : "Walk closer"} disabled={!nearby} onClick={interact}>◎</button></div>
    <p className="proximity-status">{nearby ? `E · ${nearby.startsWith("plot") ? `Plot ${Number(nearby.at(-1))}` : nearby}` : "Drag camera · scroll zoom"}</p>
    <nav className="farm-hotbar" aria-label="Farming hotbar">
      <button aria-label="Hoe" title="Hoe" disabled>⌁</button>
      <button aria-label="Watering can" title="Watering can" disabled>♒</button>
      {CROP_IDS.map(id => <button key={id} className={seed === id ? "active" : ""} aria-label={`${CROPS[id].name} seeds: ${data.seeds[id]}`} title={`${CROPS[id].name} · ${data.seeds[id]}`} aria-pressed={seed === id} onClick={() => setSeed(id)}><span className={`seed-art ${id}`} style={{ "--crop": CROPS[id].color } as React.CSSProperties} aria-hidden="true" /><small>{data.seeds[id]}</small></button>)}
      <button aria-label={`Harvest basket: ${total}`} title={`Harvest basket · ${total}`} onClick={() => { select("storage"); setFarmOpen(true); }}>▣<small>{total}</small></button>
    </nav>
    <section className={`farm-dock ${farmOpen || selected ? "is-open" : "is-compact"}`} aria-label="Farming controls" aria-busy={!ready} hidden={!farmOpen && !selected}>
      <div className="dock-heading"><div><span className="tiny-label">MAKE SOMETHING GROW</span><h2>{plot ? `Garden plot ${data.plots.indexOf(plot) + 1}` : selected === "farmhouse" ? "Home, sweet home" : selected === "storage" ? "Your harvest cupboard" : "Farm activity"}</h2></div><div className="dock-heading-actions"><span className="stored-count">{total} harvested</span><button type="button" className="dock-toggle" aria-expanded={farmOpen || !!selected} onClick={() => { if (farmOpen || selected) { setFarmOpen(false); select(null); } else setFarmOpen(true); }}>{farmOpen || selected ? "Close" : "Open farm"}</button></div></div>
      <div className="farm-dock-body">
      <div className="plot-list" role="group" aria-label="Select a farm object">{data.plots.map((p, i) => <button className={p.crop && cropState(p, now) === "mature" ? "plot-ready" : undefined} ref={i === 0 ? list : undefined} key={p.id} aria-pressed={selected === p.id} onClick={() => { select(p.id); setFarmOpen(true); }}><span className="plot-symbol" aria-hidden="true">▦</span><span>Plot {i + 1}<small>{p.crop ? `${CROPS[p.crop].name} · ${cropState(p, now)}` : "Empty soil"}</small></span></button>)}<button className="building-select" aria-pressed={selected === "farmhouse"} onClick={() => { select("farmhouse"); setFarmOpen(true); }}>Farmhouse</button><button className="building-select" aria-pressed={selected === "storage"} onClick={() => { select("storage"); setFarmOpen(true); }}>Storage</button></div>
      {selected === "storage" ? <div className="storage-list">{CROP_IDS.map(id => <div className="market-item" key={id}><span className={`seed-art ${id}`} style={{ "--crop": CROPS[id].color } as React.CSSProperties} aria-hidden="true" /><p>{CROPS[id].name}<strong>{data.harvest[id]}</strong></p><button disabled={!ready || data.harvest[id] < 1} onClick={() => dispatch({ type: "sell", crop: id })}>Sell {CROPS[id].name.toLowerCase()} · {CROPS[id].sellPrice}</button></div>)}<small>Sell one crop at a time. Coins buy seeds for your next harvest.</small></div> : selected === "farmhouse" ? <p className="home-note">A quiet place to call home. Your garden saves after each action{saveBlocked ? " — saving is unavailable in this session." : ". Come back anytime; crops keep growing."}</p> : <>
        <details className="progression-details">
        <summary>Island progress · Level {data.progression.level} · {data.progression.xp} XP</summary>
        <div className="progression-content">
          <section aria-labelledby="level-title">
            <h3 id="level-title">Level {data.progression.level}</h3>
            <p>{data.progression.level >= LEVEL_THRESHOLDS.length ? "Maximum level reached." : `${nextThreshold - data.progression.xp} XP to level ${data.progression.level + 1}.`}</p>
            <progress aria-label="Progress to next level" max={1} value={progressToNext} />
          </section>
          <section aria-labelledby="quests-title">
            <h3 id="quests-title">Daily quests</h3>
            <ul className="quest-list">{quests.map(quest => <li key={quest.id}><span>{quest.label}<small>{quest.progress}/{quest.target} · +{quest.rewardXp} XP · +{quest.rewardCoins} coins</small></span><strong>{quest.completed ? "Complete" : "In progress"}</strong></li>)}</ul>
          </section>
          <section aria-labelledby="zones-title">
            <h3 id="zones-title">Island zones</h3>
            <ul className="progression-list">{Object.entries(ZONES).filter(([id]) => id !== "homestead").map(([id, zone]) => {
              const zoneId = id as UnlockableZoneId;
              const unlocked = unlockedZones.includes(zoneId);
              const canUnlock = data.progression.level >= zone.unlockLevel && data.coins >= zone.cost;
              return <li key={id}><span>{zone.name}<small>{zone.description} · Level {zone.unlockLevel} · {zone.cost} coins</small></span><button disabled={!ready || unlocked || !canUnlock} onClick={() => { dispatch({ type: "unlockZone", zone: zoneId }); camera(`focus-${zoneId}`); }}>{unlocked ? "Unlocked" : "Unlock"}</button></li>;
            })}</ul>
          </section>
          <section aria-labelledby="buildings-title">
            <h3 id="buildings-title">Building upgrades</h3>
            <ul className="progression-list">{(["farmhouse", "storage"] as const).map(building => {
              const upgrade = nextUpgrade(building);
              const level = data.progression.buildingLevels[building];
              const canUpgrade = !!upgrade && data.progression.level >= upgrade.requiredLevel && data.coins >= upgrade.cost;
              return <li key={building}><span>{building === "farmhouse" ? "Farmhouse" : "Storage barn"}<small>Level {level}{upgrade ? ` · Next: Level ${upgrade.level}, player level ${upgrade.requiredLevel}, ${upgrade.cost} coins` : " · Fully upgraded"}</small></span>{upgrade && <button disabled={!ready || !canUpgrade} onClick={() => dispatch({ type: "upgradeBuilding", building })}>Upgrade · {upgrade.cost}</button>}</li>;
            })}</ul>
          </section>
          <section aria-labelledby="achievements-title">
            <h3 id="achievements-title">Achievements · {data.progression.achievements.length}/{Object.keys(ACHIEVEMENTS).length}</h3>
            <ul className="achievement-list">{Object.values(ACHIEVEMENTS).map(achievement => <li key={achievement.id} data-earned={data.progression.achievements.includes(achievement.id)}><strong>{achievement.name}</strong><small>{achievement.description}</small></li>)}</ul>
          </section>
        </div>
      </details>
      <div className="seed-list" role="group" aria-label="Choose a crop">{CROP_IDS.map(id => <button key={id} className={seed === id ? "seed active" : "seed"} aria-pressed={seed === id} onClick={() => setSeed(id)}><span className={`seed-art ${id}`} style={{ "--crop": CROPS[id].color } as React.CSSProperties} aria-hidden="true" /><span>{CROPS[id].name}<small>{CROPS[id].growthSeconds}s · {CROPS[id].seedCost} coins</small></span><span className="seed-count">{data.seeds[id]}</span></button>)}</div>
        <div className="action-row"><div className="crop-summary">{plot?.crop ? <><strong>{CROPS[plot.crop].name} · {state}</strong><progress aria-label="Crop growth" max={1} value={cropProgress(plot, now)} /><small>{state === "mature" ? "Ready for your basket" : `${Math.ceil(Math.max(0, CROPS[plot.crop].growthSeconds * (plot.watered ? 0.8 : 1) - (now - (plot.plantedAt ?? now)) / 1000))}s remaining${plot.watered ? " · watered" : ""}`}</small></> : <><strong>{CROPS[seed].name} seeds</strong><small>{plot ? "Buy a seed, then tuck it into the soil." : "Choose a plot on the island or in the list."}</small></>}</div><div className="action-buttons">{!plot?.crop ? <><button disabled={!ready || data.coins < CROPS[seed].seedCost} onClick={() => dispatch({ type: "buy", crop: seed })}>Buy seed · {CROPS[seed].seedCost}</button><button className="primary" disabled={!ready || !plot || data.seeds[seed] < 1} onClick={() => plot && dispatch({ type: "plant", id: plot.id, crop: seed })}>Plant {CROPS[seed].name.toLowerCase()}</button></> : <><button disabled={!ready || plot.watered || state === "mature"} onClick={() => dispatch({ type: "water", id: plot.id })}>{plot.watered ? "Watered" : "Water · 20% faster"}</button><button className="primary" disabled={!ready || state !== "mature"} onClick={() => dispatch({ type: "harvest", id: plot.id })}>Harvest crop</button></>}</div></div>
      </>}
      <p className={saveBlocked ? "feedback warning" : "feedback"} role="status" aria-live="polite">{ready ? message : "Opening your garden…"}</p>
      </div>
    </section>
    {confirmReset && <div className="pause-backdrop"><section className="pause-menu" role="alertdialog" aria-modal="true" aria-labelledby="reset-title"><p className="tiny-label">NEW GAME</p><h2 id="reset-title">Reset all progress?</h2><p>This permanently removes saved crops, coins, XP, quests, expansions, upgrades, and achievements from this browser.</p><nav aria-label="Reset confirmation"><button autoFocus onClick={() => setConfirmReset(false)}>Keep Progress</button><button className="danger" onClick={() => { if (reset()) { setConfirmReset(false); resume(); } }}>Reset and Start Over</button></nav></section></div>}
    {mode === "paused" && !confirmReset && <div className="pause-backdrop"><section className="pause-menu" role="dialog" aria-modal="true" aria-labelledby="pause-title" onKeyDown={event => {
      if (event.key !== "Tab") return;
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]'));
      if (!controls.length) return;
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === edge) { event.preventDefault(); (event.shiftKey ? controls.at(-1) : controls[0])?.focus(); }
    }}><p className="tiny-label">ADVENTURE PAUSED</p><h2 id="pause-title">FARM ISLAND</h2><nav aria-label="Pause menu"><button ref={resumeButton} onClick={closePause}>Resume Adventure</button><Link href="/" onClick={resume}>Return Home</Link><button className="danger" onClick={() => setConfirmReset(true)}>New Game</button><Link href="/clasic">Classic Portfolio</Link></nav><p>{saveBlocked ? "Saving unavailable — keep this tab open." : ready ? "Garden progress saved after every action." : "Opening your garden…"}</p></section></div>}
  </main>;
}
