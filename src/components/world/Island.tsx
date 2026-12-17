"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Instances, Instance } from "@react-three/drei";
import { Group } from "three";
import { CROPS, cropProgress, cropState, type Plot } from "../../game/farming";
import { BUILDINGS, ROCKS, TREES } from "../../game/world";
import { useGame } from "../../store/game";

function Box({ position, size, color, rotation }: { position: [number, number, number]; size: [number, number, number]; color: string; rotation?: [number, number, number] }) {
  return <mesh position={position} rotation={rotation} castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={0.95} /></mesh>;
}
function Selectable({ id, position, radius, children }: { id: string; position: [number, number, number]; radius: number; children: ReactNode }) {
  const selected = useGame(s => s.selected === id);
  const select = useGame(s => s.select);
  const [hover, setHover] = useState(false);
  const over = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHover(true); };
  return <group position={position} onPointerOver={over} onPointerOut={() => setHover(false)} onClick={e => { e.stopPropagation(); if (e.delta <= 5) select(id); }}>
    {children}
    {(selected || hover) && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.18, 0]}><ringGeometry args={[radius, radius + 0.09, 48]} /><meshBasicMaterial color={selected ? "#fff3b7" : "#d5efc4"} depthWrite={false} /></mesh>}
  </group>;
}
function Building({ barn = false }: { barn?: boolean }) {
  return <group>
    <Box position={[0, 1.05, 0]} size={[3, 2.1, 2.8]} color={barn ? "#b96950" : "#e7d7ac"} />
    <mesh position={[0, 2.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.55, 1.4, 4]} /><meshStandardMaterial color={barn ? "#556665" : "#b76446"} flatShading /></mesh>
    <Box position={[0, 0.65, 1.43]} size={[barn ? 1.4 : 0.7, 1.3, 0.12]} color="#6b4c37" />
    {[-1, 1].map(x => <group key={x}><Box position={[x, 1.3, 1.45]} size={[0.55, 0.65, 0.12]} color="#fff0ce" /><Box position={[x, 1.3, 1.52]} size={[0.38, 0.46, 0.04]} color="#7faeb0" /></group>)}
    {!barn && <><Box position={[-0.8, 2.85, -0.5]} size={[0.4, 1.3, 0.45]} color="#c7b58e" /><Box position={[0, 0.15, 1.8]} size={[1.3, 0.3, 0.65]} color="#b5a17a" /></>}
  </group>;
}
function StrawberryFruit({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.16, 0.28, 7]} /><meshStandardMaterial color={CROPS.strawberry.color} flatShading /></mesh>
    <mesh position={[0, 0.15, 0]} scale={[1, 0.25, 1]}><octahedronGeometry args={[0.12]} /><meshStandardMaterial color="#4f7f3c" flatShading /></mesh>
  </group>;
}
function Plants({ plot, progress }: { plot: Plot; progress: number }) {
  if (!plot.crop) return null;
  const crop = plot.crop;
  const size = 0.25 + progress * 0.75;
  return <group>{[-0.65, 0, 0.65].flatMap((x, i) => [-0.65, 0, 0.65].map((z, j) => <group key={`${i}-${j}`} position={[x, 0.21, z]} scale={size}>
    <mesh position={[0, 0.35, 0]} castShadow><cylinderGeometry args={[0.04, 0.06, 0.7, 5]} /><meshStandardMaterial color="#5a8547" /></mesh>
    <mesh position={[0.12, 0.35, 0]} rotation={[0, 0, -0.65]}><sphereGeometry args={[0.2, 5, 3]} /><meshStandardMaterial color="#769e4b" flatShading /></mesh>
    <mesh position={[-0.1, 0.5, 0]} scale={[1, 0.4, 0.6]}><sphereGeometry args={[0.25, 5, 3]} /><meshStandardMaterial color="#5c8a40" flatShading /></mesh>
    {progress > 0.35 && (crop === "strawberry"
      ? <><StrawberryFruit position={[-0.16, 0.55, 0]} /><StrawberryFruit position={[0.14, 0.62, 0.08]} /><StrawberryFruit position={[0.02, 0.5, -0.16]} /></>
      : <mesh position={[0, crop === "pumpkin" || crop === "carrot" ? 0.17 : 0.72, 0]} scale={crop === "wheat" || crop === "corn" ? [0.6, 1.6, 0.6] : [1, 0.9, 1]} castShadow><sphereGeometry args={[crop === "pumpkin" ? 0.31 : 0.19, 7, 5]} /><meshStandardMaterial color={CROPS[crop].color} flatShading /></mesh>)}
  </group>))}</group>;
}
export function FarmPlot({ plot, now }: { plot: Plot; now: number }) {
  const progress = cropProgress(plot, now);
  const previous = useRef(plot.crop);
  const burst = useRef<Group>(null);
  const actionEffect = useRef<Group>(null);
  const animation = useRef(0);
  const effect = useGame(s => s.effect);
  const selected = useGame(s => s.selected);
  const reducedMotion = useRef(false);
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { reducedMotion.current = media.matches; };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (previous.current && !plot.crop) { animation.current = 1; invalidate(); }
    previous.current = plot.crop;
  }, [plot.crop, invalidate]);
  useEffect(() => {
    if (selected === plot.id && effect && ["plant", "water", "harvest"].includes(effect.kind)) { animation.current = 1; invalidate(); }
  }, [effect, invalidate, plot.id, selected]);
  useFrame((_, delta) => {
    if (burst.current) {
      animation.current = Math.max(0, animation.current - delta * 1.3);
      burst.current.visible = animation.current > 0 && !reducedMotion.current;
      burst.current.position.y = 0.5 + (1 - animation.current) * 2;
      burst.current.scale.setScalar(0.3 + animation.current);
      if (actionEffect.current) {
        actionEffect.current.visible = burst.current.visible;
        actionEffect.current.rotation.y += delta * 2;
        actionEffect.current.scale.setScalar(0.5 + (1 - animation.current));
      }
      if (burst.current.visible) invalidate();
    }
  });
  return <Selectable id={plot.id} position={[plot.x, 0.1, plot.z]} radius={1.55}>
    <Box position={[0, 0.12, 0]} size={[2.6, 0.24, 2.6]} color="#704c31" />
    <Box position={[0, 0.25, 0]} size={[2.28, 0.16, 2.28]} color={plot.watered ? "#523a29" : "#785036"} />
    {[-1.2, 1.2].map(x => <Box key={`edge-x-${x}`} position={[x, 0.33, 0]} size={[0.16, 0.3, 2.75]} color="#9a653c" />)}
    {[-1.2, 1.2].map(z => <Box key={`edge-z-${z}`} position={[0, 0.33, z]} size={[2.55, 0.3, 0.16]} color="#9a653c" />)}
    {[-0.75, -0.25, 0.25, 0.75].map(z => <Box key={z} position={[0, 0.37, z]} size={[2.05, 0.08, 0.12]} color={plot.watered ? "#402f24" : "#5d3e2b"} />)}
    <group position={[0, 0.2, 0]}><Plants plot={plot} progress={progress} /></group>
    {cropState(plot, now) === "mature" && <mesh position={[0, 1.6, 0]} rotation={[0, Math.PI / 4, 0]}><octahedronGeometry args={[0.16]} /><meshStandardMaterial color="#f8dc74" emissive="#9f7323" emissiveIntensity={0.4} /></mesh>}
    <group ref={burst} visible={false}>{[0, 1, 2, 3, 4].map(i => <mesh key={i} position={[Math.cos(i * 1.26) * 0.6, Math.sin(i) * 0.3, Math.sin(i * 1.26) * 0.6]}><octahedronGeometry args={[0.14]} /><meshBasicMaterial color={effect?.kind === "water" ? "#8ed7e8" : effect?.kind === "plant" ? "#a8d477" : "#ffe496"} /></mesh>)}</group>
    <group ref={actionEffect} visible={false} position={[0, 0.45, 0]}>{[0, 1, 2, 3, 4, 5].map(i => <mesh key={i} position={[Math.cos(i * Math.PI / 3) * 0.9, 0, Math.sin(i * Math.PI / 3) * 0.9]}><sphereGeometry args={[0.07, 5, 4]} /><meshBasicMaterial color={effect?.kind === "water" ? "#73c8df" : "#f6d36f"} /></mesh>)}</group>
  </Selectable>;
}
export default function Island({ now }: { now: number }) {
  const plots = useGame(s => s.data.plots);
  const unlockedZones = useGame(s => s.data.progression.unlockedZones);
  return <group>
    <mesh position={[0, -1.5, 0]} receiveShadow castShadow><cylinderGeometry args={[10.7, 7.5, 3, 11]} /><meshStandardMaterial color="#a28461" flatShading /></mesh>
    <mesh position={[0, -3.5, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[7.6, 2.5, 11]} /><meshStandardMaterial color="#7c715c" flatShading /></mesh>
    <mesh position={[0, 0.03, 0]} receiveShadow><cylinderGeometry args={[10.8, 10.6, 0.3, 11]} /><meshStandardMaterial color="#91ae62" flatShading /></mesh>
    <Box position={[-0.4, 0.2, -1.3]} size={[2, 0.035, 8.8]} color="#c6b47e" />
    <Box position={[1, 0.21, -1.6]} size={[9, 0.04, 1.5]} color="#c6b47e" />
    {(["meadow", "orchard"] as const).map(zone => {
      const unlocked = unlockedZones.includes(zone);
      const x = zone === "meadow" ? -5.5 : 5.5;
      return <group key={zone} position={[x, 0.18, 0.6]}>
        <Box position={[0, 0, 0]} size={[3.7, 0.12, 5.6]} color={unlocked ? "#91ae62" : "#71816c"} />
        {!unlocked && <><Box position={[0, 0.55, -2.5]} size={[3.4, 0.9, 0.18]} color="#76664f" /><mesh position={[0, 1.2, -2.5]}><octahedronGeometry args={[0.25]} /><meshStandardMaterial color="#d8ba65" /></mesh></>}
      </group>;
    })}
    {BUILDINGS.map(b => <Selectable key={b.id} id={b.id} position={[b.x, 0.2, b.z]} radius={2.2}><Building barn={b.id === "storage"} /></Selectable>)}
    {plots.map(plot => <FarmPlot key={plot.id} plot={plot} now={now} />)}
    <Instances range={TREES.length} castShadow><cylinderGeometry args={[0.14, 0.23, 1.6, 6]} /><meshStandardMaterial color="#846344" />{TREES.map(([x, z, s], i) => <Instance key={i} position={[x, 0.9 * s, z]} scale={s} />)}</Instances>
    {[0, 1].map(layer => <Instances key={layer} range={TREES.length} castShadow><coneGeometry args={[1.35 - layer * 0.3, 2, 7]} /><meshStandardMaterial color={layer ? "#6d934b" : "#527b46"} flatShading />{TREES.map(([x, z, s], i) => <Instance key={i} position={[x, (2 + layer * 0.9) * s, z]} scale={s} />)}</Instances>)}
    <Instances range={ROCKS.length} castShadow><dodecahedronGeometry args={[0.65, 0]} /><meshStandardMaterial color="#9a9d88" flatShading />{ROCKS.map(([x, z], i) => <Instance key={i} position={[x, 0.5, z]} scale={[1, 0.65, 0.8]} rotation={[0, i, 0]} />)}</Instances>
    <Instances range={12} castShadow><icosahedronGeometry args={[0.55, 0]} /><meshStandardMaterial color="#73984e" flatShading />{TREES.slice(0, 6).flatMap(([x, z], i) => [0, 1].map(j => <Instance key={`${i}-${j}`} position={[x + 0.9 + j * 0.5, 0.5, z + 0.5]} scale={[1, 0.7, 1]} />))}</Instances>
    {[-1, 0, 1, 2, 3, 4].map(i => <group key={i}><Box position={[i * 0.8 - 2, 0.65, 6.3]} size={[0.12, 0.95, 0.12]} color="#e5d3a4" />{[0.5, 0.85].map(y => <Box key={y} position={[i * 0.8 - 1.6, y, 6.3]} size={[0.85, 0.09, 0.08]} color="#e5d3a4" />)}</group>)}
  </group>;
}
