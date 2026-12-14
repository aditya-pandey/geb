import * as THREE from 'three';
import {
  BuiltGEBWorld,
  COLORS,
  HEX,
  createBrassBox,
  createGalleryPedestal,
  createGlowOrb,
  createLetterTexture,
  createMuseumLabel,
} from './gebSceneUtils';

/* ============================================================================
   GUIDE 3D FIGURE 1: "HOW DOES MATTER BECOME MIND?" (NEURONS → ACTIVE MIND HALO)
   ============================================================================ */
export function buildMatterToMindWorld(isDark: boolean): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.15, 5.4));

  // Bottom Layer: 18 Glowing Biological Neuron Nodes firing sparks
  const neuronPositions: THREE.Vector3[] = [];
  for (let i = 0; i < 18; i++) {
    const ring = i < 6 ? 1.1 : 2.35;
    const angle = (i < 6 ? i / 6 : (i - 6) / 12) * Math.PI * 2 + (i < 6 ? 0 : 0.25);
    const y = -1.65 + Math.sin(i * 1.7) * 0.24;
    const p = new THREE.Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring);
    neuronPositions.push(p);

    const soma = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: COLORS.klein,
        emissive: COLORS.klein,
        emissiveIntensity: isDark ? 0.85 : 0.25,
        roughness: 0.2,
        clearcoat: 1,
      })
    );
    soma.position.copy(p);
    group.add(soma);
  }

  // Upper Layer: Luminous Emergent "MIND / SELF" Golden Torus-Knot & Halo
  const mindCore = new THREE.Group();
  mindCore.position.set(0, 1.35, 0);
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.66, 0.14, 96, 16, 2, 3),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.gold,
      emissive: COLORS.gold,
      emissiveIntensity: isDark ? 0.55 : 0.16,
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 1,
    })
  );
  const aura = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.028, 14, 64),
    new THREE.MeshStandardMaterial({
      color: COLORS.sage,
      emissive: COLORS.sage,
      emissiveIntensity: isDark ? 1.25 : 0.4,
      toneMapped: !isDark,
    })
  );
  aura.rotation.x = Math.PI / 2;
  mindCore.add(knot, aura);
  group.add(mindCore);

  // Curved Synaptic Filaments ascending from Mindless Neurons -> Emergent Mind!
  const curves: THREE.QuadraticBezierCurve3[] = [];
  const sparks: { orb: THREE.Group; curveIdx: number; phase: number }[] = [];

  for (let i = 0; i < 12; i++) {
    const start = neuronPositions[i];
    const targetAngle = (i / 12) * Math.PI * 2;
    const end = new THREE.Vector3(Math.cos(targetAngle) * 0.85, 1.25, Math.sin(targetAngle) * 0.85);
    const mid = start.clone().lerp(end, 0.5);
    mid.x *= 0.65;
    mid.z *= 0.65;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    curves.push(curve);

    const fiber = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, 0.016, 6, false),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? COLORS.klein : COLORS.sage,
        transparent: true,
        opacity: isDark ? 0.35 : 0.28,
      })
    );
    group.add(fiber);

    const spark = createGlowOrb(i % 2 === 0 ? COLORS.gold : COLORS.sage, 0.07, isDark);
    group.add(spark);
    sparks.push({ orb: spark, curveIdx: i, phase: i / 12 });
  }

  const lBot = createMuseumLabel('Billions of Mindless Neurons (Rules)', HEX.cobalt, isDark);
  lBot.position.set(0, -1.95, 2.75);
  const lTop = createMuseumLabel('Emergent Conscious Mind (“I”)', HEX.gold, isDark);
  lTop.position.set(0, 2.3, 0);
  group.add(lBot, lTop);

  return {
    group,
    cameraPos: [0.6, 2.2, 6.8],
    targetPos: [0, -0.1, 0],
    update: (t) => {
      knot.rotation.y = t * 0.55;
      knot.rotation.x = Math.sin(t * 0.4) * 0.22;
      aura.rotation.z = -t * 0.4;
      sparks.forEach((s) => {
        const u = (Math.max(0, t) * 0.48 + s.phase) % 1;
        s.orb.position.copy(curves[s.curveIdx].getPoint(u));
      });
    },
  };
}

/* ============================================================================
   GUIDE 3D FIGURE 2: FORMAL SYSTEM CHESSBOARD + MODUS PONENS LOGIC MACHINE
   ============================================================================ */
export function buildFormalChessWorld(isDark: boolean): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.1, 5.6));

  // 4×4 Sculpted Architectural Ivory & Obsidian Chessboard Frame
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0, -1.55, 0.25);

  const frame = createBrassBox(4.3, 0.22, 4.3, COLORS.walnut, { radius: 0.08, metalness: 0.25 });
  frame.position.y = -0.16;
  boardGroup.add(frame);

  const sqSize = 0.92;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const light = (r + c) % 2 === 0;
      const tile = createBrassBox(
        sqSize - 0.04,
        0.12,
        sqSize - 0.04,
        light ? COLORS.ivory : 0x1a1e2b,
        { radius: 0.03, metalness: light ? 0.15 : 0.45, roughness: 0.22 }
      );
      tile.position.set((c - 1.5) * sqSize, 0, (r - 1.5) * sqSize);
      boardGroup.add(tile);
    }
  }

  // Sculpted Brass Bishop Piece gliding along its Legal Diagonal Rule!
  const bishop = new THREE.Group();
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: COLORS.gold,
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 1,
  });
  const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.14, 24), brassMat);
  const bStem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 0.58, 20), brassMat);
  bStem.position.y = 0.35;
  const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), brassMat);
  bHead.scale.set(0.95, 1.3, 0.95);
  bHead.position.y = 0.74;
  const bTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), brassMat);
  bTip.position.y = 0.98;
  bishop.add(bBase, bStem, bHead, bTip);
  bishop.position.set(-1.38, 0.14, 1.38);
  boardGroup.add(bishop);

  // Glowing Emerald Diagonal Rule Path on the Chessboard
  const diagPath = createBrassBox(4.0, 0.03, 0.12, COLORS.sage, {
    radius: 0.01,
    emissive: isDark ? 1.2 : 0.35,
  });
  diagPath.position.set(0, 0.08, 0);
  diagPath.rotation.y = Math.PI / 4;
  boardGroup.add(diagPath);

  // Sculpted Obsidian Tower Rook standing on corner
  const rook = new THREE.Group();
  const darkMat = new THREE.MeshPhysicalMaterial({ color: COLORS.klein, metalness: 0.6, roughness: 0.22, clearcoat: 1 });
  const rBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 20), darkMat);
  const rTower = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.55, 20), darkMat);
  rTower.position.y = 0.34;
  const rCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.16, 8), darkMat);
  rCrown.position.y = 0.66;
  rook.add(rBase, rTower, rCrown);
  rook.position.set(1.38, 0.14, 1.38);
  boardGroup.add(rook);

  group.add(boardGroup);

  // Hovering Formal Logic Crystals above board: Axiom [A] + Rule [A→B] ⟹ Theorem [⊢ B]
  const logicSpecs = [
    { txt: 'A', x: -2.05, lblY: 1.92, bg: '#152038', fg: '#60a5fa', label: 'Axiom' },
    { txt: '→', x: 0, lblY: 2.28, bg: '#261e12', fg: '#f0b444', label: 'Inference Rule' },
    { txt: 'B', x: 2.05, lblY: 1.92, bg: '#0f2b27', fg: '#34d3a8', label: 'Proven Theorem!' },
  ];
  const logicBlocks: THREE.Mesh[] = [];
  logicSpecs.forEach((ls) => {
    const tex = createLetterTexture(ls.txt, ls.bg, ls.fg, ls.fg);
    const blk = createBrassBox(0.78, 0.78, 0.26, 0xffffff, { radius: 0.08, map: tex });
    blk.position.set(ls.x, 1.25, -0.35);
    group.add(blk);
    logicBlocks.push(blk);

    const lbl = createMuseumLabel(ls.label, ls.fg, isDark);
    lbl.position.set(ls.x, ls.lblY, -0.35);
    group.add(lbl);
  });

  const boardLbl = createMuseumLabel('Legal Move = Valid Rule of Inference', HEX.sage, isDark);
  boardLbl.position.set(0, -1.9, 2.65);
  group.add(boardLbl);

  return {
    group,
    cameraPos: [2.2, 3.1, 7.3],
    targetPos: [0, -0.1, 0],
    update: (t) => {
      // Glide Bishop smoothly back and forth strictly along its legal diagonal!
      const slide = Math.sin(t * 1.1) * 1.32;
      bishop.position.set(slide, 0.14, -slide);
      logicBlocks.forEach((b, idx) => {
        b.position.y = 1.25 + Math.sin(t * 2.1 + idx * 0.9) * 0.08;
      });
    },
  };
}

/* ============================================================================
   GUIDE 3D FIGURE 3: GÖDEL'S GAP — ALL TRUTHS SPHERE VS PROVABILITY VAULT
   ============================================================================ */
export function buildGodelTruthDomeWorld(isDark: boolean): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.25, 5.6));

  // Outer Translucent Sphere: "All Mathematical Truths"
  const outerRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.024, 14, 72),
    new THREE.MeshStandardMaterial({
      color: COLORS.gold,
      emissive: COLORS.gold,
      emissiveIntensity: isDark ? 0.9 : 0.3,
      roughness: 0.25,
    })
  );
  outerRing1.position.y = 0.2;
  const outerRing2 = outerRing1.clone();
  outerRing2.rotation.x = Math.PI / 2;
  const outerShell = new THREE.Mesh(
    new THREE.SphereGeometry(2.34, 36, 28),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.gold,
      transparent: true,
      opacity: isDark ? 0.07 : 0.08,
      roughness: 0.12,
      metalness: 0.1,
      depthWrite: false,
    })
  );
  outerShell.position.y = 0.2;
  group.add(outerRing1, outerRing2, outerShell);

  // Inner Cobalt Glass Vault: "What Your Formal System Can Prove"
  const innerVault = new THREE.Group();
  innerVault.position.set(-0.45, 0.15, 0);
  const vaultBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 2.05, 2.05),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.klein,
      transparent: true,
      opacity: isDark ? 0.18 : 0.15,
      roughness: 0.12,
      metalness: 0.2,
      depthWrite: false,
    })
  );
  const vaultEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.06, 2.06, 2.06)),
    new THREE.LineBasicMaterial({ color: COLORS.klein })
  );
  innerVault.add(vaultBox, vaultEdges);

  // Proven Theorem Gems nestled safely inside the Vault
  const theoremCoords: [number, number, number][] = [
    [-0.5, -0.4, 0.3],
    [0.45, -0.35, -0.25],
    [0.1, 0.45, 0.35],
    [-0.4, 0.35, -0.4],
    [0.35, 0.1, 0.15],
  ];
  theoremCoords.forEach(([x, y, z]) => {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshPhysicalMaterial({
        color: COLORS.sage,
        emissive: COLORS.sage,
        emissiveIntensity: isDark ? 0.85 : 0.25,
        roughness: 0.18,
      })
    );
    gem.position.set(x, y, z);
    innerVault.add(gem);
  });
  group.add(innerVault);

  // Gödel's Unprovable True Statement G — INSIDE Truth Sphere, OUTSIDE Provability Vault!
  const godelStar = new THREE.Group();
  godelStar.position.set(1.42, 0.42, 0.35);
  const starCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.32, 0),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.coral,
      emissive: COLORS.coral,
      emissiveIntensity: isDark ? 1.35 : 0.45,
      roughness: 0.14,
      metalness: 0.35,
      toneMapped: !isDark,
    })
  );
  const starHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.025, 12, 48),
    new THREE.MeshStandardMaterial({
      color: COLORS.gold,
      emissive: COLORS.gold,
      emissiveIntensity: isDark ? 1.15 : 0.35,
      toneMapped: !isDark,
    })
  );
  godelStar.add(starCore, starHalo);
  group.add(godelStar);

  const lblOuter = createMuseumLabel('All Mathematical Truths', HEX.gold, isDark);
  lblOuter.position.set(0, 2.72, 0);
  const lblInner = createMuseumLabel('Provable by Rules', HEX.cobalt, isDark);
  lblInner.position.set(-0.45, -1.25, 0.85);
  const lblGodel = createMuseumLabel('True, Yet Unprovable (G)', HEX.vermilion, isDark);
  lblGodel.position.set(1.55, 1.15, 0.35);
  group.add(lblOuter, lblInner, lblGodel);

  return {
    group,
    cameraPos: [0.8, 1.9, 6.8],
    targetPos: [0.1, 0.25, 0],
    update: (t) => {
      outerRing1.rotation.y = t * 0.25;
      outerRing2.rotation.z = t * 0.18;
      innerVault.rotation.y = Math.sin(t * 0.35) * 0.18;
      starCore.rotation.y = t * 1.1;
      starCore.rotation.x = t * 0.7;
      starHalo.rotation.x = t * 0.9;
      starHalo.rotation.y = t * 0.6;
      godelStar.position.y = 0.42 + Math.sin(t * 2.2) * 0.12;
    },
  };
}
