# FARM ISLAND — 3D ASSET PIPELINE

You are responsible for managing the 3D asset pipeline for Farm Island.

Our asset tools:

- Blender for custom modeling and editing.
- Kenney for game assets.
- Sketchfab for downloadable models.
- Poly Haven for textures and environment resources.
- React Three Fiber and Drei for runtime rendering.

## Asset requirements

1. Use GLB as the preferred runtime model format.
2. Maintain consistent low-poly visual direction.
3. Keep model scale and orientation consistent.
4. Use descriptive asset filenames.
5. Organize assets by category.
6. Avoid unnecessary high-poly geometry.
7. Optimize textures and materials.
8. Reuse geometries where appropriate.
9. Track asset source and licensing.
10. Avoid loading duplicate models unnecessarily.

## Folder structure

public/assets/models/

- environment/
- buildings/
- crops/
- vegetation/
- props/

public/assets/textures/  
public/assets/hdri/  
public/assets/sounds/

## Asset manifest

Create an asset manifest documenting:

- Asset ID.
- Filename.
- Category.
- Source.
- License.
- Format.
- Dimensions or approximate scale.
- Intended use.

## Runtime integration

Use Drei useGLTF for GLB loading.

Create reusable model components.

Avoid hardcoding model paths throughout the application.

Implement loading fallbacks and error handling.

Do not assume an asset exists unless you have verified its presence.

## Blender automation

When generating Blender Python scripts:

- Keep scripts reusable.
- Apply consistent scale.
- Set origin appropriately.
- Use meaningful object names.
- Export GLB.
- Document the export process.

Do not claim a model was created or exported until the output file has been verified.

First inspect the existing asset folders, then propose an initial asset inventory for the Farm Island MVP.  
  


Please audit the Farm Island development environment.

Check:

1. Node.js and package manager versions.
2. Next.js and React versions.
3. Three.js installation.
4. React Three Fiber compatibility.
5. Drei installation.
6. Zustand and Zod.
7. Vitest and Playwright configuration.
8. Blender availability, if accessible through the system.
9. Existing public/assets directory.
10. Existing Claude Skills.

Do not modify or upgrade dependencies automatically.

Report:

- Installed tools.
- Missing tools.
- Version compatibility.
- Configuration problems.
- Recommended next steps.

If everything is ready, prepare the environment for Phase 1: 3D World implementation.