import React from 'react';
import { ToyId } from '../../types/story';
import { MuPuzzleToy, PqIsomorphismToy } from './ToysAct1And2';
import { PhonographCrabToy, RecursionLabyrinthToy } from './ToysAct3And4';
import { GodelEncoderToy, QuineIncompletenessToy } from './ToysAct5And6';
import { AntColonyLoopToy, BloopConsciousnessToy } from './ToysAct7And8';

interface ToyRouterProps {
  toyId: ToyId;
  isDark: boolean;
}

export const ToyRouter: React.FC<ToyRouterProps> = ({ toyId, isDark }) => {
  switch (toyId) {
    case 'mu-puzzle':
      return <MuPuzzleToy />;
    case 'pq-isomorphism':
      return <PqIsomorphismToy />;
    case 'recursion-labyrinth':
      return <RecursionLabyrinthToy />;
    case 'phonograph-crab':
      return <PhonographCrabToy />;
    case 'godel-encoder':
      return <GodelEncoderToy />;
    case 'quine-incompleteness':
      return <QuineIncompletenessToy />;
    case 'ant-colony-loop':
      return <AntColonyLoopToy isDark={isDark} />;
    case 'bloop-consciousness':
      return <BloopConsciousnessToy isDark={isDark} />;
  }
};
