import { GEBAct } from '../types/story';
import { ACTS_PART_1 } from './actsPart1';
import { ACTS_PART_2 } from './actsPart2';

export const ALL_ACTS: GEBAct[] = [...ACTS_PART_1, ...ACTS_PART_2];

export function getActById(id: string): GEBAct {
  return ALL_ACTS.find((a) => a.id === id) ?? ALL_ACTS[0];
}
