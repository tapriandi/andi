# Asset guidelines — portfolio

## Verified inventory (2026-12-08)
No `public/` asset directory found; no imported GLB, texture, HDRI, image or audio files verified. Existing island/buildings/trees/rocks/bushes/crops are procedural JSX geometry in `src/components/world/Island.tsx`. No external asset licenses apply to imported files because none are present; source-code ownership/license has not been audited. `blender` executable not found on PATH; installation elsewhere not ruled out.

## Direction and conventions
Stylized professional low-poly island, clean silhouettes, controlled colors, soft lighting. XZ ground/Y up, one unit per tile, ground-center model origin. Explicit footprints in `WORLD_DESIGN.md`. No mixed photorealistic/cartoon assets, copied portfolio branding, or random primitive clutter. Existing vegetation/environment reusable; crops are legacy, not planned portfolio assets.

GLB preferred when models arrive. Planned paths only: `public/assets/models/{island,buildings,characters,props,vegetation,projects}/`, `textures/`, `hdri/`, `images/`, `icons/`, `sounds/`. Create directories only when actual files use them. Lowercase descriptive names; stable asset IDs separate from filenames.

## Initial procedural manifest
| Asset ID | Filename / source | Category | License / attribution | Scale / intended use | Optimization status |
| --- | --- | --- | --- | --- | --- |
| island-procedural | `src/components/world/Island.tsx` | island | Local procedural source; ownership not audited; no third-party asset attribution identified | radius ~10.8; terrain prototype | Low-poly; draw calls not measured |
| buildings-procedural | same source | buildings | Same as above | roughly 3×2.8 footprints; house/storage reuse candidates | Separate geometry/materials; not profiled |
| vegetation-procedural | same source | vegetation | Same as above | explicit world placement/scales | Trees/bushes use instances; not benchmarked |
| rocks-procedural | same source | props | Same as above | low-poly peripheral rocks | Instanced; not benchmarked |

Do not list unverified external assets. Extend manifest when imported/generated files actually exist: ID, filename, category, source/creator URL, license, attribution requirements, units/scale/footprint, intended destination/use, optimization status and modifications.

## Third-person farmer — 2026-12-11

| Asset ID | Filename / source | Category | License / attribution | Scale / intended use | Optimization status |
| --- | --- | --- | --- | --- | --- |
| farmer-kenney | `public/assets/models/characters/farmer.glb`; [Kenney Animated Characters Protagonists](https://kenney.nl/assets/animated-characters-1) | rigged character | CC0 1.0; credit optional; local `LICENSE.txt` retained | Source mesh 3.093 units high, runtime normalized to 1.75 units; active farmer visual | 97 KB GLB, one skinned mesh, one skin, no embedded texture |
| farmer-animation | `farmer-idle.glb`, `farmer-walk.glb`, `farmer-run.glb`, `farmer-action.glb`; same source | animation clips | CC0 1.0 | Verified clips `Idle`, `Walk`, `Run`, `Attack`; locomotion blends in Phase 2, generic action clip prepared for farming fallback | 151–163 KB each; one skin |
| farmer-adventurer-skin | `public/assets/skins/farmer-adventurer.png`; same source | character texture | CC0 1.0 | Applied to cloned farmer material with white base color and GLB vertex colors disabled, preventing baked vertex channels from darkening texture by view direction | 54 KB PNG |

Official archive downloaded from Kenney's signed download endpoint. GLB headers, skin/joint attributes, skeleton node count, clips and license are checked by `tests/character.test.ts`. No Quaternius mirror or quota-blocked file is used.

## Phase 1 procedural additions — 2026-12-08
`src/components/world/PortfolioIsland.tsx` now contains local procedural terrain, house, workshop, exhibition, office, lighthouse, garden bench, instanced trees and rocks. Placement/footprints: `portfolio-world.ts`. No imported media, GLB, textures, HDRI or audio; no download or Blender export. All new models are procedural source, not third-party assets. Draw calls and real-device performance remain unmeasured. Legacy assets in `Island.tsx` remain untouched.

## Pipeline
Verify license and redistribution rights before download/integration. Inspect model file, apply transforms and ground-center pivot, export GLB, verify output exists, then check scale/materials/shadows in runtime. Record source and attribution; no asset download or Blender export claimed without evidence. Reuse cached useGLTF assets without per-instance disposal. Add compression decoders only after measured need; no speculative texture/HDRI/audio dependencies.

Replacement must preserve destination ID, footprint, pivot, selection and collision bounds. Check desktop/mobile loading/error fallback, silhouette, path clearance, material count, draw calls and memory. Audio remains absent until licensed files and working user-gesture/mute controls exist.
