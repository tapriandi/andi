"use client";

import PortfolioIsland from "./PortfolioIsland";
import { FarmPlot } from "./Island";
import { useGame } from "../../store/game";
import { FARM_FENCE_SEGMENTS, FARM_LAYOUT } from "../../game/farm-layout";
import ConnectedIsland from "./ConnectedIsland";

export default function UnifiedIsland({ now }: { now: number }) {
  const plots = useGame(state => state.data.plots);
  return <group>
    <PortfolioIsland />
    <ConnectedIsland />
    <group userData={{ activityId: "farm" }}>
      <mesh position={[FARM_LAYOUT.ground.x, 0.14, FARM_LAYOUT.ground.z]} receiveShadow><boxGeometry args={[FARM_LAYOUT.ground.width, 0.12, FARM_LAYOUT.ground.depth]} /><meshStandardMaterial color="#78965b" roughness={1} /></mesh>
      {plots.map(plot => <FarmPlot key={plot.id} plot={plot} now={now} />)}
      {[-4.1, 3.1].map(x => <group key={x} position={[x, 0.2, 2.5]}>
        <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.09, 0.13, 1.1, 6]} /><meshStandardMaterial color="#73503a" /></mesh>
        <mesh position={[0, 1.05, 0]} castShadow><sphereGeometry args={[0.48, 7, 5]} /><meshStandardMaterial color="#6f914f" flatShading /></mesh>
      </group>)}
      <group position={[-3.8, 0.2, 5.4]}>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.06, 0.09, 1, 6]} /><meshStandardMaterial color="#72503a" /></mesh>
        <mesh position={[0, 1.12, 0]}><sphereGeometry args={[0.2, 7, 5]} /><meshStandardMaterial color="#d8bd78" /></mesh>
        <mesh position={[0, 0.8, 0]}><boxGeometry args={[0.72, 0.75, 0.18]} /><meshStandardMaterial color="#a9704c" /></mesh>
        <mesh position={[0, 0.92, 0]}><boxGeometry args={[1.35, 0.12, 0.12]} /><meshStandardMaterial color="#72503a" /></mesh>
      </group>
      <group userData={{ decoration: "farm-fence" }}>
        {FARM_FENCE_SEGMENTS.map((segment, index) => <group key={index} position={[segment.x, 0.2, segment.z]}>
          <mesh position={[0, 0.46, 0]} castShadow><boxGeometry args={[segment.width, 0.12, segment.depth]} /><meshStandardMaterial color="#c8945d" /></mesh>
          {segment.width > segment.depth
            ? [segment.x - segment.width / 2, segment.x + segment.width / 2].map(x => <mesh key={x} position={[x - segment.x, 0.42, 0]} castShadow><boxGeometry args={[0.14, 0.84, 0.14]} /><meshStandardMaterial color="#b9824f" /></mesh>)
            : [segment.z - segment.depth / 2, segment.z + segment.depth / 2].map(z => <mesh key={z} position={[0, 0.42, z - segment.z]} castShadow><boxGeometry args={[0.14, 0.84, 0.14]} /><meshStandardMaterial color="#b9824f" /></mesh>)}
        </group>)}
        {[FARM_LAYOUT.fence.gateX - FARM_LAYOUT.fence.gateWidth / 2, FARM_LAYOUT.fence.gateX + FARM_LAYOUT.fence.gateWidth / 2].map(x => <mesh key={x} position={[x, 0.62, FARM_LAYOUT.fence.southZ]} castShadow><boxGeometry args={[0.18, 1.24, 0.18]} /><meshStandardMaterial color="#8b5c38" /></mesh>)}
      </group>
      <group position={[FARM_LAYOUT.greenhouse.x, 0.2, FARM_LAYOUT.greenhouse.z]} userData={{ decoration: "greenhouse" }}>
        <mesh position={[0, 0.9, 0]} castShadow><boxGeometry args={[FARM_LAYOUT.greenhouse.width, 1.8, FARM_LAYOUT.greenhouse.depth]} /><meshStandardMaterial color="#b8d8ce" transparent opacity={0.42} roughness={0.2} /></mesh>
        <mesh position={[0, 1.95, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.65, 0.65, 4]} /><meshStandardMaterial color="#d9ebe3" transparent opacity={0.55} /></mesh>
        {[-1, 1].map(x => <mesh key={x} position={[x, 0.9, 0]}><boxGeometry args={[0.08, 1.9, FARM_LAYOUT.greenhouse.depth + 0.1]} /><meshStandardMaterial color="#668979" /></mesh>)}
      </group>
      {[[-4.7,0.2,"#e6c85f"],[-4.7,3,"#d96b55"],[3.6,0.1,"#d96b55"],[3.6,5.3,"#e6c85f"]].map(([x,z,color],i) => <group key={`flowers-${i}`} position={[Number(x),0.22,Number(z)]}>{[-0.3,0,0.3].map(dx => <group key={dx} position={[dx,0,0]}><mesh position={[0,0.3,0]}><cylinderGeometry args={[0.025,0.035,0.6,5]} /><meshStandardMaterial color="#5e8b43" /></mesh><mesh position={[0,0.62,0]}><sphereGeometry args={[0.13,6,4]} /><meshStandardMaterial color={String(color)} /></mesh></group>)}</group>)}
      <group position={[-3.1,0.2,-0.3]}><mesh position={[0,0.45,0]} castShadow><cylinderGeometry args={[0.38,0.45,0.9,10]} /><meshStandardMaterial color="#8a5b38" /></mesh><mesh position={[0,0.95,0]}><cylinderGeometry args={[0.34,0.34,0.08,10]} /><meshStandardMaterial color="#60412f" /></mesh></group>
      <group position={[3.7,0.2,-0.2]}><mesh position={[0,0.25,0]} castShadow><boxGeometry args={[0.85,0.5,0.85]} /><meshStandardMaterial color="#a96d3f" /></mesh><mesh position={[0.44,0.48,0]} rotation={[0,0,0.3]}><boxGeometry args={[0.06,0.75,0.06]} /><meshStandardMaterial color="#765035" /></mesh></group>
    </group>
  </group>;
}
