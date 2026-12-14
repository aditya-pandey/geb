import React from 'react';
import { ExplorableKey, GEBInteractiveState } from '../types/interactive';
import {
  FormalChessExplorable,
  GodelTruthMapExplorable,
  HeroBraidExplorable,
  MatterToMindExplorable,
} from './HeroAndGuideExplorables';
import {
  Act1MuPuzzleExplorable,
  Act2PqIsomorphismExplorable,
  Act3RecursionExplorable,
  Act4PhonographCrabExplorable,
} from './Acts1to4Explorables';
import {
  Act5GodelEncoderExplorable,
  Act6DnaIncompletenessExplorable,
  Act7AntColonyMobiusExplorable,
  Act8BloopMirrorExplorable,
} from './Acts5to8Explorables';

interface InteractiveExplorableStageProps {
  worldKey: ExplorableKey;
  interactiveState: GEBInteractiveState;
  isDark: boolean;
}

export const InteractiveExplorableStage: React.FC<InteractiveExplorableStageProps> = ({
  worldKey,
  interactiveState,
  isDark,
}) => {
  const renderScene = () => {
    switch (worldKey) {
      case 'hero-braid':
        return <HeroBraidExplorable isDark={isDark} />;
      case 'guide-neurons':
        return <MatterToMindExplorable isDark={isDark} />;
      case 'guide-chess':
        return <FormalChessExplorable isDark={isDark} />;
      case 'guide-godel-dome':
        return <GodelTruthMapExplorable isDark={isDark} />;
      case 'mu-puzzle':
        return <Act1MuPuzzleExplorable state={interactiveState} isDark={isDark} />;
      case 'pq-isomorphism':
        return <Act2PqIsomorphismExplorable state={interactiveState} isDark={isDark} />;
      case 'recursion-labyrinth':
        return <Act3RecursionExplorable state={interactiveState} isDark={isDark} />;
      case 'phonograph-crab':
        return <Act4PhonographCrabExplorable state={interactiveState} isDark={isDark} />;
      case 'godel-encoder':
        return <Act5GodelEncoderExplorable state={interactiveState} isDark={isDark} />;
      case 'quine-incompleteness':
        return <Act6DnaIncompletenessExplorable state={interactiveState} isDark={isDark} />;
      case 'ant-colony-loop':
        return <Act7AntColonyMobiusExplorable state={interactiveState} isDark={isDark} />;
      case 'bloop-consciousness':
        return <Act8BloopMirrorExplorable state={interactiveState} isDark={isDark} />;
    }
  };

  return (
    <div className="relative h-full w-full gallery-stage-bg overflow-hidden">
      {renderScene()}
    </div>
  );
};
