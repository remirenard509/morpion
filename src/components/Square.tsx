import React from 'react';
import type { Player } from '../types/Game.ts';

interface SquareProps {
  value: Player;
  onClick: () => void;
  isSmall?: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isSmall = false }): JSX.Element => {
  return (
    <button 
      className={`square ${isSmall ? 'small' : ''}`}
      onClick={onClick}
      disabled={value !== null}
    >
      {value}
    </button>
  );
};

export default Square;
