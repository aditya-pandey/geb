export type BraidStrand = 'BACH' | 'ESCHER' | 'GÖDEL' | 'BRAID';
export type ActColor = 'gold' | 'cobalt' | 'vermilion' | 'sage';

export type ToyId =
  | 'mu-puzzle'
  | 'pq-isomorphism'
  | 'recursion-labyrinth'
  | 'phonograph-crab'
  | 'godel-encoder'
  | 'quine-incompleteness'
  | 'ant-colony-loop'
  | 'bloop-consciousness';

export interface DialogueLine {
  speaker: 'Achilles' | 'Tortoise' | 'Crab' | 'Anteater' | 'Genie';
  text: string;
}

export interface StoryBeat {
  id: string;
  eyebrow: string;
  heading: string;
  story: string[];
  tryThis?: string;
  ahaTitle?: string;
  ahaBody?: string;
  deepDiveTitle?: string;
  deepDiveBody?: string;
  toyFocus?: string;
}

export interface RiddleCheck {
  question: string;
  choices: string[];
  correctIndex: number;
  reveal: string;
}

export interface GEBAct {
  id: string;
  actNumber: number;
  lectureLabel: string;
  duration: string;
  videoUrl: string;
  strand: BraidStrand;
  color: ActColor;
  title: string;
  plainHook: string;
  essenceTag: string;
  toyId: ToyId;
  toyName: string;
  dialogueTitle: string;
  dialogue: DialogueLine[];
  beats: StoryBeat[];
  riddle: RiddleCheck;
}
