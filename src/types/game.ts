export type Player = 'X' | 'O' | null;
export type GameMode = 'normal' | 'three-move';
export type GameType = 'pvp' | 'vs-computer';
export type GameStatus = 'playing' | 'win' | 'draw';

export interface GameSettings {
  player1Name: string;
  player2Name: string;
  gameMode: GameMode;
  gameType: GameType;
}

export interface GameState {
  squares: Player[];
  currentPlayer: 'X' | 'O';
  gameStatus: GameStatus;
  winner: Player;
  moveCount: number;
}

export interface PlayerMoves {
  X: number[];
  O: number[];
}
