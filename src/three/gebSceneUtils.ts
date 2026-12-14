import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

export interface GEBInteractiveState {
  // Act 1: MU-Puzzle & Bach Rising Canon
  muString: string;
  iModeLens: boolean;
  canonKeyIdx: number | null;
  // Act 2: pq-Isomorphism & Curved Geometry
  act2Mode: 'bridge' | 'geometry';
  pqLeft: number;
  pqMid: number;
  pqCorrupted: boolean;
  pqLensOn: boolean;
  curvature: number; // -1 (hyperbolic saddle) .. 0 (flat) .. +1 (sphere)
  // Act 3: Nested Portals & 3D Crystal Tree
  act3Mode: 'portals' | 'tree';
  portalDepth: number; // 0..3
  treeDepth: number; // 3..6
  treeAngle: number; // 15..45
  // Act 4: Brass Phonograph & 3D Crab Canon
  act4Mode: 'phonograph' | 'crab';
  playerGen: number;
  vinylState: 'idle' | 'bach' | 'shaking' | 'shattered';
  crabBeat: number | null;
  // Act 5: Gödel Cipher & Two-Level Vision
  tntFormula: string;
  twoLevelFlip: boolean;
  // Act 6: DNA Double Helix & Incompleteness Spheres
  act6Mode: 'dna' | 'spheres';
  dnaMode: 'code' | 'data';
  incompState: 'idle' | 'contradiction' | 'unprovable' | 'patched';
  patchCount: number;
  // Act 7: Aunt Hillary 3D Ant Mound & Möbius Strip
  act7Mode: 'ants' | 'mobius';
  antZoom: number; // 0..100
  antPulseCount: number;
  // Act 8: BlooP/FlooP & 3D Mirror Tunnel "I"
  act8Mode: 'bloop' | 'mirror';
  loopKind: 'bloop' | 'floop-good' | 'floop-inf';
  loopStep: number;
  mirrorDepth: number; // 3..14
  mirrorTwist: number; // -25..25
}

export const DEFAULT_INTERACTIVE_STATE: GEBInteractiveState = {
  muString: 'MI',
  iModeLens: false,
  canonKeyIdx: null,
  act2Mode: 'bridge',
  pqLeft: 2,
  pqMid: 3,
  pqCorrupted: false,
  pqLensOn: false,
  curvature: 0,
  act3Mode: 'portals',
  portalDepth: 0,
  treeDepth: 5,
  treeAngle: 26,
  act4Mode: 'phonograph',
  playerGen: 1,
  vinylState: 'idle',
  crabBeat: null,
  tntFormula: '(S0+S0)=SS0',
  twoLevelFlip: false,
  act6Mode: 'dna',
  dnaMode: 'code',
  incompState: 'idle',
  patchCount: 0,
  act7Mode: 'ants',
  antZoom: 48,
  antPulseCount: 0,
  act8Mode: 'mirror',
  loopKind: 'bloop',
  loopStep: 0,
  mirrorDepth: 10,
  mirrorTwist: 14,
};

export interface BuiltGEBWorld {
  group: THREE.Group;
  cameraPos: [number, number, number];
  targetPos?: [number, number, number];
  /**
   * Called at 60fps with elapsed time, dt, live interactive state, and optional camera/target override!
   */
  update: (
    elapsed: number,
    dt: number,
    state: GEBInteractiveState,
    camera: THREE.PerspectiveCamera,
    target: THREE.Vector3,
    userInteracting: boolean
  ) => void;
}

export const COLORS = {
  brass: 0xd99b26,
  gold: 0xf4b942,
  cobalt: 0x2563eb,
  klein: 0x3b82f6,
  vermilion: 0xe03c1f,
  coral: 0xff5c42,
  sage: 0x10b981,
  teal: 0x14b8a6,
  ivory: 0xf4f0e6,
  obsidian: 0x141722,
  walnut: 0x4a2c18,
  slate: 0x334155,
};

export const HEX = {
  gold: '#eeae3e',
  cobalt: '#5c94ff',
  vermilion: '#ff5c42',
  sage: '#34d3a8',
  ivory: '#f4f2ed',
};

export function createMuseumLabel(
  text: string,
  dotColor: string,
  isDark: boolean
): CSS2DObject {
  const el = document.createElement('div');
  el.className = `geb-label ${isDark ? 'geb-label-dark' : 'geb-label-light'}`;

  const dot = document.createElement('span');
  dot.className = 'geb-label-dot';
  dot.style.backgroundColor = dotColor;
  dot.style.boxShadow = `0 0 8px ${dotColor}`;

  const span = document.createElement('span');
  span.textContent = text;
  el.appendChild(dot);
  el.appendChild(span);

  return new CSS2DObject(el);
}

export function createLetterTexture(
  letter: string,
  bgHex: string,
  fgHex: string,
  borderHex: string
): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  ctx.fillStyle = fgHex;
  ctx.font = '700 132px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, size / 2, size / 2 + 6);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createGalleryPedestal(isDark: boolean, y = -2.2, radius = 6.2): THREE.Group {
  const g = new THREE.Group();

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const cx = 512;
  const grad = ctx.createRadialGradient(cx, cx, 30, cx, cx, 500);
  if (isDark) {
    grad.addColorStop(0, '#181b25');
    grad.addColorStop(0.6, '#101219');
    grad.addColorStop(1, '#090a0f');
  } else {
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.65, '#f2efe7');
    grad.addColorStop(1, '#e4dfd3');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle brass architectural rings
  [160, 310, 465].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cx, r, 0, Math.PI * 2);
    ctx.strokeStyle = isDark
      ? `rgba(238, 174, 62, ${idx === 2 ? 0.28 : 0.1})`
      : `rgba(180, 120, 20, ${idx === 2 ? 0.25 : 0.1})`;
    ctx.lineWidth = idx === 2 ? 2.5 : 1.2;
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius + 0.16, 0.16, 72),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: isDark ? 0.35 : 0.45,
      metalness: isDark ? 0.32 : 0.08,
    })
  );
  disc.position.y = y - 0.08;
  disc.receiveShadow = true;
  g.add(disc);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius + 0.03, 0.038, 16, 96),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.brass,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.9,
    })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = y;
  g.add(rim);

  return g;
}

export function createBrassBox(
  w: number,
  h: number,
  d: number,
  color: number,
  opts?: { radius?: number; metalness?: number; roughness?: number; emissive?: number; opacity?: number; map?: THREE.Texture }
): THREE.Mesh {
  const r = opts?.radius ?? Math.min(w, h, d) * 0.14;
  const geo = new RoundedBoxGeometry(w, h, d, 4, Math.min(r, 0.16));
  const op = opts?.opacity ?? 1;
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: opts?.emissive ?? 0.08,
    metalness: opts?.metalness ?? 0.55,
    roughness: opts?.roughness ?? 0.22,
    clearcoat: 0.95,
    clearcoatRoughness: 0.12,
    transparent: op < 1,
    opacity: op,
    map: opts?.map ?? null,
  });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = op > 0.5;
  m.receiveShadow = true;
  return m;
}

export function createGlowOrb(color: number, radius = 0.12, isDark = true): THREE.Group {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 20, 20),
    new THREE.MeshStandardMaterial({
      color: isDark ? 0xfffbeb : color,
      emissive: color,
      emissiveIntensity: isDark ? 2.1 : 0.7,
      roughness: 0.1,
      toneMapped: !isDark,
    })
  );
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.75, 16, 16),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: isDark ? 0.24 : 0.16,
      depthWrite: false,
    })
  );
  g.add(core, halo);
  return g;
}

export function disposeGroup(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.LineSegments || child instanceof THREE.Points) {
      child.geometry?.dispose();
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        if (!m) return;
        const std = m as THREE.MeshStandardMaterial;
        std.map?.dispose();
        m.dispose();
      });
    } else if (child instanceof CSS2DObject) {
      child.element?.remove();
    }
  });
}
