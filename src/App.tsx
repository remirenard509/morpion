import React, { useState } from 'react';
import Home from './components/Home';
import Game from './components/Game';
import type { GameSettings } from './types/Game.ts';
import './App.css';

const App: React.FC = (): JSX.Element => {
  const [currentView, setCurrentView] = useState<'home' | 'game'>('home');
  const [gameSettings, setGameSettings] = useState<GameSettings | null>(null);

  const handleStartGame = (settings: GameSettings): void => {
    setGameSettings(settings);
    setCurrentView('game');
  };

  const handleReturnToHome = (): void => {
    setCurrentView('home');
    setGameSettings(null);
  };

  return (
    <div className="app">
      {currentView === 'home' && <Home onStartGame={handleStartGame} />}
      {currentView === 'game' && gameSettings && (
        <Game settings={gameSettings} onReturnToHome={handleReturnToHome} />
      )}
    </div>
  );
};

export default App;
