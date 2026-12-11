---
name: lowpoly-3d-art
description: Create coherent procedural low-poly models and integrate licensed GLB assets.
---

## When to use
Island geometry, portfolio buildings, avatar, vegetation, model import/export or asset replacement. Read docs/ASSET_GUIDELINES.md, docs/WORLD_DESIGN.md and approved portfolio roadmap phase; legacy phase-*.md is not current scope.

## Responsibilities and patterns
Use deliberate low-poly silhouettes, warm wood, rich soil, balanced greens and soft light. Match XZ ground/Y up, one unit/tile and ground-center pivots. Use deterministic typed placement. Share materials/geometries where useful; use verified Drei useGLTF patterns when package installed.

## Technical constraints
Verify files and licensing before imports. Record asset ID/path/category/source/license/format/scale/use in manifest when assets first arrive. Keep procedural replacements within documented footprints. Blender scripts must verify export output; never assume Blender installed. No external asset URLs without verified availability/rights.

## Common mistakes
Primitive clutter, inconsistent scale/pivots, mixed photorealistic/cartoon style, too many unique materials, excessive textures, disposing shared GLTF resources and claiming absent exports.

## Validation checklist
Inspect silhouette, proportions, orientation, selection bounds, shadows and loading/error fallback at desktop/mobile views. Record draw calls/triangles before performance claims. Run typecheck/tests/build after integration; verify asset output and attribution.

## Definition of Done
World reads coherently, model fits footprint, asset is present and licensed or explicitly procedural, runtime checks pass and replacement requirements documented.
