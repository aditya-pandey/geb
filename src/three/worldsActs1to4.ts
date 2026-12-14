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

function createVinylGrooveTexture(): THREE.CanvasTexture {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#0d0e13';
  ctx.fillRect(0, 0, s, s);
  const cx = s / 2;
  for (let r = 95; r < 246; r += 3.5) {
    ctx.beginPath();
    ctx.arc(cx, cx, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 7 < 3.5 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // Subtle diagonal specular sheen
  const g = ctx.createLinearGradient(0, 0, s, s);
  g.addColorStop(0.35, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.12)');
  g.addColorStop(0.65, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ============================================================================
   ACT I 3D WORLD: GRAND SPIRAL STAIRCASE + MIU SHOWCASE TRAY + MOD-3 CLOCK DIAL
   ============================================================================ */
export function buildAct1StaircaseWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.2, 6.2));

  // 1. Sculpted Central Fluted Marble Column + 20-Step Grand Ascending Spiral Staircase
  const stairGroup = new THREE.Group();
  stairGroup.position.set(0, 0, -0.55);

  const column = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.62, 3.6, 24),
    new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x1e2436 : 0xe9e4d9,
      metalness: 0.25,
      roughness: 0.35,
      clearcoat: 0.6,
    })
  );
  column.position.y = -0.35;
  column.castShadow = true;
  column.receiveShadow = true;
  stairGroup.add(column);

  // Brass column cap & collar
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.56, 0.16, 24),
    new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.88, roughness: 0.2 })
  );
  cap.position.y = 1.48;
  stairGroup.add(cap);

  const totalSteps = 20;
  const stepPositions: THREE.Vector3[] = [];
  const handrailPts: THREE.Vector3[] = [];

  for (let i = 0; i < totalSteps; i++) {
    const u = i / totalSteps;
    const angle = u * Math.PI * 2;
    const y = -1.95 + u * 3.15;
    const rMid = 1.28;

    const tread = createBrassBox(1.18, 0.14, 0.44, i % 2 === 0 ? COLORS.brass : (isDark ? 0x262d42 : 0xf4efe4), {
      radius: 0.04,
      metalness: i % 2 === 0 ? 0.78 : 0.28,
      roughness: 0.24,
    });
    tread.position.set(Math.cos(angle) * rMid, y, Math.sin(angle) * rMid);
    tread.rotation.y = -angle;
    stairGroup.add(tread);

    // Miniature brass handrail post at outer edge
    const rOut = 1.78;
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8),
      new THREE.MeshPhysicalMaterial({ color: COLORS.brass, metalness: 0.88, roughness: 0.2 })
    );
    post.position.set(Math.cos(angle) * rOut, y + 0.32, Math.sin(angle) * rOut);
    stairGroup.add(post);

    handrailPts.push(new THREE.Vector3(Math.cos(angle) * rOut, y + 0.58, Math.sin(angle) * rOut));
    stepPositions.push(new THREE.Vector3(Math.cos(angle) * rMid, y + 0.24, Math.sin(angle) * rMid - 0.55));
  }

  // Smooth continuous sweeping brass handrail helix
  const railCurve = new THREE.CatmullRomCurve3(handrailPts);
  const handrail = new THREE.Mesh(
    new THREE.TubeGeometry(railCurve, 96, 0.036, 10, false),
    new THREE.MeshPhysicalMaterial({ color: COLORS.gold, metalness: 0.9, roughness: 0.16, clearcoat: 1 })
  );
  stairGroup.add(handrail);
  group.add(stairGroup);

  // Glowing Climber Orb ascending step-by-step up the spiral
  const climber = createGlowOrb(COLORS.coral, 0.15, isDark);
  group.add(climber);

  // 2. Foreground Angled Brass Showcase Tray holding Carved Domino MIU Tiles
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, -1.65, 2.35);

  const str = initialState.muString.slice(0, 12);
  const tileW = Math.min(0.62, 4.6 / Math.max(2, str.length));
  const spacing = tileW + 0.12;
  const trayW = Math.max(2.6, str.length * spacing + 0.55);

  const tray = createBrassBox(trayW, 0.18, 0.95, isDark ? 0x1a1e2b : 0xdcd5c7, {
    radius: 0.06,
    metalness: 0.72,
  });
  trayGroup.add(tray);

  const tileMeshes: THREE.Mesh[] = [];
  const startX = -((str.length - 1) * spacing) / 2;
  str.split('').forEach((ch, idx) => {
    const bg = ch === 'M' ? '#2c2112' : ch === 'I' ? '#132240' : '#0f2b27';
    const fg = ch === 'M' ? '#f4b942' : ch === 'I' ? '#60a5fa' : '#34d3a8';
    const tex = createLetterTexture(ch, bg, fg, fg);
    const tile = createBrassBox(tileW, 0.76, 0.22, 0xffffff, {
      radius: 0.06,
      metalness: 0.22,
      roughness: 0.2,
      map: tex,
    });
    tile.position.set(startX + idx * spacing, 0.48, 0);
    tile.rotation.x = -0.14;
    trayGroup.add(tile);
    tileMeshes.push(tile);
  });
  group.add(trayGroup);

  // 3. Clean 3-Spoked Brass Mod-3 Clock Dial hovering cleanly above the column (I-Mode!)
  const clockGroup = new THREE.Group();
  clockGroup.position.set(0, 2.05, -0.55);

  const clockRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.045, 16, 64),
    new THREE.MeshStandardMaterial({
      color: COLORS.gold,
      emissive: COLORS.gold,
      emissiveIntensity: isDark ? 1.0 : 0.3,
      toneMapped: !isDark,
    })
  );
  clockRing.rotation.x = Math.PI / 2;
  clockGroup.add(clockRing);

  const dialStations = [
    { val: 0, label: '0 (MU · Impossible!)', col: COLORS.vermilion, hex: HEX.vermilion },
    { val: 1, label: '1 (mod 3)', col: COLORS.gold, hex: HEX.gold },
    { val: 2, label: '2 (mod 3)', col: COLORS.klein, hex: HEX.cobalt },
  ];
  dialStations.forEach((st, idx) => {
    const a = (idx / 3) * Math.PI * 2 - Math.PI / 2;
    const sx = Math.cos(a) * 1.45;
    const sz = Math.sin(a) * 1.45;

    // Brass spoke from center to station
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 1.45, 8),
      new THREE.MeshStandardMaterial({ color: st.col, emissive: st.col, emissiveIntensity: 0.4 })
    );
    spoke.position.set(sx * 0.5, 0, sz * 0.5);
    spoke.rotation.z = Math.PI / 2;
    spoke.rotation.y = -a;
    clockGroup.add(spoke);

    const orb = createGlowOrb(st.col, st.val === 0 ? 0.19 : 0.14, isDark);
    orb.position.set(sx, 0, sz);
    clockGroup.add(orb);

    const lbl = createMuseumLabel(st.label, st.hex, isDark);
    lbl.position.set(sx * 1.25, 0.32, sz * 1.25);
    clockGroup.add(lbl);
  });

  // Glowing Emerald Clock Hand pointing strictly to current I-count mod 3!
  const handPivot = new THREE.Group();
  const handRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.045, 1.25, 12),
    new THREE.MeshStandardMaterial({
      color: COLORS.sage,
      emissive: COLORS.sage,
      emissiveIntensity: isDark ? 1.5 : 0.45,
      toneMapped: !isDark,
    })
  );
  handRod.rotation.z = Math.PI / 2;
  handRod.position.x = 0.62;
  handPivot.add(handRod);
  clockGroup.add(handPivot);

  clockGroup.visible = initialState.iModeLens;
  group.add(clockGroup);

  const trayLbl = createMuseumLabel(`Current String: ${str}`, HEX.gold, isDark);
  trayLbl.position.set(0, -1.78, 2.75);
  group.add(trayLbl);

  return {
    group,
    cameraPos: [3.2, 3.5, 7.6],
    targetPos: [0, 0.0, 0.25],
    update: (t, _dt, liveState) => {
      const stepFloat = (Math.max(0, t) * 2.4) % totalSteps;
      const i0 = Math.floor(stepFloat);
      const i1 = (i0 + 1) % totalSteps;
      const frac = stepFloat - i0;
      climber.position.lerpVectors(stepPositions[i0], stepPositions[i1], frac);
      climber.position.y += Math.sin(frac * Math.PI) * 0.22;

      tileMeshes.forEach((m, idx) => {
        m.position.y = 0.48 + Math.sin(t * 2.2 + idx * 0.6) * 0.04;
      });

      clockGroup.visible = liveState.iModeLens;
      const curI = (liveState.muString.match(/I/g) || []).length;
      const targetAngle = -((curI % 3) / 3) * Math.PI * 2 + Math.PI / 2;
      handPivot.rotation.y += (targetAngle - handPivot.rotation.y) * 0.14;
    },
  };
}

/* ============================================================================
   ACT II 3D WORLD: 1-TO-1 DASHES ↔ COUNTING CUBES BRIDGE + BENDING CURVED SPACE
   ============================================================================ */
export function buildAct2IsomorphismWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.25, 6.4));

  // ----- MODE B: LIVE-BENDING 3D CURVED UNIVERSE (SADDLE ↔ FLAT ↔ SPHERE) -----
  if (initialState.act2Mode === 'geometry') {
    const segs = 38;
    const size = 4.5;
    const surfGeo = new THREE.PlaneGeometry(size, size, segs, segs);
    surfGeo.rotateX(-Math.PI / 2);

    const baseX: number[] = [];
    const baseZ: number[] = [];
    const pos = surfGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      baseX.push(pos.getX(i));
      baseZ.push(pos.getZ(i));
    }

    const surfMat = new THREE.MeshPhysicalMaterial({
      color: COLORS.klein,
      emissive: COLORS.cobalt,
      emissiveIntensity: isDark ? 0.16 : 0.05,
      metalness: 0.35,
      roughness: 0.22,
      clearcoat: 0.9,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const surfMesh = new THREE.Mesh(surfGeo, surfMat);
    surfMesh.castShadow = true;
    surfMesh.receiveShadow = true;
    group.add(surfMesh);

    const wire = new THREE.Mesh(
      surfGeo,
      new THREE.MeshBasicMaterial({
        color: COLORS.ivory,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      })
    );
    group.add(wire);

    // High-visibility luminous golden geodesic edge beads + crimson corner beacons!
    const triPts = 16;
    const edgeBeads: THREE.Mesh[] = [];
    const beadGeo = new THREE.SphereGeometry(0.062, 12, 12);
    const beadMat = new THREE.MeshStandardMaterial({
      color: COLORS.gold,
      emissive: COLORS.gold,
      emissiveIntensity: isDark ? 1.65 : 0.45,
      toneMapped: !isDark,
    });
    for (let i = 0; i < triPts * 3; i++) {
      const m = new THREE.Mesh(beadGeo, beadMat);
      group.add(m);
      edgeBeads.push(m);
    }

    const vMarkers = [0, 1, 2].map(() => createGlowOrb(COLORS.coral, 0.15, isDark));
    vMarkers.forEach((m) => group.add(m));

    const surfLbl = createMuseumLabel('Flip 1 Axiom → Bend Space!', HEX.gold, isDark);
    surfLbl.position.set(0, -1.9, 2.75);
    group.add(surfLbl);

    let smoothCurv = initialState.curvature;
    const evalY = (x: number, z: number, k: number) =>
      k >= 0 ? 0.62 * k - 0.17 * k * (x * x + z * z) : 0.19 * -k * (z * z - x * x);

    const corners: [number, number][] = [
      [0, -1.55],
      [-1.48, 1.15],
      [1.48, 1.15],
    ];

    return {
      group,
      cameraPos: [4.6, 4.1, 6.2],
      targetPos: [0, 0, 0],
      update: (_t, dt, liveState) => {
        smoothCurv += (liveState.curvature - smoothCurv) * Math.min(1, dt * 7);
        const p = surfGeo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          p.setY(i, evalY(baseX[i], baseZ[i], smoothCurv));
        }
        p.needsUpdate = true;
        surfGeo.computeVertexNormals();

        const tgtCol =
          smoothCurv > 0.25 ? COLORS.klein : smoothCurv < -0.25 ? COLORS.sage : COLORS.brass;
        surfMat.color.lerp(new THREE.Color(tgtCol), 0.1);

        let bIdx = 0;
        for (let e = 0; e < 3; e++) {
          const [x0, z0] = corners[e];
          const [x1, z1] = corners[(e + 1) % 3];
          vMarkers[e].position.set(x0, evalY(x0, z0, smoothCurv) + 0.14, z0);
          for (let s = 0; s < triPts; s++) {
            const u = s / triPts;
            const bow = Math.sin(u * Math.PI) * smoothCurv * 0.36;
            const mx = (x0 + x1) * 0.5;
            const mz = (z0 + z1) * 0.5;
            const x = x0 + (x1 - x0) * u + mx * bow * 0.45;
            const z = z0 + (z1 - z0) * u + mz * bow * 0.45;
            edgeBeads[bIdx++].position.set(x, evalY(x, z, smoothCurv) + 0.09, z);
          }
        }
      },
    };
  }

  // ----- MODE A: TACTILE ALIEN DASH RODS ↔ STACKED 3D COUNTING CUBES (2 + 3 = 5!) -----
  const stoneTablet = createBrassBox(6.2, 0.24, 2.2, isDark ? 0x1b1e29 : 0xe3dcd0, {
    radius: 0.09,
    metalness: 0.45,
  });
  stoneTablet.position.set(0, -1.65, 0);
  group.add(stoneTablet);

  const glassPlane = createBrassBox(6.2, 0.16, 2.2, COLORS.klein, {
    radius: 0.08,
    opacity: 0.24,
    metalness: 0.2,
  });
  glassPlane.position.set(0, 0.72, 0);
  group.add(glassPlane);

  const left = initialState.pqLeft;
  const mid = initialState.pqMid;
  const right = initialState.pqCorrupted ? Math.max(1, left + mid - 1) : left + mid;

  const groupsX = [-2.05, 0.0, 2.05];
  const counts = [left, mid, right];
  const stackCols = [COLORS.klein, COLORS.klein, initialState.pqCorrupted ? COLORS.vermilion : COLORS.sage];

  const beams: THREE.Mesh[] = [];
  const mathGroup = new THREE.Group();
  const bridgeOrbs: { orb: THREE.Group; x: number; phase: number }[] = [];

  // Place actual physical Brass Dash Bars on the bottom stone tablet & exact stacked Counting Cubes on top!
  counts.forEach((cnt, gIdx) => {
    const gx = groupsX[gIdx];
    const barSpacing = 0.24;
    const startZ = -((cnt - 1) * barSpacing) / 2;

    // Bottom: Physical carved golden Dash Bars (cnt parallel bars!)
    for (let k = 0; k < cnt; k++) {
      const dashBar = createBrassBox(0.88, 0.14, 0.14, COLORS.gold, {
        radius: 0.04,
        metalness: 0.8,
        emissive: isDark ? 0.35 : 0.1,
      });
      dashBar.position.set(gx, -1.42, startZ + k * barSpacing);
      group.add(dashBar);
    }

    // Top: Exact physical stack of `cnt` Glowing Counting Cubes (visually equals 2, 3, 5!)
    for (let k = 0; k < cnt; k++) {
      const cube = createBrassBox(0.62, 0.32, 0.62, stackCols[gIdx], {
        radius: 0.06,
        emissive: isDark ? 0.45 : 0.14,
      });
      cube.position.set(gx, 0.98 + k * 0.37, 0);
      mathGroup.add(cube);
    }

    const numLbl = createMuseumLabel(
      `${cnt}`,
      gIdx === 2 && initialState.pqCorrupted ? HEX.vermilion : gIdx === 2 ? HEX.sage : HEX.cobalt,
      isDark
    );
    numLbl.position.set(gx, 0.98 + cnt * 0.37 + 0.25, 0);
    mathGroup.add(numLbl);

    // Golden vertical Isomorphism Light Beam linking Dash Bars <-> Counting Stack
    const bCol = gIdx === 2 && initialState.pqCorrupted ? COLORS.vermilion : COLORS.gold;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 2.05, 12),
      new THREE.MeshStandardMaterial({
        color: bCol,
        emissive: bCol,
        emissiveIntensity: isDark ? 1.4 : 0.4,
        transparent: true,
        opacity: 0.85,
        toneMapped: !isDark,
      })
    );
    beam.position.set(gx, -0.35, 0);
    group.add(beam);
    beams.push(beam);

    const orb = createGlowOrb(bCol, 0.095, isDark);
    group.add(orb);
    bridgeOrbs.push({ orb, x: gx, phase: gIdx * 0.33 });
  });

  // Sculpted `p` <-> `+` and `q` <-> `=` connectors between the 3 groups!
  [
    { x: -1.02, sym: 'p', math: '+', col: COLORS.gold },
    { x: 1.02, sym: 'q', math: '=', col: COLORS.sage },
  ].forEach((op, idx) => {
    const texS = createLetterTexture(op.sym, '#1b1e29', '#f0b444', '#c47f12');
    const sBlock = createBrassBox(0.56, 0.56, 0.56, 0xffffff, { radius: 0.08, map: texS });
    sBlock.position.set(op.x, -1.25, 0);
    group.add(sBlock);

    const texM = createLetterTexture(op.math, '#122238', '#34d3a8', '#34d3a8');
    const mBlock = createBrassBox(0.56, 0.56, 0.56, 0xffffff, { radius: 0.08, map: texM });
    mBlock.position.set(op.x, 1.15, 0);
    mathGroup.add(mBlock);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 1.9, 10),
      new THREE.MeshStandardMaterial({ color: op.col, emissive: op.col, emissiveIntensity: isDark ? 1.1 : 0.3 })
    );
    beam.position.set(op.x, -0.1, 0);
    group.add(beam);
    beams.push(beam);

    const orb = createGlowOrb(op.col, 0.08, isDark);
    group.add(orb);
    bridgeOrbs.push({ orb, x: op.x, phase: 0.15 + idx * 0.5 });
  });

  group.add(mathGroup);

  const lBot = createMuseumLabel('Alien Tablet: Pure Dash Rods, p, q', HEX.gold, isDark);
  lBot.position.set(0, -2.05, 1.35);
  group.add(lBot);

  return {
    group,
    cameraPos: [1.5, 2.3, 8.2],
    targetPos: [0, 0.15, 0],
    update: (t, _dt, liveState) => {
      const on = liveState.pqLensOn;
      mathGroup.visible = on;
      glassPlane.visible = on;
      beams.forEach((b) => (b.visible = on));
      bridgeOrbs.forEach((bo) => {
        bo.orb.visible = on;
        const u = (Math.max(0, t) * 0.65 + bo.phase) % 1;
        bo.orb.position.set(bo.x, -1.15 + u * 2.0, 0);
      });
    },
  };
}

/* ============================================================================
   ACT III 3D WORLD: STORY-FILLED NESTED PORTALS (TEAPOT → ESCHER → GENIE LAMP!)
   ============================================================================ */
function buildMiniTeapot(): THREE.Group {
  const g = new THREE.Group();
  const porcelain = new THREE.MeshPhysicalMaterial({
    color: 0xf6f1e7,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 1,
  });
  const brass = new THREE.MeshPhysicalMaterial({ color: COLORS.gold, metalness: 0.85, roughness: 0.2 });

  // Round Tea Table
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.72, 0.08, 32), new THREE.MeshStandardMaterial({ color: COLORS.walnut, roughness: 0.4 }));
  tableTop.position.y = -0.35;
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.85, 16), new THREE.MeshStandardMaterial({ color: COLORS.walnut }));
  leg.position.y = -0.8;
  g.add(tableTop, leg);

  // Teapot Body + Gold Lid + Curved Spout + Handle
  const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), porcelain);
  potBody.scale.set(1.05, 0.82, 1.05);
  potBody.position.set(-0.1, -0.06, 0);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), brass);
  lid.position.set(-0.1, 0.18, 0);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.07, 0.36, 12), porcelain);
  spout.position.set(0.22, 0.02, 0);
  spout.rotation.z = -0.95;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 10, 24), brass);
  handle.position.set(-0.4, -0.04, 0);

  // Little Teacup beside the pot
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.16, 18), porcelain);
  cup.position.set(0.42, -0.22, 0.18);
  g.add(potBody, lid, spout, handle, cup);
  return g;
}

function buildGenieOilLamp(isDark: boolean): THREE.Group {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: COLORS.gold,
    emissive: COLORS.brass,
    emissiveIntensity: isDark ? 0.25 : 0.06,
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 1,
  });

  // Sculpted Aladdin Lamp Body (elongated teardrop + pedestal + flared spout + handle)
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 24), goldMat);
  body.scale.set(1.45, 0.72, 0.82);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.18, 20), goldMat);
  base.position.y = -0.28;
  const spout = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 18), goldMat);
  spout.position.set(0.55, 0.08, 0);
  spout.rotation.z = -1.25;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 10, 24), goldMat);
  handle.position.set(-0.48, 0.06, 0);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), goldMat);
  knob.position.set(0, 0.28, 0);
  g.add(body, base, spout, handle, knob);

  // Swirling Glowing Teal Genie Smoke Rings rising out of the spout!
  [0, 1, 2].forEach((i) => {
    const smoke = new THREE.Mesh(
      new THREE.TorusGeometry(0.14 + i * 0.11, 0.03, 12, 32),
      new THREE.MeshStandardMaterial({
        color: COLORS.sage,
        emissive: COLORS.sage,
        emissiveIntensity: isDark ? 1.4 : 0.45,
        transparent: true,
        opacity: 0.75 - i * 0.18,
        toneMapped: !isDark,
      })
    );
    smoke.rotation.x = Math.PI / 2;
    smoke.position.set(0.82 + i * 0.08, 0.34 + i * 0.34, 0);
    g.add(smoke);
  });
  return g;
}

export function buildAct3PortalLabyrinthWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();

  // ----- MODE B: 3D RECURSIVE CRYSTAL FRACTAL TREE -----
  if (initialState.act3Mode === 'tree') {
    group.add(createGalleryPedestal(isDark, -2.25, 5.8));
    const treeGroup = new THREE.Group();
    treeGroup.position.y = -2.15;

    const maxD = Math.min(5, Math.max(2, initialState.treeDepth));
    const spread = (initialState.treeAngle * Math.PI) / 180;

    const addBranch3D = (origin: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number) => {
      const end = origin.clone().addScaledVector(dir, len);
      const col = depth === 1 ? COLORS.sage : depth === 2 ? COLORS.gold : COLORS.walnut;
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(rad * 0.68, rad, len, 10),
        new THREE.MeshPhysicalMaterial({
          color: col,
          emissive: depth === 1 ? COLORS.sage : 0x000000,
          emissiveIntensity: depth === 1 ? (isDark ? 0.65 : 0.15) : 0,
          metalness: depth <= 2 ? 0.5 : 0.2,
          roughness: 0.25,
          clearcoat: 0.8,
        })
      );
      cyl.position.copy(origin).lerp(end, 0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      cyl.castShadow = true;
      treeGroup.add(cyl);

      if (depth <= 1) {
        const bud = createGlowOrb(COLORS.sage, 0.085, isDark);
        bud.position.copy(end);
        treeGroup.add(bud);
        return;
      }

      const perp = new THREE.Vector3(1, 0, 0);
      if (Math.abs(dir.dot(perp)) > 0.9) perp.set(0, 0, 1);
      const axis1 = new THREE.Vector3().crossVectors(dir, perp).normalize();
      for (let b = 0; b < 3; b++) {
        const az = (b / 3) * Math.PI * 2 + depth * 0.55;
        const rotAxis = axis1.clone().applyAxisAngle(dir, az);
        const childDir = dir.clone().applyAxisAngle(rotAxis, spread).normalize();
        addBranch3D(end, childDir, len * 0.72, rad * 0.65, depth - 1);
      }
    };

    addBranch3D(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 1.45, 0.14, maxD);
    group.add(treeGroup);

    const lbl = createMuseumLabel(`3D Recursive Tree (${maxD} Nested Levels)`, HEX.sage, isDark);
    lbl.position.set(0, -1.9, 2.35);
    group.add(lbl);

    return {
      group,
      cameraPos: [0, 1.9, 7.0],
      targetPos: [0, 0.15, 0],
      update: (t) => {
        treeGroup.rotation.y = t * 0.32;
      },
    };
  }

  // ----- MODE A: FLY-THROUGH NESTED PICTURE-FRAME WORLDS WITH STORY ARTIFACTS! -----
  const portalSpecs = [
    { z: 0, col: COLORS.gold, hex: HEX.gold, name: 'Level 0 · Tea Room' },
    { z: -4.4, col: COLORS.klein, hex: HEX.cobalt, name: 'Level 1 · Escher Print' },
    { z: -8.8, col: COLORS.sage, hex: HEX.sage, name: 'Level 2 · Genie’s Lamp' },
    { z: -13.2, col: COLORS.vermilion, hex: HEX.vermilion, name: 'Level 3 · Base Case Floor!' },
  ];

  const corridor = createBrassBox(5.6, 0.18, 22, isDark ? 0x12151f : 0xe5dfd3, {
    radius: 0.06,
    metalness: 0.4,
  });
  corridor.position.set(0, -2.05, -6.5);
  group.add(corridor);

  const animatedArtifacts: THREE.Object3D[] = [];
  portalSpecs.forEach((ps, idx) => {
    const pg = new THREE.Group();
    pg.position.set(0, 0, ps.z);

    const frameW = 3.6 - idx * 0.18;
    const frameH = 3.1 - idx * 0.12;
    const thick = 0.22;

    const top = createBrassBox(frameW + thick, thick, 0.34, ps.col, { emissive: isDark ? 0.35 : 0.1 });
    top.position.y = frameH / 2;
    const bot = createBrassBox(frameW + thick, thick, 0.34, ps.col, { emissive: isDark ? 0.25 : 0.08 });
    bot.position.y = -frameH / 2;
    const lft = createBrassBox(thick, frameH, 0.34, ps.col, { emissive: isDark ? 0.35 : 0.1 });
    lft.position.x = -frameW / 2;
    const rgt = createBrassBox(thick, frameH, 0.34, ps.col, { emissive: isDark ? 0.35 : 0.1 });
    rgt.position.x = frameW / 2;

    const veil = new THREE.Mesh(
      new THREE.PlaneGeometry(frameW - 0.16, frameH - 0.16),
      new THREE.MeshPhysicalMaterial({
        color: ps.col,
        transparent: true,
        opacity: isDark ? 0.09 : 0.1,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pg.add(top, bot, lft, rgt, veil);

    // Recognizable Story Artifact sitting inside EACH world!
    let artifact: THREE.Object3D;
    if (idx === 0) {
      artifact = buildMiniTeapot();
      artifact.position.set(0.95, -0.75, -1.1);
    } else if (idx === 1) {
      // Miniature Escher stepped archway
      const miniArch = new THREE.Group();
      for (let s = 0; s < 5; s++) {
        const st = createBrassBox(0.32, 0.12 + s * 0.14, 0.45, s % 2 === 0 ? COLORS.klein : COLORS.ivory, { radius: 0.03 });
        st.position.set(-0.6 + s * 0.3, -0.4 + s * 0.07, 0);
        miniArch.add(st);
      }
      artifact = miniArch;
      artifact.position.set(-0.95, -0.5, -1.25);
    } else if (idx === 2) {
      artifact = buildGenieOilLamp(isDark);
      artifact.position.set(0.8, -0.45, -1.25);
    } else {
      // Radiant Ruby Base Case Crystal Pedestal
      const baseG = new THREE.Group();
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.5, 0),
        new THREE.MeshPhysicalMaterial({
          color: COLORS.vermilion,
          emissive: COLORS.vermilion,
          emissiveIntensity: isDark ? 1.15 : 0.35,
          clearcoat: 1,
        })
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.03, 12, 48),
        new THREE.MeshStandardMaterial({ color: COLORS.gold, emissive: COLORS.gold, emissiveIntensity: 0.8 })
      );
      baseG.add(gem, ring);
      artifact = baseG;
      artifact.position.set(0, -0.25, -1.45);
    }

    pg.add(artifact);
    animatedArtifacts.push(artifact);

    const lbl = createMuseumLabel(ps.name, ps.hex, isDark);
    lbl.position.set(0, -frameH / 2 - 0.16, 0.2);
    pg.add(lbl);

    group.add(pg);
  });

  let lastDepth = initialState.portalDepth;
  let flyTimer = 0;

  return {
    group,
    cameraPos: [0.55, 0.35, 5.2],
    targetPos: [0, -0.15, -2.5],
    update: (t, dt, liveState, camera, target, userInteracting) => {
      if (liveState.portalDepth !== lastDepth) {
        lastDepth = liveState.portalDepth;
        flyTimer = 1.6;
      }
      if (flyTimer > 0 || !userInteracting) {
        flyTimer = Math.max(0, flyTimer - dt);
        const goalZ = 5.2 - liveState.portalDepth * 4.4;
        const goalTgtZ = -2.5 - liveState.portalDepth * 4.4;
        const alpha = 1 - Math.exp(-4.5 * dt);
        camera.position.z += (goalZ - camera.position.z) * alpha;
        camera.position.x += ((liveState.portalDepth % 2 === 0 ? 0.5 : -0.5) - camera.position.x) * alpha;
        camera.position.y += (0.35 - camera.position.y) * alpha;
        target.z += (goalTgtZ - target.z) * alpha;
      }

      animatedArtifacts.forEach((a, idx) => {
        a.rotation.y = t * (idx === 0 ? 0.45 : 0.85) + idx;
      });
    },
  };
}

/* ============================================================================
   ACT IV 3D WORLD: ARTICULATED MUSEUM BRASS GRAMOPHONE + 3D CRAB CANON MUSIC BOX
   ============================================================================ */
export function buildAct4PhonographWorld(
  initialState: GEBInteractiveState,
  isDark: boolean
): BuiltGEBWorld {
  const group = new THREE.Group();
  group.add(createGalleryPedestal(isDark, -2.2, 6.4));

  // ----- MODE B: 3D ARCHIVAL CRAB CANON MUSIC BOX -----
  if (initialState.act4Mode === 'crab') {
    const notes = [60, 64, 67, 72, 71, 69, 67, 65, 64, 62, 67, 60];
    const fwdBars: THREE.Mesh[] = [];
    const bwdBars: THREE.Mesh[] = [];

    // Walnut music-box base plinth
    const boxDeck = createBrassBox(7.2, 0.28, 2.75, COLORS.walnut, { radius: 0.1, metalness: 0.25 });
    boxDeck.position.set(0, -2.02, 0);
    group.add(boxDeck);

    // Center crimson glass palindrome mirror
    const mirrorGlass = new THREE.Mesh(
      new RoundedBoxGeometry(0.06, 3.0, 2.7, 2, 0.02),
      new THREE.MeshPhysicalMaterial({
        color: COLORS.vermilion,
        emissive: COLORS.vermilion,
        emissiveIntensity: isDark ? 0.55 : 0.18,
        transparent: true,
        opacity: 0.26,
        clearcoat: 1,
      })
    );
    mirrorGlass.position.set(0, -0.45, 0);
    group.add(mirrorGlass);

    notes.forEach((n, idx) => {
      const x = (idx - 5.5) * 0.54;
      const h1 = 0.52 + ((n - 58) / 14) * 1.85;
      const b1 = createBrassBox(0.36, h1, 0.36, COLORS.klein, { radius: 0.06, emissive: isDark ? 0.35 : 0.1 });
      b1.position.set(x, -1.86 + h1 / 2, 0.72);
      group.add(b1);
      fwdBars.push(b1);

      const nBack = notes[notes.length - 1 - idx];
      const h2 = 0.52 + ((nBack - 58) / 14) * 1.85;
      const b2 = createBrassBox(0.36, h2, 0.36, COLORS.gold, { radius: 0.06, emissive: isDark ? 0.35 : 0.1 });
      b2.position.set(x, -1.86 + h2 / 2, -0.72);
      group.add(b2);
      bwdBars.push(b2);
    });

    const l1 = createMuseumLabel('Voice 1 · Forward →', HEX.cobalt, isDark);
    l1.position.set(-2.2, 1.25, 0.85);
    const l2 = createMuseumLabel('← Voice 2 · Backwards', HEX.gold, isDark);
    l2.position.set(2.2, 1.25, -0.85);
    group.add(l1, l2);

    return {
      group,
      cameraPos: [0.4, 3.0, 7.8],
      targetPos: [0, -0.4, 0],
      update: (t, _dt, liveState) => {
        const beat = liveState.crabBeat;
        fwdBars.forEach((bar, i) => {
          const active = beat === i;
          const sc = active ? 1.32 : 1.0 + Math.sin(t * 2 + i * 0.4) * 0.025;
          bar.scale.y += (sc - bar.scale.y) * 0.22;
          (bar.material as THREE.MeshPhysicalMaterial).emissiveIntensity = active ? 1.6 : isDark ? 0.3 : 0.08;
        });
        bwdBars.forEach((bar, i) => {
          const active = beat === i;
          const sc = active ? 1.32 : 1.0 + Math.sin(t * 2 + (11 - i) * 0.4) * 0.025;
          bar.scale.y += (sc - bar.scale.y) * 0.22;
          (bar.material as THREE.MeshPhysicalMaterial).emissiveIntensity = active ? 1.6 : isDark ? 0.3 : 0.08;
        });
      },
    };
  }

  // ----- MODE A: ARTICULATED MUSEUM-GRADE 3D BRASS & WALNUT GRAMOPHONE -----
  const phonoGroup = new THREE.Group();
  phonoGroup.position.y = -0.3;

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: COLORS.brass,
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 1,
  });

  // Handcrafted Walnut Cabinet + Molded Base Plinth + Side Crank Handle
  const cabinet = createBrassBox(3.4, 0.96, 3.4, COLORS.walnut, { radius: 0.14, metalness: 0.18, roughness: 0.3 });
  cabinet.position.set(0, -1.25, 0);
  const baseTrim = createBrassBox(3.65, 0.18, 3.65, COLORS.brass, { radius: 0.06, metalness: 0.85 });
  baseTrim.position.set(0, -1.75, 0);

  // Brass hand-crank on right side of cabinet
  const crankStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.48, 12), brassMat);
  crankStem.rotation.z = Math.PI / 2;
  crankStem.position.set(1.9, -1.25, 0.2);
  const crankArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 12), brassMat);
  crankArm.position.set(2.12, -1.48, 0.2);
  const crankKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.3 }));
  crankKnob.rotation.z = Math.PI / 2;
  crankKnob.position.set(2.26, -1.72, 0.2);
  phonoGroup.add(cabinet, baseTrim, crankStem, crankArm, crankKnob);

  // Spinning Vinyl LP with Realistic Concentric Groove Texture
  const platterGroup = new THREE.Group();
  platterGroup.position.set(0, -0.7, 0.16);
  const brassPlatter = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.46, 0.14, 48), brassMat);
  const vinylTex = createVinylGrooveTexture();
  const vinylDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.34, 1.34, 0.05, 48),
    new THREE.MeshPhysicalMaterial({ map: vinylTex, metalness: 0.25, roughness: 0.16, clearcoat: 1 })
  );
  vinylDisc.position.y = 0.095;
  const labelMat = new THREE.MeshStandardMaterial({ color: COLORS.gold, emissive: COLORS.gold, emissiveIntensity: 0.25 });
  const vinylLabel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 32), labelMat);
  vinylLabel.position.y = 0.1;
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 12), brassMat);
  spindle.position.y = 0.18;
  platterGroup.add(brassPlatter, vinylDisc, vinylLabel, spindle);
  phonoGroup.add(platterGroup);

  // CONNECTED Curved Swan-Neck Brass Support Bracket mounting Horn cleanly to Cabinet!
  const bracketCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.85, -1.48),
    new THREE.Vector3(0, -0.35, -1.72),
    new THREE.Vector3(0, 0.32, -1.55),
    new THREE.Vector3(0, 0.5, -1.18),
  ]);
  const bracketMesh = new THREE.Mesh(new THREE.TubeGeometry(bracketCurve, 32, 0.095, 14, false), brassMat);
  const mountFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.16, 20), brassMat);
  mountFlange.position.set(0, -0.76, -1.46);
  phonoGroup.add(bracketMesh, mountFlange);

  // Flared Sculpted Golden Gramophone Horn attached directly onto the Swan-Neck Elbow!
  const hornPts = [
    new THREE.Vector2(0.11, 0),
    new THREE.Vector2(0.16, 0.55),
    new THREE.Vector2(0.32, 1.15),
    new THREE.Vector2(0.68, 1.7),
    new THREE.Vector2(1.18, 2.15),
    new THREE.Vector2(1.36, 2.25),
  ];
  const hornMesh = new THREE.Mesh(
    new THREE.LatheGeometry(hornPts, 48),
    new THREE.MeshPhysicalMaterial({
      color: COLORS.gold,
      metalness: 0.9,
      roughness: 0.14,
      clearcoat: 1,
      side: THREE.DoubleSide,
    })
  );
  hornMesh.position.set(0, 0.42, -1.24);
  hornMesh.rotation.x = Math.PI * 0.4;
  hornMesh.castShadow = true;
  phonoGroup.add(hornMesh);

  // Articulated Tonearm + Round Brass Reproducer Soundbox riding the LP groove!
  const tonearm = new THREE.Group();
  tonearm.position.set(1.22, -0.56, -0.92);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.38, 16), brassMat);
  post.position.y = -0.1;
  const armTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 1.48, 12), brassMat);
  armTube.rotation.x = Math.PI / 2;
  armTube.position.z = 0.72;
  const soundbox = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.09, 20), brassMat);
  soundbox.rotation.z = Math.PI / 2;
  soundbox.position.set(0, -0.05, 1.44);
  tonearm.add(post, armTube, soundbox);
  phonoGroup.add(tonearm);

  // Acoustic Sound Wave Rings expanding out of the horn mouth
  const waveRings = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.88, 0.025, 12, 48),
      new THREE.MeshStandardMaterial({
        color: COLORS.gold,
        emissive: COLORS.gold,
        emissiveIntensity: isDark ? 1.3 : 0.4,
        transparent: true,
        opacity: 0.75,
        toneMapped: !isDark,
      })
    );
    r.position.set(0, 1.35, 0.75);
    phonoGroup.add(r);
    return r;
  });

  // Slow-Motion 3D Shatter Shards
  const shards: { mesh: THREE.Mesh; vel: THREE.Vector3; rot: THREE.Vector3 }[] = [];
  for (let i = 0; i < 24; i++) {
    const col = i % 3 === 0 ? COLORS.gold : i % 3 === 1 ? COLORS.coral : 0x181a22;
    const sh = createBrassBox(0.32, 0.14, 0.28, col, { radius: 0.02, emissive: i % 3 === 1 ? 0.65 : 0.1 });
    sh.visible = false;
    group.add(sh);
    const a = (i / 24) * Math.PI * 2;
    shards.push({
      mesh: sh,
      vel: new THREE.Vector3(Math.cos(a) * (1.8 + (i % 4) * 0.42), 0.7 + (i % 5) * 0.42, Math.sin(a) * (1.8 + (i % 3) * 0.45)),
      rot: new THREE.Vector3(1.2 + i * 0.2, 1.5 - i * 0.1, 0.8 + i * 0.15),
    });
  }

  group.add(phonoGroup);

  const phonoLbl = createMuseumLabel(`Mr. Crab’s Gramophone v${initialState.playerGen}.0`, HEX.gold, isDark);
  phonoLbl.position.set(0, -1.95, 2.35);
  group.add(phonoLbl);

  let shatterProgress = 0;

  return {
    group,
    cameraPos: [4.2, 2.7, 6.6],
    targetPos: [0, 0.15, 0],
    update: (t, dt, liveState) => {
      const vs = liveState.vinylState;
      labelMat.color.setHex(vs === 'shaking' || vs === 'shattered' ? COLORS.vermilion : vs === 'bach' ? COLORS.sage : COLORS.gold);
      labelMat.emissive.setHex(vs === 'shaking' || vs === 'shattered' ? COLORS.vermilion : vs === 'bach' ? COLORS.sage : COLORS.gold);

      if (vs === 'bach' || vs === 'shaking') {
        platterGroup.rotation.y -= dt * (vs === 'shaking' ? 8 : 2.6);
        tonearm.rotation.y += (-0.36 - tonearm.rotation.y) * 0.12;
      } else {
        tonearm.rotation.y += (0.15 - tonearm.rotation.y) * 0.12;
      }

      if (vs === 'shaking') {
        phonoGroup.position.x = Math.sin(t * 54) * 0.15;
        phonoGroup.position.z = Math.cos(t * 48) * 0.15;
      } else {
        phonoGroup.position.x = 0;
        phonoGroup.position.z = 0;
      }

      if (vs === 'shattered') {
        shatterProgress = Math.min(1, shatterProgress + dt * 2.1);
        phonoGroup.scale.setScalar(Math.max(0.01, 1 - shatterProgress * 0.35));
        hornMesh.rotation.z = shatterProgress * 0.72;
        hornMesh.position.y = 0.42 + shatterProgress * 0.85;
        shards.forEach((s, idx) => {
          s.mesh.visible = true;
          const ease = 1 - Math.pow(1 - shatterProgress, 3);
          s.mesh.position.set(s.vel.x * ease, -0.25 + s.vel.y * ease + Math.sin(t * 2 + idx) * 0.08, s.vel.z * ease);
          s.mesh.rotation.set(t * s.rot.x * 0.5, t * s.rot.y * 0.5, t * s.rot.z * 0.5);
        });
      } else {
        shatterProgress = 0;
        phonoGroup.scale.setScalar(1);
        hornMesh.rotation.z = 0;
        hornMesh.position.y = 0.42;
        shards.forEach((s) => (s.mesh.visible = false));
      }

      waveRings.forEach((r, idx) => {
        const active = vs === 'bach' || vs === 'shaking';
        r.visible = active;
        if (active) {
          const u = (Math.max(0, t) * (vs === 'shaking' ? 1.8 : 0.75) + idx / 3) % 1;
          r.position.set(0, 1.3 + u * 0.48, 0.75 + u * 2.3);
          r.scale.setScalar(0.65 + u * 1.15);
          const m = r.material as THREE.MeshStandardMaterial;
          m.color.setHex(vs === 'shaking' ? COLORS.vermilion : COLORS.gold);
          m.emissive.setHex(vs === 'shaking' ? COLORS.vermilion : COLORS.gold);
          m.opacity = (1 - u) * 0.8;
        }
      });
    },
  };
}
