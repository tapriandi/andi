"use client";

import { Instance, Instances } from "@react-three/drei";
import { DESTINATIONS, PORTFOLIO_TREES, WORLD_SCALE } from "./portfolio-world";
import { APPROACHES } from "../../lib/navigation";

type Point = [number, number, number];
function Box({ at, size, color = "#eadfc5", rotation }: { at: Point; size: Point; color?: string; rotation?: Point }) {
  return <mesh position={at} rotation={rotation} castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>;
}
function Roof({ at, radius = 2.1, height = 1.2, color = "#ac6447" }: { at: Point; radius?: number; height?: number; color?: string }) {
  return <mesh position={at} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[radius, height, 4]} /><meshStandardMaterial color={color} flatShading /></mesh>;
}
function Window({ x, y = 1.3, z = 1.28 }: { x: number; y?: number; z?: number }) {
  return <><Box at={[x, y, z]} size={[0.6, 0.7, 0.08]} color="#faf2db" /><Box at={[x, y, z + 0.05]} size={[0.43, 0.5, 0.04]} color="#527b79" /><Box at={[x, y, z + 0.08]} size={[0.04, 0.5, 0.03]} /></>;
}
function House() {
  return <><Box at={[0, 1, 0]} size={[2.8, 2, 2.5]} /><Roof at={[0, 2.5, 0]} /><Box at={[-0.8, 2.8, -0.4]} size={[0.35, 1.1, 0.4]} color="#d5c5a2" /><Box at={[0, 0.6, 1.3]} size={[0.6, 1.2, 0.1]} color="#72523c" /><Window x={-0.9} /><Window x={0.9} /><Box at={[0, 0.12, 1.4]} size={[1.5, 0.24, 0.2]} color="#bca67f" /></>;
}
function Workshop() {
  return <><Box at={[0, 0.9, 0]} size={[2.8, 1.8, 2.5]} color="#b98662" /><Roof at={[0, 2.25, 0]} color="#466663" /><Box at={[-0.55, 0.85, 1.29]} size={[1.3, 1.35, 0.12]} color="#3e5751" /><Window x={0.9} y={1.1} /><Box at={[-0.55, 1.65, 1.39]} size={[1.3, 0.18, 0.12]} color="#e8c778" /><Box at={[0, 0.48, 1.4]} size={[2.3, 0.16, 0.2]} color="#6e503a" /></>;
}
function Exhibition() {
  return <><Box at={[0, 0.12, 0]} size={[3, 0.24, 2.5]} color="#c4b59b" />{[-1.2, 1.2].map(x => <Box key={x} at={[x, 1.15, -0.8]} size={[0.15, 2.1, 0.15]} color="#73664d" />)}<Box at={[0, 2.25, 0]} size={[3, 0.18, 2.5]} color="#657b67" />{[-0.9, 0, 0.9].map((x, i) => <group key={x}><Box at={[x, 0.55, 0.15]} size={[0.6, 0.85, 0.65]} /><mesh position={[x, 1.2, 0.15]} rotation={[0, i * 0.5, 0]} castShadow><octahedronGeometry args={[0.32]} /><meshStandardMaterial color={i === 1 ? "#b16b48" : "#527b79"} flatShading /></mesh></group>)}</>;
}
function Office() {
  return <><Box at={[0, 1.3, 0]} size={[2.8, 2.6, 2.3]} /><Box at={[0, 2.7, 0]} size={[3, 0.2, 2.5]} color="#536960" />{[-0.85, 0, 0.85].flatMap(x => [0.8, 1.9].map(y => <Window key={`${x}-${y}`} x={x} y={y} z={1.18} />))}<Box at={[0, 0.1, 1.1]} size={[1.3, 0.2, 0.3]} color="#bca67f" /></>;
}
function Lighthouse() {
  return <><mesh position={[0, 1.8, 0]} castShadow receiveShadow><cylinderGeometry args={[0.58, 0.85, 3.6, 8]} /><meshStandardMaterial color="#f1e4c7" flatShading /></mesh><mesh position={[0, 2.3, 0]} castShadow><cylinderGeometry args={[0.66, 0.71, 0.45, 8]} /><meshStandardMaterial color="#ad6548" /></mesh><mesh position={[0, 3.7, 0]} castShadow><cylinderGeometry args={[0.9, 0.9, 0.16, 8]} /><meshStandardMaterial color="#4b655d" /></mesh><mesh position={[0, 4.05, 0]}><cylinderGeometry args={[0.52, 0.52, 0.6, 8]} /><meshStandardMaterial color="#ebce86" emissive="#ebce86" emissiveIntensity={0.25} /></mesh><mesh position={[0, 4.6, 0]} castShadow><coneGeometry args={[0.85, 0.55, 8]} /><meshStandardMaterial color="#4b655d" /></mesh><Box at={[0, 0.55, 0.79]} size={[0.4, 1.1, 0.08]} color="#72523c" /></>;
}
const MODELS = { about: House, skills: Workshop, projects: Exhibition, experience: Office, contact: Lighthouse };

export default function PortfolioIsland() {
  return <group>
    <group scale={[WORLD_SCALE, 1, WORLD_SCALE]}>
    <mesh position={[0, -1.4, 0]} castShadow receiveShadow><cylinderGeometry args={[10.7, 7.9, 2.8, 11]} /><meshStandardMaterial color="#b49670" flatShading /></mesh>
    <mesh position={[0, -3.3, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[7.9, 2.5, 11]} /><meshStandardMaterial color="#807560" flatShading /></mesh>
    <mesh position={[0, 0.04, 0]} receiveShadow><cylinderGeometry args={[10.8, 10.7, 0.28, 11]} /><meshStandardMaterial color="#93aa75" flatShading /></mesh>
    </group>
    <Box at={[0, 0.2, 0]} size={[2.2, 0.04, 42]} color="#d7c7a3" />
    {DESTINATIONS.filter(d => d.active).map(d => {
      const approach = APPROACHES[d.id];
      return <group key={`path-${d.id}`}>
        <Box at={[approach.x / 2, 0.21, approach.z]} size={[Math.abs(approach.x) + 2.2, 0.04, 2.2]} color="#d7c7a3" />
        <mesh position={[approach.x, 0.245, approach.z]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.7, 0.85, 24]} /><meshBasicMaterial color="#faf0cc" /></mesh>
      </group>;
    })}
    {DESTINATIONS.filter(d => d.active).map(d => {
      const Model = MODELS[d.id as keyof typeof MODELS];
      return <group key={d.id} position={[d.x, 0.2, d.z]} userData={{ destinationId: d.id }}><Model /></group>;
    })}
    {/* ponytail: inactive achievements slot is garden only; add gallery after verified content. */}
    <group position={[-4 * WORLD_SCALE, 0.2, 5 * WORLD_SCALE]}><Box at={[0, 0.05, 0]} size={[2.5, 0.1, 2]} color="#b0bc8a" /><Box at={[0, 0.42, 0]} size={[1.8, 0.15, 0.6]} color="#816346" />{[-0.65, 0.65].map(x => <Box key={x} at={[x, 0.2, 0]} size={[0.12, 0.4, 0.5]} color="#665943" />)}</group>
    <Instances limit={PORTFOLIO_TREES.length} frames={1} range={PORTFOLIO_TREES.length} castShadow><cylinderGeometry args={[0.12, 0.2, 1.6, 6]} /><meshStandardMaterial color="#816346" />{PORTFOLIO_TREES.map(([x, z, s], i) => <Instance key={i} position={[x, 0.8 * s, z]} scale={s} />)}</Instances>
    {[0, 1].map(layer => <Instances key={layer} limit={PORTFOLIO_TREES.length} frames={1} range={PORTFOLIO_TREES.length} castShadow><coneGeometry args={[1.1 - layer * 0.25, 1.8, 7]} /><meshStandardMaterial color={layer ? "#6e8d55" : "#4e7353"} flatShading />{PORTFOLIO_TREES.map(([x, z, s], i) => <Instance key={i} position={[x, (1.9 + layer * 0.8) * s, z]} scale={s} />)}</Instances>)}
    <Instances limit={5} frames={1} range={5} castShadow><dodecahedronGeometry args={[0.65, 0]} /><meshStandardMaterial color="#999b85" flatShading />{[[8, 0], [6, 7], [-7, 5], [-8, -4], [1, -9]].map(([x, z], i) => <Instance key={i} position={[x * WORLD_SCALE, 0.4, z * WORLD_SCALE]} scale={[1, 0.6, 0.8]} rotation={[0, i, 0]} />)}</Instances>
  </group>;
}
