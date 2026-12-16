"use client";

import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { AnimationClip, Group, LoopOnce, MeshStandardMaterial, SRGBColorSpace, SkinnedMesh } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Locomotion } from "./FarmAvatar";

const MODEL = "/assets/models/characters/farmer.glb";
const IDLE = "/assets/models/characters/farmer-idle.glb";
const WALK = "/assets/models/characters/farmer-walk.glb";
const RUN = "/assets/models/characters/farmer-run.glb";
const ACTION = "/assets/models/characters/farmer-action.glb";
const SKIN = "/assets/skins/farmer-adventurer.png";
const HEIGHT = 1.75;
const SOURCE_HEIGHT = 3.0932600498199463;

export default function FarmerModel({ locomotion, action }: { locomotion: MutableRefObject<Locomotion>; action: MutableRefObject<number> }) {
  const root = useRef<Group>(null);
  const model = useGLTF(MODEL);
  const idle = useGLTF(IDLE);
  const walk = useGLTF(WALK);
  const run = useGLTF(RUN);
  const work = useGLTF(ACTION);
  const texture = useTexture(SKIN);
  texture.colorSpace = SRGBColorSpace;
  texture.flipY = false;
  const scene = useMemo(() => {
    const value = clone(model.scene);
    value.traverse(object => {
      if (!(object instanceof SkinnedMesh)) return;
      const material = (object.material as MeshStandardMaterial).clone();
      material.map = texture;
      material.vertexColors = false;
      material.color.set("#ffffff");
      material.needsUpdate = true;
      object.material = material;
      object.castShadow = true;
      object.receiveShadow = true;
    });
    return value;
  }, [model.scene, texture]);
  const clips = useMemo(() => [idle.animations.find(clip => clip.name === "Idle"), walk.animations.find(clip => clip.name === "Walk"), run.animations.find(clip => clip.name === "Run"), work.animations.find(clip => clip.name === "Attack")].filter((clip): clip is AnimationClip => !!clip), [idle.animations, run.animations, walk.animations, work.animations]);
  const { actions } = useAnimations(clips, root);
  const current = useRef<Locomotion>("idle");
  const lastAction = useRef(0);
  const actionName = (state: Locomotion) => state === "run" ? "Run" : state === "walk" ? "Walk" : "Idle";
  useEffect(() => {
    actions.Idle?.reset().fadeIn(0.2).play();
    return () => { Object.values(actions).forEach(action => action?.stop()); };
  }, [actions]);
  useFrame(() => {
    if (action.current !== lastAction.current) {
      const workAction = actions.Attack;
      workAction?.reset().setLoop(LoopOnce, 1).fadeIn(0.1).play();
      if (workAction) workAction.clampWhenFinished = true;
      actions[actionName(current.current)]?.fadeOut(0.1);
      lastAction.current = action.current;
      window.setTimeout(() => {
        workAction?.fadeOut(0.15);
        actions[actionName(locomotion.current)]?.reset().fadeIn(0.15).play();
      }, 550);
      return;
    }
    const next = locomotion.current;
    if (next === current.current) return;
    const previousAction = actions[actionName(current.current)];
    const nextAction = actions[actionName(next)];
    nextAction?.reset().fadeIn(0.18).play();
    previousAction?.fadeOut(0.18);
    current.current = next;
  });
  return <group ref={root} scale={HEIGHT / SOURCE_HEIGHT}>
    <primitive object={scene} />
  </group>;
}

useGLTF.preload(MODEL);
useGLTF.preload(IDLE);
useGLTF.preload(WALK);
useGLTF.preload(RUN);
useGLTF.preload(ACTION);
