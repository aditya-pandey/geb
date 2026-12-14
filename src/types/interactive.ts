import { ToyId } from './story';

export type ExplorableKey =
  | ToyId
  | 'hero-braid'
  | 'guide-neurons'
  | 'guide-chess'
  | 'guide-godel-dome';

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
  // Act 3: Nested Portals & Fractal Tree
  act3Mode: 'portals' | 'tree';
  portalDepth: number; // 0..3
  treeDepth: number; // 3..6
  treeAngle: number; // 15..45
  // Act 4: Brass Phonograph & Crab Canon
  act4Mode: 'phonograph' | 'crab';
  playerGen: number;
  vinylState: 'idle' | 'bach' | 'shaking' | 'shattered';
  crabBeat: number | null;
  // Act 5: Gödel Cipher & Two-Level Vision
  tntFormula: string;
  twoLevelFlip: boolean;
  // Act 6: DNA Ribosome & Incompleteness Castle
  act6Mode: 'dna' | 'spheres';
  dnaMode: 'code' | 'data';
  incompState: 'idle' | 'contradiction' | 'unprovable' | 'patched';
  patchCount: number;
  // Act 7: Aunt Hillary Ant Colony & Möbius Strip
  act7Mode: 'ants' | 'mobius';
  antZoom: number; // 0..100
  antPulseCount: number;
  // Act 8: BlooP/FlooP & Infinite Mirror "I"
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
  treeAngle: 28,
  act4Mode: 'phonograph',
  playerGen: 1,
  vinylState: 'idle',
  crabBeat: null,
  tntFormula: '0=0',
  twoLevelFlip: false,
  act6Mode: 'dna',
  dnaMode: 'code',
  incompState: 'idle',
  patchCount: 0,
  act7Mode: 'ants',
  antZoom: 18,
  antPulseCount: 0,
  act8Mode: 'mirror',
  loopKind: 'bloop',
  loopStep: 0,
  mirrorDepth: 10,
  mirrorTwist: 14,
};
