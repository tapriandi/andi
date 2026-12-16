"use client";

import { REGION_CONNECTIONS, WORLD_REGIONS, type WorldRegion } from "../../game/world-regions";

const regionSurface = (region: WorldRegion) => 0.2 + region.elevation * 0.32;

function Palm({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return <group position={[x, 0.28, z]} scale={scale}>
    <mesh position={[0, 1.15, 0]} rotation={[0, 0, -0.12]} castShadow><cylinderGeometry args={[0.12, 0.2, 2.3, 7]} /><meshStandardMaterial color="#8a603a" /></mesh>
    {[0, 1, 2, 3, 4].map(i => <mesh key={i} position={[Math.cos(i * 1.257) * 0.55, 2.25, Math.sin(i * 1.257) * 0.55]} rotation={[0, -i * 1.257, 0.72]} castShadow><coneGeometry args={[0.35, 1.5, 5]} /><meshStandardMaterial color={i % 2 ? "#2c9d55" : "#36b760"} flatShading /></mesh>)}
  </group>;
}

function RegionLandmark({ region }: { region: WorldRegion }) {
  const y = regionSurface(region);
  if (region.landmark === "orchard") return <group position={[region.x, y, region.z]}>{[-2.8, 0, 2.8].flatMap(x => [-2, 2].map(z => <group key={`${x}-${z}`} position={[x, 0, z]}><mesh position={[0, 1, 0]} castShadow><cylinderGeometry args={[0.2, 0.28, 2, 6]} /><meshStandardMaterial color="#765139" /></mesh><mesh position={[0, 2.45, 0]} castShadow><sphereGeometry args={[1.25, 7, 5]} /><meshStandardMaterial color="#54a545" flatShading /></mesh><mesh position={[0.55, 2.35, 0.35]}><sphereGeometry args={[0.18, 6, 4]} /><meshStandardMaterial color="#f2a13b" /></mesh></group>))}</group>;
  if (region.landmark === "barn") return <group position={[region.x, y, region.z]}><mesh position={[0, 1.8, 0]} castShadow><boxGeometry args={[5.6, 3.6, 4.4]} /><meshStandardMaterial color="#d45d43" /></mesh><mesh position={[0, 4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[4, 1.8, 4]} /><meshStandardMaterial color="#594b42" flatShading /></mesh><mesh position={[0, 1.45, 2.25]}><boxGeometry args={[2.1, 2.9, 0.16]} /><meshStandardMaterial color="#f4db9f" /></mesh></group>;
  if (region.landmark === "lake") return <group position={[region.x, y, region.z]}><mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[5.2, 24]} /><meshStandardMaterial color="#35bed0" roughness={0.22} /></mesh><group position={[1.7, 0.28, 0]}>{[-1.5, 0, 1.5].map(z => <mesh key={z} position={[0, 0, z]} castShadow><boxGeometry args={[3.8, 0.2, 0.72]} /><meshStandardMaterial color="#a96d3f" /></mesh>)}</group></group>;
  if (region.landmark === "harbor") return <group position={[region.x, y, region.z]}><mesh position={[0, 0.3, 0]} castShadow><boxGeometry args={[6.4, 0.4, 3.2]} /><meshStandardMaterial color="#b87b45" /></mesh>{[-2.7, 2.7].map(x => <mesh key={x} position={[x, 1.8, 0]}><cylinderGeometry args={[0.14, 0.18, 3.6, 8]} /><meshStandardMaterial color="#6f4b35" /></mesh>)}<mesh position={[0, 3.2, 0]} rotation={[0, 0, -0.2]}><boxGeometry args={[5.2, 0.14, 0.14]} /><meshStandardMaterial color="#6f4b35" /></mesh></group>;
  return null;
}

function LockedGate({ x, z, rotation }: { x: number; z: number; rotation: number }) {
  return <group position={[x, 0.35, z]} rotation={[0, rotation, 0]}>{[-1.35, 1.35].map(value => <mesh key={value} position={[value, 0.9, 0]} castShadow><boxGeometry args={[0.22, 1.8, 0.22]} /><meshStandardMaterial color="#765139" /></mesh>)}<mesh position={[0, 1.15, 0]} castShadow><boxGeometry args={[2.7, 0.18, 0.18]} /><meshStandardMaterial color="#9b6840" /></mesh><mesh position={[0, 0.65, 0]} rotation={[0, 0, -0.35]} castShadow><boxGeometry args={[2.8, 0.18, 0.2]} /><meshStandardMaterial color="#9b6840" /></mesh><mesh position={[0, 1.8, 0]}><octahedronGeometry args={[0.28]} /><meshStandardMaterial color="#ffdf43" emissive="#8c6510" emissiveIntensity={0.35} /></mesh></group>;
}

export default function ConnectedIsland() {
  const garden = WORLD_REGIONS.find(region => region.id === "vegetable-garden")!;
  return <group userData={{ world: "connected-farm-island" }}>
    {WORLD_REGIONS.filter(region => !region.unlocked).map(region => {
      const from = region.id === "fruit-orchard" ? garden : WORLD_REGIONS[WORLD_REGIONS.indexOf(region) - 1];
      const dx = region.x - from.x;
      const dz = region.z - from.z;
      const length = Math.hypot(dx, dz);
      return <group key={`route-${region.id}`} position={[from.x + dx / 2, 0.44, from.z + dz / 2]} rotation={[0, Math.atan2(dx, dz), 0]}>
        <mesh receiveShadow><boxGeometry args={[2.4, 0.1, length]} /><meshStandardMaterial color="#fff3c2" roughness={1} /></mesh>
        {[-0.34, 0, 0.34].map(offset => <mesh key={offset} position={[offset * 2.4, 0.065, 0]} receiveShadow><boxGeometry args={[0.12, 0.025, length * 0.82]} /><meshStandardMaterial color="#d9bd70" /></mesh>)}
      </group>;
    })}
    {WORLD_REGIONS.filter(region => !region.unlocked).map((region, index) => <group key={region.id} userData={{ regionId: region.id, locked: true }}>
      <mesh position={[region.x, -0.28 + region.elevation * 0.16, region.z]} receiveShadow castShadow><cylinderGeometry args={[region.radius, region.radius * 0.9, 0.75 + region.elevation * 0.25, 18]} /><meshStandardMaterial color="#f3d68d" flatShading /></mesh>
      <mesh position={[region.x, 0.12 + region.elevation * 0.16, region.z]} receiveShadow castShadow><cylinderGeometry args={[region.radius * 0.94, region.radius * 0.9, 0.35, 18]} /><meshStandardMaterial color={region.color} flatShading /></mesh>
      <RegionLandmark region={region} />
      <Palm x={region.x - region.radius * 0.52} z={region.z + region.radius * 0.38} scale={1 + index * 0.04} />
      <Palm x={region.x + region.radius * 0.55} z={region.z - region.radius * 0.25} scale={0.85} />
      <mesh position={[region.x, regionSurface(region) + 4.6, region.z]}><torusGeometry args={[1.15, 0.15, 7, 20]} /><meshStandardMaterial color="#ffe04b" emissive="#8a6812" emissiveIntensity={0.3} /></mesh>
    </group>)}
    {REGION_CONNECTIONS.map(connection => connection.type === "bridge"
      ? <group key={connection.id} position={[connection.x, 0.52, connection.z]} rotation={[0, connection.rotation, 0]} userData={{ connectionId: connection.id, traversable: false }}>{[-1.5, 0, 1.5].map(z => <mesh key={z} position={[0, 0, z]} rotation={[0, 0, z === 0 ? 0.18 : 0]} castShadow><boxGeometry args={[connection.width, 0.22, 1.1]} /><meshStandardMaterial color={z === 0 ? "#74503a" : "#bb7b42"} /></mesh>)}</group>
      : <LockedGate key={connection.id} x={connection.x} z={connection.z} rotation={connection.rotation} />)}
  </group>;
}
