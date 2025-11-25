import React from 'react';
import Square from './Square';
import type { Player, PlayerMoves, GameMode } from '../types/Game.ts';

interface BoardProps {
  squares: Player[];
  onClick: (index: number) => void;
  playerMoves: PlayerMoves;
  currentPlayer: 'X' | 'O';
  gameMode: GameMode;
}

const Board: React.FC<BoardProps> = ({ 
  squares, 
  onClick, 
  playerMoves, 
  currentPlayer,
  gameMode 
}): JSX.Element => {
  const renderSquare = (index: number): JSX.Element => {
    const isOldestPiece = gameMode === 'three-move' && 
      (playerMoves.X[0] === index || playerMoves.O[0] === index);
    
    return (
      <Square
        key={index}
        value={squares[index]}
        onClick={() => onClick(index)}
        isSmall={isOldestPiece}
      />
    );
  };

  return (
    <div className="board">
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
};

export default Board;
