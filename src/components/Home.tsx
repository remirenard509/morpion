import React, { useState } from 'react';
import type { GameMode, GameType, GameSettings } from '../types/Game.ts';

interface HomeProps {
  onStartGame: (settings: GameSettings) => void;
}

const Home: React.FC<HomeProps> = ({ onStartGame }): JSX.Element => {
  const [player1Name, setPlayer1Name] = useState<string>('Joueur 1');
  const [player2Name, setPlayer2Name] = useState<string>('Joueur 2');
  const [gameMode, setGameMode] = useState<GameMode>('normal');
  const [gameType, setGameType] = useState<GameType>('pvp');

  const handleStartGame = (): void => {
    const settings: GameSettings = {
      player1Name,
      player2Name: gameType === 'vs-computer' ? 'Ordinateur' : player2Name,
      gameMode,
      gameType
    };
    onStartGame(settings);
  };

  return (
    <div className="home">
      <h1>Morpion</h1>
      
      <div className="settings">
        <div className="setting-group">
          <label>Pseudonyme Joueur 1 (X):</label>
          <input
            type="text"
            value={player1Name}
            onChange={(e) => setPlayer1Name(e.target.value)}
          />
        </div>

        {gameType === 'pvp' && (
          <div className="setting-group">
            <label>Pseudonyme Joueur 2 (O):</label>
            <input
              type="text"
              value={player2Name}
              onChange={(e) => setPlayer2Name(e.target.value)}
            />
          </div>
        )}

        <div className="setting-group">
          <label>Mode de jeu:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="normal"
                checked={gameMode === 'normal'}
                onChange={(e) => setGameMode(e.target.value as GameMode)}
              />
              Normal
            </label>
            <label>
              <input
                type="radio"
                value="three-move"
                checked={gameMode === 'three-move'}
                onChange={(e) => setGameMode(e.target.value as GameMode)}
              />
              3 Coups
            </label>
          </div>
          <small className="mode-description">
            {gameMode === 'three-move' 
              ? 'Maximum 3 pions par joueur. Le 4ème coup fait disparaître le premier pion.'
              : 'Jeu classique du morpion'
            }
          </small>
        </div>

        <div className="setting-group">
          <label>Type de jeu:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="pvp"
                checked={gameType === 'pvp'}
                onChange={(e) => setGameType(e.target.value as GameType)}
              />
              Joueur vs Joueur
            </label>
            <label>
              <input
                type="radio"
                value="vs-computer"
                checked={gameType === 'vs-computer'}
                onChange={(e) => setGameType(e.target.value as GameType)}
              />
              vs Ordinateur
            </label>
          </div>
        </div>
      </div>

      <button className="start-button" onClick={handleStartGame}>
        Commencer le jeu
      </button>
    </div>
  );
};

export default Home;
