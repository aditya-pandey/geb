import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  BuiltGEBWorld,
  COLORS,
  GEBInteractiveState,
  HEX,
  createBrassBox,
  createGalleryPedestal,
  createGlowOrb,
  createLetterTexture,
  createMuseumLabel,
} from './gebSceneUtils';

/* ============================================================================
   HERO COVER & ACT VII B: THE ETERNAL GOLDEN BRAID + 3D MÖBIUS SCULPTURE
   ============================================================================ */
export function buildHeroGoldenBraidWorld(isDark: boolean): BuiltGEBWorld {
  const group = new THREE.Group();

  const uSegs = 160;
  const vSegs = 24;
  const R = 2.25;
  const halfW = 0.56;

  const evalMobius = (u: number, v: number, target = new THREE.Vector3()) => {
    const hu = u * 0.5;
    const r = R + v * Math.cos(hu);
    return target.set(r * Math.cos(u), v * Math.sin(hu), r * Math.sin(u));
  };

  const pos: number[] = [];
  const cols: number[] = [];
  const idx: number[] = [];
  const cBrass = new THREE.Color(COLORS.brass);
  const cGold = new THREE.Color(COLORS.gold);
  const cTeal = new THREE.Color(COLORS.teal);

  for (let i = 0; i <= uSegs; i++) {
    const u = (i / uSegs) * Math.PI * 2;
    for (let j = 0; j <= vSegs; j++) {
      const vn = j / vSegs;
      const v = (vn * 2 - 1) * halfW;
      const p = evalMobius(u, v);
      pos.push(p.x, p.y, p.z);
      const d = Math.abs(vn - 0.5) * 2;
      const c =
        d < 0.16
          ? cTeal.clone().lerp(cBrass, d / 0.16)
          : cBrass.clone().lerp(cGold, (d - 0.16) / 0.84);
      cols.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const a = i * (vSegs + 1) + j;
      const b = (i + 1) * (vSegs + 1) + j;
      const c = (i + 1) * (vSegs + 1) + (j + 1);
      const d = i * (vSegs + 1) + (j + 1);
      idx.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const ribbon = new THREE.Mesh(
    geo,
    new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      metalness: 0.78,
      roughness: 0.18,
      clearcoat: 1,
    })
  );
  ribbon.castShadow = true;
  group.add(ribbon);

  // Continuous 4π Cobalt Edge Rim
  const edgePts: THREE.Vector3[] = [];
  for (let i = 0; i <= 180; i++) {
    edgePts.push(evalMobius((i / 180) * Math.PI * 4, halfW));
  }
  const edgeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts, true), 220, 0.034, 10, true),
    new THREE.MeshStandardMaterial({
      color: COLORS.klein,
      emissive: COLORS.klein,
      emissiveIntensity: isDark ? 1.0 : 0.25,
      toneMapped: !isDark,
    })
  );
  group.add(edgeMesh);

  // Three Braided Satellite Orbs (Bach · Escher · Gödel)
  const traveler = createGlowOrb(COLORS.coral, 0.17, isDark);
  const bachOrb = createGlowOrb(COLORS.klein, 0.12, isDark);
  const escherOrb = createGlowOrb(COLORS.sage, 0.12, isDark);
  group.add(traveler, bachOrb, escherOrb);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(3.35, 0.015, 12, 96),
    new THREE.MeshStandardMaterial({
      color: COLORS.brass,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.5,
    })
  );
  halo.rotation.x = Math.PI * 0.42;
  group.add(halo);

  const pNow = new THREE.Vector3();
  const pU = new THREE.Vector3();
  const pV = new THREE.Vector3();
  const tU = new THREE.Vector3();
  const tV = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  return {
    group,
    cameraPos: [0.6, 2.7, 6.8],
    targetPos: [0, -0.1, 0],
    update: (t) => {
      group.rotation.y = t * 0.14;
      halo.rotation.z = -t * 0.18;

      const u = (Math.max(0, t) * 0.72) % (Math.PI * 4);
      evalMobius(u, 0, pNow);
      evalMobius(u + 0.01, 0, pU);
      evalMobius(u, 0.01, pV);
      tU.subVectors(pU, pNow).normalize();
      tV.subVectors(pV, pNow).normalize();
      nrm.crossVectors(tU, tV).normalize();
      traveler.position.copy(pNow).addScaledVector(nrm, 0.22);

      evalMobius((u + (Math.PI * 4) / 3) % (Math.PI * 4), 0.3, bachOrb.position);
      evalMobius((u + (Math.PI * 8) / 3) % (Math.PI * 4), -0.3, escherOrb.position);
    },
  };
}

/* ============================================================================
   ACT V 3D WORLD: BRASS CRYPTOGRAPH PRISM CONVERTING TNT SYMBOLS → SPY NUMBERS
   ============================================================================ */
const GODEL_CODES: Record<string, number> = {
  '0': 666,
  S: 123,
  '=': 111,
  '+': 112,
  '(': 362,
  ')': 323,
  '∀': 626,
  a: 262,
  ':': 636,
  '~': 223,
};

export function buildAct5CipherWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.25, 6.5));

  const syms = initialState.tntFormula
    .split('')
    .filter((c) => GODEL_CODES[c])
    .slice(0, 11);
  const spacing = Math.min(0.84, 6.2 / Math.max(2, syms.length));
  const startX = -((syms.length - 1) * spacing) / 2;

  // Sculpted Cryptograph Base Desk + Central Sapphire Optical Prism Bar
  const desk = createBrassBox(7.0, 0.26, 2.8, isDark ? 0x161a26 : 0xe4ded2, {
    radius: 0.1,
    metalness: 0.62,
  });
  desk.position.set(0, -1.95, 0);
  group.add(desk);

  const prismBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 6.8, 3),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.klein,
      emissive: COLORS.klein,
      emissiveIntensity: isDark ? 0.55 : 0.15,
      transparent: true,
      opacity: 0.58,
      roughness: 0.08,
      clearcoat: 1,
    })
  );
  prismBar.rotation.z = Math.PI / 2;
  prismBar.position.set(0, -1.25, 0.18);
  group.add(prismBar);

  const towers: THREE.Mesh[] = [];
  const beamOrbs: { orb: THREE.Group; x: number; phase: number }[] = [];

  syms.forEach((s, idx) => {
    const x = startX + idx * spacing;
    const code = GODEL_CODES[s] ?? 111;

    // Front Slot: Carved Logic Symbol Tile
    const texSym = createLetterTexture(s, '#151926', '#f0b444', '#c47f12');
    const symBlock = createBrassBox(0.56, 0.64, 0.2, 0xffffff, { radius: 0.06, map: texSym });
    symBlock.position.set(x, -1.42, 0.96);
    symBlock.rotation.x = -0.18;
    group.add(symBlock);

    // Back Slot: Glowing 3-Digit Spy Number Crystal Pillar
    const h = 0.65 + (code / 666) * 2.15;
    const col = code > 500 ? COLORS.gold : code > 250 ? COLORS.klein : COLORS.sage;
    const texCode = createLetterTexture(String(code), '#101828', '#f5f6fa', '#609aff');
    const pillar = createBrassBox(0.52, h, 0.52, col, {
      radius: 0.08,
      emissive: isDark ? 0.48 : 0.12,
    });
    pillar.position.set(x, -1.8 + h / 2, -0.68);
    group.add(pillar);
    towers.push(pillar);

    // Code cap tile on top of each crystal pillar
    const capTile = createBrassBox(0.54, 0.44, 0.16, 0xffffff, { radius: 0.05, map: texCode });
    capTile.position.set(x, -1.8 + h + 0.34, -0.68);
    group.add(capTile);

    // Optical transmission photon shooting from Symbol -> Prism -> Spy Number!
    const pOrb = createGlowOrb(COLORS.gold, 0.075, isDark);
    group.add(pOrb);
    beamOrbs.push({ orb: pOrb, x, phase: idx / Math.max(1, syms.length) });
  });

  // Holographic Two-Level Proof Plane (illuminates cleanly on 3D Flip!)
  const proofPlane = new THREE.Mesh(
    new RoundedBoxGeometry(6.8, 3.1, 0.08, 2, 0.03),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.klein,
      emissive: COLORS.klein,
      emissiveIntensity: isDark ? 0.38 : 0.12,
      transparent: true,
      opacity: isDark ? 0.14 : 0.16,
      clearcoat: 1,
      depthWrite: false,
    })
  );
  proofPlane.position.set(0, 0.05, -1.65);
  group.add(proofPlane);

  const lFront = createMuseumLabel('Logic Formula Tiles → Prism → Giant Integer', HEX.gold, isDark);
  lFront.position.set(0, -2.05, 1.85);
  const lProof = createMuseumLabel('Hidden Level: Arithmetic Checks Proof(p, f)!', HEX.cobalt, isDark);
  lProof.position.set(0, 1.75, -1.65);
  group.add(lFront, lProof);

  let lastFlip = initialState.twoLevelFlip;
  let flipTimer = 0;

  return {
    group,
    cameraPos: [0.3, 2.1, 7.8],
    targetPos: [0, -0.1, 0],
    update: (t, dt, liveState, camera, _target, userInteracting) => {
      if (liveState.twoLevelFlip !== lastFlip) {
        lastFlip = liveState.twoLevelFlip;
        flipTimer = 1.4;
      }
      if (flipTimer > 0 && !userInteracting) {
        flipTimer = Math.max(0, flipTimer - dt);
        const goal = liveState.twoLevelFlip
          ? new THREE.Vector3(-4.9, 3.1, 5.6)
          : new THREE.Vector3(0.3, 2.1, 7.8);
        camera.position.lerp(goal, 1 - Math.exp(-4.5 * dt));
      }

      beamOrbs.forEach((bo) => {
        const u = (Math.max(0, t) * 0.8 + bo.phase) % 1;
        bo.orb.position.set(bo.x, -1.25 + Math.sin(u * Math.PI) * 0.22, 0.9 - u * 1.55);
      });
      towers.forEach((tw, i) => {
        tw.scale.y = 1 + Math.sin(t * 2 + i * 0.5) * 0.03;
      });
      proofPlane.visible = liveState.twoLevelFlip;
      lProof.visible = liveState.twoLevelFlip;
    },
  };
}

/* ============================================================================
   ACT VI 3D WORLD: NUCLEOTIDE DNA QUINE + CRYSTAL RULEBOOK VAULT (TNT + G')
   ============================================================================ */
export function buildAct6DnaIncompletenessWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.3, 6.2));

  // ----- MODE B: CRYSTAL RULEBOOK VAULT (TNT) WITH EXPANDING AXIOM SHIELDS -----
  if (initialState.act6Mode === 'spheres') {
    // Sculpted 3D Book / Rulebook Core ("TNT") inside the Vault!
    const vaultCore = new THREE.Group();
    const coverTex = createLetterTexture('TNT', '#14203b', '#f0b444', '#609aff');
    const book = createBrassBox(1.15, 1.45, 0.42, 0xffffff, { radius: 0.08, map: coverTex });
    vaultCore.add(book);
    group.add(vaultCore);

    const shellCount = 1 + initialState.patchCount;
    for (let i = 0; i < shellCount; i++) {
      const r = 1.28 + i * 0.52;
      const col = i === 0 ? COLORS.gold : i === 1 ? COLORS.sage : COLORS.klein;
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(r, 40, 40),
        new THREE.MeshPhysicalMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: isDark ? 0.16 : 0.06,
          transparent: true,
          opacity: Math.max(0.1, 0.22 - i * 0.03),
          roughness: 0.08,
          clearcoat: 1,
          depthWrite: false,
        })
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.024, 14, 72),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: isDark ? 1.0 : 0.3 })
      );
      ring.rotation.x = Math.PI / 2 + i * 0.32;
      group.add(shell, ring);
    }

    // Radiant Unprovable Gödel Crystal G^(k) ALWAYS orbiting OUTSIDE every added Axiom Shield!
    const outerR = 1.28 + shellCount * 0.52 + 0.34;
    const godelCrystal = new THREE.Group();
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshPhysicalMaterial({
        color: COLORS.coral,
        emissive: COLORS.coral,
        emissiveIntensity: isDark ? 1.5 : 0.45,
        clearcoat: 1,
        toneMapped: !isDark,
      })
    );
    const orbitTrack = new THREE.Mesh(
      new THREE.TorusGeometry(outerR, 0.014, 10, 80),
      new THREE.MeshBasicMaterial({ color: COLORS.coral, transparent: true, opacity: 0.38 })
    );
    orbitTrack.rotation.x = Math.PI / 2;
    group.add(orbitTrack);
    godelCrystal.add(gem);
    group.add(godelCrystal);

    const gName = initialState.patchCount === 0 ? 'G' : `G${'′'.repeat(initialState.patchCount)}`;
    const gLbl = createMuseumLabel(`${gName} · True Yet Outside!`, HEX.vermilion, isDark);
    gLbl.position.set(0, 0.42, 0);
    godelCrystal.add(gLbl);

    const sysLbl = createMuseumLabel(
      `Rulebook: TNT${initialState.patchCount > 0 ? ` + ${initialState.patchCount} Axiom Patch` : ''}`,
      HEX.gold,
      isDark
    );
    sysLbl.position.set(0, -1.95, 1.8);
    group.add(sysLbl);

    return {
      group,
      cameraPos: [0.4, 2.5, 8.2],
      targetPos: [0, -0.1, 0],
      update: (t, _dt, liveState) => {
        vaultCore.rotation.y = Math.sin(t * 0.8) * 0.45;
        const broken = liveState.incompState === 'contradiction';
        vaultCore.position.x = broken ? Math.sin(t * 48) * 0.12 : 0;

        const a = Math.max(0, t) * 0.72;
        godelCrystal.position.set(Math.cos(a) * outerR, Math.sin(t * 1.4) * 0.35, Math.sin(a) * outerR);
        gem.rotation.y = t * 1.8;
      },
    };
  }

  // ----- MODE A: DETAILED NUCLEOTIDE 3D DNA DOUBLE HELIX (CODE vs. DATA) -----
  const dnaGroup = new THREE.Group();
  dnaGroup.position.x = -0.6;
  const pairs = 18;
  const hTotal = 4.0;
  const rHelix = 0.82;
  const basePairs = [
    [COLORS.gold, COLORS.coral],
    [COLORS.klein, COLORS.sage],
  ];

  const s1Pts: THREE.Vector3[] = [];
  const s2Pts: THREE.Vector3[] = [];

  for (let i = 0; i < pairs; i++) {
    const u = i / (pairs - 1);
    const y = -hTotal / 2 + u * hTotal;
    const angle = u * Math.PI * 3.4;
    const p1 = new THREE.Vector3(Math.cos(angle) * rHelix, y, Math.sin(angle) * rHelix);
    const p2 = new THREE.Vector3(-Math.cos(angle) * rHelix, y, -Math.sin(angle) * rHelix);
    s1Pts.push(p1);
    s2Pts.push(p2);

    const [colA, colB] = basePairs[i % 2];
    const mid = new THREE.Vector3(0, y, 0);

    // Two color-coded half-rungs meeting cleanly at the hydrogen bond center!
    [
      [p1, mid, colA],
      [p2, mid, colB],
    ].forEach(([a, b, col]) => {
      const va = a as THREE.Vector3;
      const vb = b as THREE.Vector3;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, va.distanceTo(vb), 10),
        new THREE.MeshPhysicalMaterial({ color: col as number, emissive: col as number, emissiveIntensity: isDark ? 0.5 : 0.14, clearcoat: 1 })
      );
      seg.position.copy(va).lerp(vb, 0.5);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
      dnaGroup.add(seg);
    });

    // Spherical phosphate-sugar beads along both backbones
    [p1, p2].forEach((pt, sIdx) => {
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 14, 14),
        new THREE.MeshPhysicalMaterial({
          color: sIdx === 0 ? COLORS.gold : COLORS.klein,
          metalness: 0.78,
          roughness: 0.18,
          clearcoat: 1,
        })
      );
      bead.position.copy(pt);
      dnaGroup.add(bead);
    });
  }

  const bb1 = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s1Pts), 96, 0.068, 12, false),
    new THREE.MeshPhysicalMaterial({ color: COLORS.gold, metalness: 0.85, roughness: 0.18 })
  );
  const bb2 = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s2Pts), 96, 0.068, 12, false),
    new THREE.MeshPhysicalMaterial({ color: COLORS.klein, metalness: 0.85, roughness: 0.18 })
  );
  dnaGroup.add(bb1, bb2);
  group.add(dnaGroup);

  // Ribosome Scanner Ring + Folding Beaded 3D Protein Chain (Active CODE) vs Twin DNA Copy (Passive DATA)
  const scannerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.065, 16, 48),
    new THREE.MeshStandardMaterial({ color: COLORS.sage, emissive: COLORS.sage, emissiveIntensity: isDark ? 1.3 : 0.4, toneMapped: !isDark })
  );
  scannerRing.rotation.x = Math.PI / 2;
  scannerRing.position.x = -0.6;
  group.add(scannerRing);

  const proteinChain = new THREE.Group();
  proteinChain.position.set(1.85, 0, 0);
  const aminoCols = [COLORS.sage, COLORS.gold, COLORS.klein, COLORS.coral];
  for (let k = 0; k < 14; k++) {
    const a = k * 0.65;
    const amino = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 18, 18),
      new THREE.MeshPhysicalMaterial({
        color: aminoCols[k % 4],
        emissive: aminoCols[k % 4],
        emissiveIntensity: isDark ? 0.45 : 0.12,
        clearcoat: 1,
      })
    );
    amino.position.set(Math.cos(a) * 0.58, -1.25 + k * 0.2, Math.sin(a) * 0.58);
    proteinChain.add(amino);
  }
  group.add(proteinChain);

  const ghostClone = dnaGroup.clone();
  ghostClone.position.set(1.85, 0, 0);
  ghostClone.scale.setScalar(0.84);
  group.add(ghostClone);

  const lDna = createMuseumLabel('DNA Strand (1 Blueprint)', HEX.gold, isDark);
  lDna.position.set(-0.6, -2.05, 0.9);
  const lOut = createMuseumLabel('Builds Proteins (Code) ↔ Clones Self (Data)', HEX.sage, isDark);
  lOut.position.set(1.85, -2.05, 0.9);
  group.add(lDna, lOut);

  return {
    group,
    cameraPos: [0.9, 1.3, 7.8],
    targetPos: [0.55, -0.1, 0],
    update: (t, _dt, liveState) => {
      dnaGroup.rotation.y = t * 0.62;
      ghostClone.rotation.y = t * 0.62;
      proteinChain.rotation.y = -t * 0.55;
      scannerRing.position.y = Math.sin(t * 1.1) * 1.68;

      const isCode = liveState.dnaMode === 'code';
      proteinChain.visible = isCode;
      ghostClone.visible = !isCode;

      const rm = scannerRing.material as THREE.MeshStandardMaterial;
      rm.color.setHex(isCode ? COLORS.sage : COLORS.gold);
      rm.emissive.setHex(isCode ? COLORS.sage : COLORS.gold);
    },
  };
}

/* ============================================================================
   ACT VII 3D WORLD: 3-SEGMENT ANTS ON GLOWING PHEROMONE NEST + MACRO THOUGHT CLOUDS
   ============================================================================ */
function buildSculptedAnt(mat: THREE.Material): THREE.Group {
  const ant = new THREE.Group();
  const abdomen = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), mat);
  abdomen.scale.set(0.85, 0.8, 1.3);
  abdomen.position.z = -0.11;
  const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), mat);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), mat);
  head.position.z = 0.095;
  ant.add(abdomen, thorax, head);
  return ant;
}

export function buildAct7AntColonyMobiusWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  if (initialState.act7Mode === 'mobius') {
    return buildHeroGoldenBraidWorld(isDark);
  }

  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.15, 6.4));

  const mound = new THREE.Mesh(
    new THREE.SphereGeometry(5.6, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.28),
    new THREE.MeshStandardMaterial({
      color: isDark ? 0x1a1714 : 0xe3dac9,
      roughness: 0.78,
      metalness: 0.06,
    })
  );
  mound.position.y = -5.75;
  mound.receiveShadow = true;
  group.add(mound);

  const hubConfigs = [
    { x: -1.85, z: 0.65, col: COLORS.klein, hex: HEX.cobalt, name: 'ACTIVE SYMBOL: “BACH”' },
    { x: 0.0, z: -1.35, col: COLORS.gold, hex: HEX.gold, name: 'ACTIVE SYMBOL: “CURIOUS”' },
    { x: 1.85, z: 0.65, col: COLORS.sage, hex: HEX.sage, name: 'ACTIVE SYMBOL: “HELLO!”' },
  ];

  // Etched glowing pheromone trail rings directly hugging the mound + Emergent Thought Clouds!
  const symbolClouds: THREE.Group[] = [];
  const symbolLabels: THREE.Object3D[] = [];
  hubConfigs.forEach((hc) => {
    const r2 = hc.x * hc.x + hc.z * hc.z;
    const baseY = -5.75 + Math.sqrt(Math.max(1, 5.6 * 5.6 - r2));

    const trailRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.025, 10, 48),
      new THREE.MeshStandardMaterial({
        color: hc.col,
        emissive: hc.col,
        emissiveIntensity: isDark ? 0.9 : 0.25,
        transparent: true,
        opacity: 0.55,
      })
    );
    trailRing.rotation.x = Math.PI / 2;
    trailRing.position.set(hc.x, baseY - 0.05, hc.z);
    group.add(trailRing);

    const cg = new THREE.Group();
    cg.position.set(hc.x, 0.55, hc.z);
    const orb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 2),
      new THREE.MeshPhysicalMaterial({
        color: hc.col,
        emissive: hc.col,
        emissiveIntensity: isDark ? 0.72 : 0.22,
        transparent: true,
        opacity: 0.3,
        clearcoat: 1,
        depthWrite: false,
      })
    );
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.84, 1),
      new THREE.MeshBasicMaterial({ color: hc.col, wireframe: true, transparent: true, opacity: 0.42 })
    );
    cg.add(orb, wire);
    group.add(cg);
    symbolClouds.push(cg);

    const lbl = createMuseumLabel(hc.name, hc.hex, isDark);
    lbl.position.set(hc.x, 1.55, hc.z);
    group.add(lbl);
    symbolLabels.push(lbl);
  });

  // 72 Sculpted 3-Segment Ants scurrying around pheromone tracks!
  const antMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0xf0b444 : 0x261a12,
    emissive: isDark ? 0x92400e : 0x000000,
    emissiveIntensity: isDark ? 0.35 : 0,
    roughness: 0.32,
  });

  const ants = Array.from({ length: 72 }, (_, i) => {
    const ant = buildSculptedAnt(antMat);
    group.add(ant);
    return {
      mesh: ant,
      hubIdx: i % 3,
      angle: (i / 72) * Math.PI * 2,
      rad: 0.55 + (i % 6) * 0.18,
      speed: 0.62 + (i % 5) * 0.2,
    };
  });

  let lastZoom = initialState.antZoom;
  let zoomFly = 0;

  return {
    group,
    cameraPos: [0, 4.1, 6.2],
    targetPos: [0, -0.45, 0],
    update: (t, dt, liveState, camera, _target, userInteracting) => {
      const macro = liveState.antZoom / 100;
      if (Math.abs(liveState.antZoom - lastZoom) > 0.5) {
        lastZoom = liveState.antZoom;
        zoomFly = 0.85;
      }
      if (zoomFly > 0 && !userInteracting) {
        zoomFly = Math.max(0, zoomFly - dt);
        const desired = new THREE.Vector3(0, 1.25 + macro * 5.0, 2.8 + macro * 5.2);
        camera.position.lerp(desired, 1 - Math.exp(-5 * dt));
      }

      ants.forEach((a) => {
        a.angle += dt * a.speed;
        const hub = hubConfigs[a.hubIdx];
        const x = hub.x + Math.cos(a.angle) * a.rad;
        const z = hub.z + Math.sin(a.angle) * a.rad;
        const r2 = x * x + z * z;
        const y = -5.75 + Math.sqrt(Math.max(1, 5.6 * 5.6 - r2)) + 0.06;
        a.mesh.position.set(x, y, z);
        a.mesh.rotation.y = -a.angle;
      });

      symbolClouds.forEach((sc, idx) => {
        sc.visible = macro > 0.22;
        sc.scale.setScalar(0.35 + macro * 0.85);
        sc.rotation.y = t * 0.5 + idx;
      });
      symbolLabels.forEach((lbl) => {
        lbl.visible = macro > 0.38;
      });
    },
  };
}

/* ============================================================================
   ACT VIII 3D WORLD: VIDEO CAMERA POINTED AT MONITOR ("I") + BLOOP CLOCKWORK CAGE
   ============================================================================ */
export function buildAct8BloopMirrorWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();

  // ----- MODE A: 3D BLOOP CLOCKWORK STOPWATCH CAGE vs. FLOOP COSMIC SPIRAL -----
  if (initialState.act8Mode === 'bloop') {
    group.add(createGalleryPedestal(isDark, -2.25, 6.2));
    const isBounded = initialState.loopKind === 'bloop';

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const u = i / 96;
      const a = u * Math.PI * 6;
      const r = isBounded ? 1.8 : 2.35 * (1 - u * 0.65);
      const y = -1.7 + u * 3.35;
      pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const trackCol = isBounded ? COLORS.sage : initialState.loopKind === 'floop-inf' ? COLORS.vermilion : COLORS.klein;
    const track = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 140, 0.055, 10, false),
      new THREE.MeshStandardMaterial({ color: trackCol, emissive: trackCol, emissiveIntensity: isDark ? 0.95 : 0.3, toneMapped: !isDark })
    );
    group.add(track);

    let gear: THREE.Group | null = null;
    if (isBounded) {
      // Solid Bronze Ceiling Stopper Plate + Rotating Brass Cogwheel!
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(2.25, 2.25, 0.18, 48),
        new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.88, roughness: 0.18, transparent: true, opacity: 0.8 })
      );
      cap.position.y = 1.88;
      group.add(cap);

      gear = new THREE.Group();
      gear.position.y = 2.04;
      const hub = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.1, 12, 32), new THREE.MeshPhysicalMaterial({ color: COLORS.gold, metalness: 0.9, roughness: 0.18 }));
      hub.rotation.x = Math.PI / 2;
      gear.add(hub);
      for (let tTooth = 0; tTooth < 12; tTooth++) {
        const a = (tTooth / 12) * Math.PI * 2;
        const tooth = createBrassBox(0.22, 0.14, 0.24, COLORS.gold, { radius: 0.03, metalness: 0.9 });
        tooth.position.set(Math.cos(a) * 0.98, 0, Math.sin(a) * 0.98);
        tooth.rotation.y = -a;
        gear.add(tooth);
      }
      group.add(gear);

      const capLbl = createMuseumLabel('BlooP Ceiling Stopper (Always Halts!)', HEX.sage, isDark);
      capLbl.position.set(0, -1.95, 2.5);
      group.add(capLbl);
    } else {
      const infLbl = createMuseumLabel(
        initialState.loopKind === 'floop-inf' ? 'FlooP Open Top — Loops Forever!' : 'FlooP Open Search — Halts When Found!',
        initialState.loopKind === 'floop-inf' ? HEX.vermilion : HEX.cobalt,
        isDark
      );
      infLbl.position.set(0, -1.95, 2.5);
      group.add(infLbl);
    }

    const runner = createGlowOrb(COLORS.gold, 0.2, isDark);
    group.add(runner);

    return {
      group,
      cameraPos: [0.5, 2.5, 7.8],
      targetPos: [0, 0, 0],
      update: (t, _dt, liveState) => {
        const norm =
          liveState.loopKind === 'bloop'
            ? Math.min(1, liveState.loopStep / 12)
            : liveState.loopKind === 'floop-good'
            ? Math.min(1, liveState.loopStep / 18)
            : (Math.max(0, t) * 0.32) % 1;
        runner.position.copy(curve.getPoint(norm));
        if (gear) gear.rotation.y = t * 0.8;
      },
    };
  }

  // ----- MODE B: 3D VIDEO CAMERA ON TRIPOD POINTED AT ITS OWN MONITOR -> INFINITE "I" LOOP! -----
  group.add(createGalleryPedestal(isDark, -2.25, 6.4));

  // 1. Sculpted 3D Retro-Modern Brass & Obsidian Video Camera on Tripod (Foreground Left)
  const camGroup = new THREE.Group();
  camGroup.position.set(-2.35, -0.55, 2.45);
  camGroup.lookAt(0, -0.1, -0.8);

  const camBody = createBrassBox(0.76, 0.56, 1.05, isDark ? 0x1e2230 : 0x2d3240, { radius: 0.08, metalness: 0.65 });
  const lensBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.42, 24),
    new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.9, roughness: 0.16, clearcoat: 1 })
  );
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.z = 0.65;
  const lensGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.19, 24),
    new THREE.MeshStandardMaterial({ color: COLORS.klein, emissive: COLORS.klein, emissiveIntensity: isDark ? 1.5 : 0.5 })
  );
  lensGlass.position.z = 0.87;
  // Twin film reels on top of camera for iconic silhouette!
  [-0.22, 0.24].forEach((rz) => {
    const reel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24),
      new THREE.MeshPhysicalMaterial({ color: COLORS.gold, metalness: 0.85, roughness: 0.2 })
    );
    reel.rotation.z = Math.PI / 2;
    reel.position.set(0, 0.42, rz);
    camGroup.add(reel);
  });
  camGroup.add(camBody, lensBarrel, lensGlass);
  group.add(camGroup);

  // Camera Tripod Legs resting cleanly on the pedestal
  const tripodTop = new THREE.Vector3(-2.35, -0.88, 2.45);
  [[-2.85, 2.85], [-1.85, 2.85], [-2.35, 1.9]].forEach(([lx, lz]) => {
    const foot = new THREE.Vector3(lx, -2.2, lz);
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.028, tripodTop.distanceTo(foot), 10),
      new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.85, roughness: 0.22 })
    );
    leg.position.copy(tripodTop).lerp(foot, 0.5);
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), foot.clone().sub(tripodTop).normalize());
    group.add(leg);
  });

  // Glowing Feedback Sightline Beam connecting Camera Lens -> Monitor Screen!
  const beamStart = new THREE.Vector3(-1.75, -0.42, 1.85);
  const beamEnd = new THREE.Vector3(0, -0.05, 0.4);
  const sightBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, beamStart.distanceTo(beamEnd), 10),
    new THREE.MeshStandardMaterial({ color: COLORS.gold, emissive: COLORS.gold, emissiveIntensity: isDark ? 1.4 : 0.4, transparent: true, opacity: 0.7 })
  );
  sightBeam.position.copy(beamStart).lerp(beamEnd, 0.5);
  sightBeam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), beamEnd.clone().sub(beamStart).normalize());
  group.add(sightBeam);

  // 2. Outer Monitor Chassis + Infinite Receding 3D Mirror Feedback Frames inside!
  const monitorStand = createBrassBox(1.5, 0.45, 0.9, isDark ? 0x1a1e2b : 0x3b404e, { radius: 0.06, metalness: 0.7 });
  monitorStand.position.set(0, -1.92, 0.2);
  group.add(monitorStand);

  const frames: THREE.Group[] = [];
  for (let i = 0; i < 14; i++) {
    const fg = new THREE.Group();
    const scale = Math.pow(0.87, i);
    const w = 4.2 * scale;
    const h = 2.9 * scale;
    const thick = (i === 0 ? 0.24 : 0.13) * scale;
    const col = i === 0 ? COLORS.brass : i % 3 === 1 ? COLORS.gold : i % 3 === 2 ? COLORS.klein : COLORS.sage;

    const top = createBrassBox(w + thick, thick, 0.18, col, { emissive: i === 0 ? 0.12 : isDark ? 0.65 : 0.15 });
    top.position.y = h / 2;
    const bot = createBrassBox(w + thick, thick, 0.18, col, { emissive: i === 0 ? 0.12 : isDark ? 0.65 : 0.15 });
    bot.position.y = -h / 2;
    const lft = createBrassBox(thick, h, 0.18, col, { emissive: i === 0 ? 0.12 : isDark ? 0.65 : 0.15 });
    lft.position.x = -w / 2;
    const rgt = createBrassBox(thick, h, 0.18, col, { emissive: i === 0 ? 0.12 : isDark ? 0.65 : 0.15 });
    rgt.position.x = w / 2;

    fg.add(top, bot, lft, rgt);
    fg.position.set(0, -0.05, 0.35 - i * 0.48);
    group.add(fg);
    frames.push(fg);
  }

  // Luminous Golden Self-Symbol "I" Medallion (upright front coin face!)
  const selfCore = new THREE.Group();
  const iTex = createLetterTexture('I', '#141720', '#f0b444', '#f0b444');
  const coinBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.54, 0.14, 36),
    new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.85, roughness: 0.2, clearcoat: 1 })
  );
  coinBody.rotation.x = Math.PI / 2;
  const coinFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.5, 36),
    new THREE.MeshStandardMaterial({ map: iTex, emissive: COLORS.gold, emissiveIntensity: isDark ? 0.3 : 0.08 })
  );
  coinFace.position.z = 0.08;
  const selfHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.03, 16, 64),
    new THREE.MeshStandardMaterial({ color: COLORS.gold, emissive: COLORS.gold, emissiveIntensity: isDark ? 1.5 : 0.45, toneMapped: !isDark })
  );
  selfCore.add(coinBody, coinFace, selfHalo);
  selfCore.position.set(0, -0.05, -2.5);
  group.add(selfCore);

  const lCam = createMuseumLabel('Camera Watching Its Own Screen', HEX.cobalt, isDark);
  lCam.position.set(-1.9, 0.55, 2.35);
  const lSelf = createMuseumLabel('Emergent Self-Loop “I”', HEX.gold, isDark);
  lSelf.position.set(1.25, -1.92, 0.65);
  group.add(lCam, lSelf);

  return {
    group,
    cameraPos: [2.2, 1.55, 8.4],
    targetPos: [-0.65, -0.15, -0.35],
    update: (t, _dt, liveState) => {
      const depth = liveState.mirrorDepth;
      const twistRad = (liveState.mirrorTwist * Math.PI) / 180;

      frames.forEach((f, idx) => {
        f.visible = idx < depth;
        if (idx > 0) {
          f.rotation.z = idx * twistRad + Math.sin(t * 0.8 + idx * 0.25) * 0.04;
        }
      });

      const awake = depth >= 6;
      selfCore.visible = awake;
      selfCore.position.z = 0.35 - (depth - 1) * 0.42;
      selfCore.rotation.y = Math.sin(t * 1.1) * 0.35;
      selfHalo.rotation.z = t * 0.9;
      lSelf.visible = awake;
    },
  };
}
