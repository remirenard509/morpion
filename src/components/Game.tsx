import React, { useState, useEffect } from 'react';
import Board from './Board';
import type { GameSettings, GameState, Player, PlayerMoves } from '../types/Game.ts';
import { getGameStatus, calculateWinner, makeComputerMove } from '../utils/GameLogic.ts';

interface GameProps {
  settings: GameSettings;
  onReturnToHome: () => void;
}

const Game: React.FC<GameProps> = ({ settings, onReturnToHome }): JSX.Element => {
  const [gameState, setGameState] = useState<GameState>({
    squares: Array(9).fill(null),
    currentPlayer: 'X',
    gameStatus: 'playing',
    winner: null,
    moveCount: 0
  });

  const [playerMoves, setPlayerMoves] = useState<PlayerMoves>({ X: [], O: [] });

  useEffect((): (() => void) => {
    if (settings.gameType === 'vs-computer' && 
        gameState.currentPlayer === 'O' && 
        gameState.gameStatus === 'playing') {
      
      const timer: NodeJS.Timeout = setTimeout((): void => {
        const availableMoves = gameState.squares
          .map((square, index) => square === null ? index : -1)
          .filter(index => index !== -1);
        
        if (availableMoves.length > 0) {
          const computerMove: number = makeComputerMove(gameState.squares, 'O');
          handleSquareClick(computerMove);
        }
      }, 500);

      return (): void => clearTimeout(timer);
    }
  }, [gameState.currentPlayer, gameState.gameStatus, settings.gameType, gameState.squares]);

  const handleSquareClick = (index: number): void => {
    if (gameState.gameStatus !== 'playing' || gameState.squares[index] !== null) {
      return;
    }

    const currentPlayerMoves = playerMoves[gameState.currentPlayer];
    let newSquares: Player[] = [...gameState.squares];
    let newPlayerMoves = { ...playerMoves };

    if (settings.gameMode === 'three-move') {
      if (currentPlayerMoves.length >= 3) {
        // Retirer le pion le plus ancien
        const oldestMove = currentPlayerMoves[0];
        newSquares[oldestMove] = null;
        
        newPlayerMoves[gameState.currentPlayer] = [
          ...currentPlayerMoves.slice(1),
          index
        ];
      } else {
        newPlayerMoves[gameState.currentPlayer] = [...currentPlayerMoves, index];
      }
    } else {
      newPlayerMoves[gameState.currentPlayer] = [...currentPlayerMoves, index];
    }

    newSquares[index] = gameState.currentPlayer;

    const winner: Player = calculateWinner(newSquares);
    const gameStatus = getGameStatus(newSquares);

    setGameState({
      squares: newSquares,
      currentPlayer: gameState.currentPlayer === 'X' ? 'O' : 'X',
      gameStatus,
      winner,
      moveCount: gameState.moveCount + 1
    });

    setPlayerMoves(newPlayerMoves);
  };

  const resetGame = (): void => {
    setGameState({
      squares: Array(9).fill(null),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      moveCount: 0
    });
    setPlayerMoves({ X: [], O: [] });
  };

  const getStatusMessage = (): string => {
    if (gameState.gameStatus === 'win') {
      const winnerName = gameState.winner === 'X' ? settings.player1Name : settings.player2Name;
      return `${winnerName} a gagné !`;
    }
    if (gameState.gameStatus === 'draw') {
      return 'Match nul !';
    }
    const currentPlayerName = gameState.currentPlayer === 'X' ? settings.player1Name : settings.player2Name;
    return `Au tour de ${currentPlayerName}`;
  };

  return (
    <div className="game">
      <div className="game-header">
        <h2>Partie en cours</h2>
        <div className="game-info">
          <div className="status">{getStatusMessage()}</div>
          <div className="players-info">
            <div className={`player-info ${gameState.currentPlayer === 'X' ? 'active' : ''}`}>
              <span className="player-name">{settings.player1Name} (X)</span>
              {settings.gameMode === 'three-move' && (
                <span className="piece-count">Pions: {playerMoves.X.length}/3</span>
              )}
            </div>
            <div className={`player-info ${gameState.currentPlayer === 'O' ? 'active' : ''}`}>
              <span className="player-name">{settings.player2Name} (O)</span>
              {settings.gameMode === 'three-move' && (
                <span className="piece-count">Pions: {playerMoves.O.length}/3</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <Board 
        squares={gameState.squares}
        onClick={handleSquareClick}
        playerMoves={playerMoves}
        currentPlayer={gameState.currentPlayer}
        gameMode={settings.gameMode}
      />

      <div className="game-actions">
        <button onClick={resetGame}>Nouvelle partie</button>
        <button onClick={onReturnToHome}>Retour à l'accueil</button>
      </div>
    </div>
  );
};

export default Game;
