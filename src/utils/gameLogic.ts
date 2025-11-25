import type { Player, GameStatus } from '../types/game';

export const calculateWinner = (squares: Player[]): Player => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Lignes horizontales
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Lignes verticales
    [0, 4, 8], [2, 4, 6]             // Diagonales
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

export const getGameStatus = (squares: Player[]): GameStatus => {
  const winner = calculateWinner(squares);
  if (winner) return 'win';
  if (squares.every(square => square !== null)) return 'draw';
  return 'playing';
};

export const makeComputerMove = (squares: Player[], player: 'X' | 'O'): number => {
  const availableMoves = squares
    .map((square, index) => square === null ? index : -1)
    .filter(index => index !== -1);

  if (availableMoves.length === 0) return -1;

  // Essayer de gagner
  for (const move of availableMoves) {
    const testSquares = [...squares];
    testSquares[move] = player;
    if (calculateWinner(testSquares) === player) {
      return move;
    }
  }

  // Bloquer l'adversaire
  const opponent = player === 'X' ? 'O' : 'X';
  for (const move of availableMoves) {
    const testSquares = [...squares];
    testSquares[move] = opponent;
    if (calculateWinner(testSquares) === opponent) {
      return move;
    }
  }

  // Priorité : centre, coins, côtés
  const priorityMoves = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  for (const move of priorityMoves) {
    if (availableMoves.includes(move)) {
      return move;
    }
  }

  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
};
