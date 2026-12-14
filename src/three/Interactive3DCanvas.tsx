import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react';
import { ToyId } from '../types/story';
import { BuiltGEBWorld, GEBInteractiveState, disposeGroup } from './gebSceneUtils';
import {
  buildAct1StaircaseWorld,
  buildAct2IsomorphismWorld,
  buildAct3PortalLabyrinthWorld,
  buildAct4PhonographWorld,
} from './worldsActs1to4';
import {
  buildAct5CipherWorld,
  buildAct6DnaIncompletenessWorld,
  buildAct7AntColonyMobiusWorld,
  buildAct8BloopMirrorWorld,
  buildHeroGoldenBraidWorld,
} from './worldsActs5to8';
import {
  buildFormalChessWorld,
  buildGodelTruthDomeWorld,
  buildMatterToMindWorld,
} from './worldsGuide';

export type WorldKey =
  | ToyId
  | 'hero-braid'
  | 'guide-neurons'
  | 'guide-chess'
  | 'guide-godel-dome';

interface Interactive3DCanvasProps {
  worldKey: WorldKey;
  rebuildKey?: string;
  interactiveState: GEBInteractiveState;
  isDark: boolean;
  hideHud?: boolean;
}

function createWorld(
  worldKey: WorldKey,
  state: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  switch (worldKey) {
    case 'hero-braid':
      return buildHeroGoldenBraidWorld(isDark);
    case 'guide-neurons':
      return buildMatterToMindWorld(isDark);
    case 'guide-chess':
      return buildFormalChessWorld(isDark);
    case 'guide-godel-dome':
      return buildGodelTruthDomeWorld(isDark);
    case 'mu-puzzle':
      return buildAct1StaircaseWorld(state, isDark);
    case 'pq-isomorphism':
      return buildAct2IsomorphismWorld(state, isDark);
    case 'recursion-labyrinth':
      return buildAct3PortalLabyrinthWorld(state, isDark);
    case 'phonograph-crab':
      return buildAct4PhonographWorld(state, isDark);
    case 'godel-encoder':
      return buildAct5CipherWorld(state, isDark);
    case 'quine-incompleteness':
      return buildAct6DnaIncompletenessWorld(state, isDark);
    case 'ant-colony-loop':
      return buildAct7AntColonyMobiusWorld(state, isDark);
    case 'bloop-consciousness':
      return buildAct8BloopMirrorWorld(state, isDark);
  }
}

export const Interactive3DCanvas: React.FC<Interactive3DCanvasProps> = ({
  worldKey,
  rebuildKey = '',
  interactiveState,
  isDark,
  hideHud = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<GEBInteractiveState>(interactiveState);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [showLabels, setShowLabels] = useState(true);
  const resetCamRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current = interactiveState;
  }, [interactiveState]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (labelRef.current) {
      labelRef.current.style.opacity = showLabels ? '1' : '0';
    }
  }, [showLabels]);

  useEffect(() => {
    const container = mountRef.current;
    const labelContainer = labelRef.current;
    if (!container || !labelContainer) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.12 : 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(w, h);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.inset = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    labelContainer.innerHTML = '';
    labelContainer.appendChild(labelRenderer.domElement);

    const scene = new THREE.Scene();

    // Real Studio HDRI Reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = isDark ? 0.78 : 0.92;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 120);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.048;
    controls.rotateSpeed = 0.75;
    controls.minDistance = 2.6;
    controls.maxDistance = 22;
    controls.maxPolarAngle = Math.PI * 0.52;

    // Warm Museum Gallery 3-Point Lighting + Shadows
    const hemi = new THREE.HemisphereLight(
      isDark ? 0xfff4e0 : 0xffffff,
      isDark ? 0x0d1018 : 0xd6d1c6,
      isDark ? 0.58 : 0.92
    );
    const keyLight = new THREE.DirectionalLight(0xfff9ee, isDark ? 1.65 : 1.4);
    keyLight.position.set(6, 11, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 32;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 8;
    keyLight.shadow.camera.bottom = -8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 3;

    const rimLight = new THREE.DirectionalLight(0x5c94ff, isDark ? 1.05 : 0.45);
    rimLight.position.set(-7, 5, -6);

    const brassFill = new THREE.PointLight(0xeeae3e, isDark ? 0.8 : 0.25, 22);
    brassFill.position.set(0, 4, 5);
    scene.add(hemi, keyLight, rimLight, brassFill);

    // Build bespoke interactive 3D world
    const world = createWorld(worldKey, stateRef.current, isDark);
    scene.add(world.group);

    const initCam = new THREE.Vector3(...world.cameraPos).multiplyScalar(1.14);
    const initTgt = new THREE.Vector3(...(world.targetPos ?? [0, 0, 0]));
    camera.position.copy(initCam);
    controls.target.copy(initTgt);
    controls.update();

    let userInteracting = false;
    const onStart = () => {
      userInteracting = true;
    };
    controls.addEventListener('start', onStart);

    resetCamRef.current = () => {
      userInteracting = false;
      camera.position.copy(initCam);
      controls.target.copy(initTgt);
      controls.update();
    };

    // 4× MSAA Selective HDR Bloom in Dark Mode
    let composer: EffectComposer | null = null;
    let renderTarget: THREE.WebGLRenderTarget | null = null;
    if (isDark) {
      renderTarget = new THREE.WebGLRenderTarget(w * dpr, h * dpr, {
        type: THREE.HalfFloatType,
        samples: 4,
      });
      composer = new EffectComposer(renderer, renderTarget);
      composer.setPixelRatio(dpr);
      composer.setSize(w, h);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), 0.22, 0.44, 0.88));
      composer.addPass(new OutputPass());
    }

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      if (!pausedRef.current) {
        elapsed += dt;
        world.update(elapsed, dt, stateRef.current, camera, controls.target, userInteracting);
      }
      controls.update();

      if (composer) composer.render();
      else renderer.render(scene, camera);
      labelRenderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(1, container.clientWidth);
      const nh = Math.max(1, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      labelRenderer.setSize(nw, nh);
      composer?.setSize(nw, nh);
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      controls.removeEventListener('start', onStart);
      ro.disconnect();
      controls.dispose();
      disposeGroup(world.group);
      envTarget.dispose();
      composer?.dispose();
      renderTarget?.dispose();
      renderer.dispose();
    };
  }, [worldKey, rebuildKey, isDark]);

  return (
    <div className="relative h-full w-full gallery-stage-bg overflow-hidden select-none">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-200"
        style={{ opacity: showLabels ? 1 : 0 }}
      />

      {!hideHud && (
        <div className="absolute bottom-3 right-3 sm:bottom-auto sm:top-4 sm:right-4 z-10 flex items-center gap-1.5">
          <button
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
            className="flex items-center gap-1 rounded-full border border-rule-strong bg-card/95 px-2.5 py-1.5 font-sans text-[11px] font-semibold text-ink shadow-sm hover:bg-wash transition"
            title="Toggle 3D callouts"
          >
            {showLabels ? <Eye className="h-3.5 w-3.5 text-gold" /> : <EyeOff className="h-3.5 w-3.5 text-whisper" />}
            <span className="hidden sm:inline">Labels</span>
          </button>
          <button
            onClick={() => setPaused((p) => !p)}
            className="flex items-center gap-1 rounded-full border border-rule-strong bg-card/95 px-2.5 py-1.5 font-mono text-[10px] font-bold text-ink shadow-sm hover:bg-wash transition"
          >
            {paused ? <Play className="h-3 w-3 text-sage" /> : <Pause className="h-3 w-3 text-gold" />}
          </button>
          <button
            onClick={() => resetCamRef.current?.()}
            className="flex items-center justify-center rounded-full border border-rule-strong bg-card/85 p-1.5 text-body hover:text-ink backdrop-blur-md transition"
            title="Reset 3D view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
