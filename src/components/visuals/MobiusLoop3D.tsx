import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface MobiusLoop3DProps {
  isDark: boolean;
  heightClass?: string;
  compact?: boolean;
}

/**
 * Interactive HD 3D Golden Möbius Strip Sculpture (The Eternal Strange Loop).
 * A glowing traveler walks continuously along ONE surface, passes through both "sides"
 * without ever crossing an edge, and completes a full 4π loop back to its origin!
 */
export const MobiusLoop3D: React.FC<MobiusLoop3DProps> = ({
  isDark,
  heightClass = 'h-[320px]',
  compact = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.15 : 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = isDark ? 0.85 : 0.95;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 60);
    camera.position.set(0, 2.7, compact ? 5.6 : 6.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 10;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;

    // Warm Museum Gallery Lighting
    const hemi = new THREE.HemisphereLight(0xfffbeb, isDark ? 0x1c1917 : 0xd6d3c8, 0.85);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.6);
    key.position.set(5, 9, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    const rim = new THREE.DirectionalLight(0x3b82f6, isDark ? 0.95 : 0.45);
    rim.position.set(-6, 4, -5);
    scene.add(hemi, key, rim);

    // Parametric Möbius Strip Geometry (high-res smooth 160 × 24 mesh!)
    const uSegs = 160;
    const vSegs = 24;
    const R = 1.95;
    const halfWidth = 0.54;

    const evalMobius = (u: number, v: number, target = new THREE.Vector3()) => {
      const halfU = u * 0.5;
      const r = R + v * Math.cos(halfU);
      const x = r * Math.cos(u);
      const z = r * Math.sin(u);
      const y = v * Math.sin(halfU);
      return target.set(x, y, z);
    };

    const positions: number[] = [];
    const indices: number[] = [];
    const colors: number[] = [];
    const cGold = new THREE.Color(0xd97706);
    const cCream = new THREE.Color(0xfbbf24);
    const cTeal = new THREE.Color(0x0f766e);

    for (let i = 0; i <= uSegs; i++) {
      const u = (i / uSegs) * Math.PI * 2;
      for (let j = 0; j <= vSegs; j++) {
        const vNorm = j / vSegs; // 0..1
        const v = (vNorm * 2 - 1) * halfWidth;
        const p = evalMobius(u, v);
        positions.push(p.x, p.y, p.z);

        // Edge-to-center warm metallic gold gradient with subtle teal center track
        const edgeDist = Math.abs(vNorm - 0.5) * 2;
        const col = edgeDist < 0.16
          ? cTeal.clone().lerp(cGold, edgeDist / 0.16)
          : cGold.clone().lerp(cCream, (edgeDist - 0.16) / 0.84);
        colors.push(col.r, col.g, col.b);
      }
    }

    for (let i = 0; i < uSegs; i++) {
      for (let j = 0; j < vSegs; j++) {
        const a = i * (vSegs + 1) + j;
        const b = (i + 1) * (vSegs + 1) + j;
        const c = (i + 1) * (vSegs + 1) + (j + 1);
        const d = i * (vSegs + 1) + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }

    const mobiusGeo = new THREE.BufferGeometry();
    mobiusGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    mobiusGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    mobiusGeo.setIndex(indices);
    mobiusGeo.computeVertexNormals();

    const mobiusMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const mobiusMesh = new THREE.Mesh(mobiusGeo, mobiusMat);
    mobiusMesh.castShadow = true;
    mobiusMesh.receiveShadow = true;
    scene.add(mobiusMesh);

    // Continuous Single Edge Pipe (4π closed loop!) in Prussian Cobalt
    const edgePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 180; i++) {
      const u = (i / 180) * Math.PI * 4;
      edgePts.push(evalMobius(u, halfWidth));
    }
    const edgeTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts, true), 220, 0.028, 10, true),
      new THREE.MeshPhysicalMaterial({
        color: isDark ? 0x60a5fa : 0x1d4ed8,
        emissive: isDark ? 0x3b82f6 : 0x1d4ed8,
        emissiveIntensity: isDark ? 0.55 : 0.15,
        metalness: 0.6,
        roughness: 0.2,
      })
    );
    scene.add(edgeTube);

    // Glowing Traveler Sphere walking continuously along ONE side (4π period!)
    const traveler = new THREE.Group();
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xe11d48,
        emissive: 0xf43f5e,
        emissiveIntensity: isDark ? 0.85 : 0.35,
        metalness: 0.2,
        roughness: 0.12,
        clearcoat: 1,
      })
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.02, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.75 })
    );
    traveler.add(bead, ring);
    scene.add(traveler);

    // Subtle soft shadow catcher floor
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 64),
      new THREE.ShadowMaterial({ opacity: isDark ? 0.32 : 0.12 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.35;
    floor.receiveShadow = true;
    scene.add(floor);

    let rafId = 0;
    const start = performance.now();
    const pNow = new THREE.Vector3();
    const pU = new THREE.Vector3();
    const pV = new THREE.Vector3();
    const tangentU = new THREE.Vector3();
    const tangentV = new THREE.Vector3();
    const normal = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const t = (now - start) / 1000;

      // Traveler glides continuously around u ∈ [0, 4π] hovering slightly above the normal!
      const u = (t * 0.75) % (Math.PI * 4);
      evalMobius(u, 0, pNow);
      evalMobius(u + 0.01, 0, pU);
      evalMobius(u, 0.01, pV);
      tangentU.subVectors(pU, pNow).normalize();
      tangentV.subVectors(pV, pNow).normalize();
      normal.crossVectors(tangentU, tangentV).normalize();

      // Notice normal smoothly flips sign after 2π — so traveler visits BOTH "faces"!
      traveler.position.copy(pNow).addScaledVector(normal, 0.19);
      ring.rotation.x = t * 2.4;
      ring.rotation.y = t * 1.6;

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(1, container.clientWidth);
      const nh = Math.max(1, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      mobiusGeo.dispose();
      mobiusMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [isDark, compact]);

  return (
    <div className={`relative w-full ${heightClass} cursor-grab active:cursor-grabbing`}>
      <div ref={mountRef} className="h-full w-full" />
      <div className="pointer-events-none absolute bottom-2 right-3 rounded-full border border-rule bg-card/85 px-2.5 py-0.5 font-mono text-[10px] text-whisper backdrop-blur-sm">
        Drag to orbit · 1-Sided 4π Strange Loop
      </div>
    </div>
  );
};
