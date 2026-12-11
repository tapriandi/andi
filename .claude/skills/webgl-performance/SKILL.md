---
name: webgl-performance
description: Profile portfolio rendering, loading, navigation motion and GPU resource costs.
---

## When to use
FPS/loading regressions, repeated meshes, shadows, render-loop work, resource cleanup or mobile optimization. Read architecture and approved phase scope.

## Responsibilities and patterns
Measure first on named browser/device/view. Track frame time, draw calls, triangles, resource counts and bundle/network cost. Reuse geometries/materials; instance repeated objects when justified. Cap DPR/shadow resolution for mobile. Avoid React updates per frame; mutate runtime refs for motion. Pause unnecessary hidden-tab work and clean up owned resources/listeners.

## Technical constraints
Target desktop 50–60 FPS/mobile 30–45 FPS, not unmeasured guarantees. No speculative LOD/compression/postprocessing packages. Shared useGLTF cache resources must not be disposed by individual instances. Demand rendering requires explicit invalidation for controls/animation; use only after verifying updates.

## Common mistakes
Allocating vectors/materials each frame, many shadow lights, uncapped high-DPR canvases, invalidating continuously in demand mode, premature instancing and benchmarking only desktop emulator.

## Validation checklist
Repeat same scene/device before and after changes. Check visual parity, camera/selection correctness, background tab/resume, repeated mount/unmount and context-loss fallback. Run typecheck/tests/build. Distinguish measured values from targets and note real-device gaps.

## Definition of Done
Measured bottleneck improves without interaction/art regression; resource lifecycle verified and remaining device/performance limits documented.
