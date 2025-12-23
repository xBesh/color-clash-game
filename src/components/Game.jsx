import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './GameBoard';
import ScoreBoard from './ScoreBoard';
import Leaderboard from './Leaderboard';
import {
  GAME_CONFIG,
  getRandomColor,
  generateColorGrid,
  calculateScore,
  saveScore,
  getLeaderboard,
  SOUNDS
} from '../utils/gameLogic';

export default function Game() {
  const [gameState, setGameState] = useState('menu'); // menu, playing, gameOver
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_CONFIG.INITIAL_TIME);
  const [targetColor, setTargetColor] = useState(getRandomColor());
  const [colorGrid, setColorGrid] = useState([]);
  const [highScore, setHighScore] = useState(0);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [feedback, setFeedback] = useState(null);

  // Load high score on mount
  useEffect(() => {
    const leaderboard = getLeaderboard();
    if (leaderboard.length > 0) {
      setHighScore(leaderboard[0].score);
    }
  }, []);

  // Generate new round
  const generateNewRound = useCallback(() => {
    const newTarget = getRandomColor();
    setTargetColor(newTarget);
    setColorGrid(generateColorGrid(newTarget));
  }, []);

  // Start game
  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setStreak(0);
    setTimeLeft(GAME_CONFIG.INITIAL_TIME);
    generateNewRound();
    setFeedback(null);
  };

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      endGame();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        if (newTime <= 5 && newTime > 0) {
          SOUNDS.tick();
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  // Handle color click
  const handleColorClick = (clickedColor) => {
    if (gameState !== 'playing') return;

    if (clickedColor.name === targetColor.name) {
      // Correct answer
      SOUNDS.correct();
      const newStreak = streak + 1;
      const points = calculateScore(GAME_CONFIG.BASE_POINTS, newStreak);
      const newScore = score + points;
      
      setScore(newScore);
      setStreak(newStreak);
      setTimeLeft(prev => Math.min(prev + GAME_CONFIG.TIME_BONUS, 60));
      
      setFeedback({ type: 'correct', points });
      setTimeout(() => setFeedback(null), 500);
      
      generateNewRound();
      
      if (newScore > highScore) {
        setHighScore(newScore);
      }
    } else {
      // Wrong answer
      SOUNDS.wrong();
      setStreak(0);
      setTimeLeft(prev => Math.max(prev - 3, 0));
      
      setFeedback({ type: 'wrong' });
      setTimeout(() => setFeedback(null), 500);
    }
  };

  // End game
  const endGame = () => {
    SOUNDS.gameOver();
    setGameState('gameOver');
  };

  // Save score and show leaderboard
  const handleSaveScore = () => {
    if (playerName.trim()) {
      saveScore(playerName.trim(), score);
      const leaderboard = getLeaderboard();
      if (leaderboard.length > 0) {
        setHighScore(leaderboard[0].score);
      }
      setShowLeaderboard(true);
    }
  };

  // Menu screen
  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-game-bg flex items-center justify-center p-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-neon-blue via-neon-pink to-neon-purple bg-clip-text text-transparent animate-pulse">
            COLOR CLASH
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Match the colors as fast as you can! ⚡
          </p>
          
          <div className="bg-game-card rounded-2xl p-8 mb-6 border-2 border-white/10">
            <h2 className="text-2xl font-bold text-white mb-4">How to Play</h2>
            <ul className="text-left text-gray-300 space-y-2">
              <li>🎯 Click the color that matches the target</li>
              <li>⏱️ Race against time - you start with 30 seconds</li>
              <li>✅ Correct answers add 2 seconds</li>
              <li>❌ Wrong answers subtract 3 seconds</li>
              <li>🔥 Build streaks for bonus points!</li>
            </ul>
          </div>

          <button
            onClick={startGame}
            className="bg-gradient-to-r from-neon-blue to-neon-purple text-white text-2xl font-bold py-4 px-12 rounded-xl hover:shadow-2xl hover:shadow-neon-blue/50 transition-all transform hover:scale-105 mb-4"
          >
            START GAME
          </button>

          <button
            onClick={() => setShowLeaderboard(true)}
            className="block w-full bg-game-card text-white font-bold py-3 px-8 rounded-xl hover:bg-white/10 transition-all border-2 border-white/20"
          >
            🏆 View Leaderboard
          </button>
        </div>

        {showLeaderboard && (
          <Leaderboard
            scores={getLeaderboard()}
            onClose={() => setShowLeaderboard(false)}
          />
        )}
      </div>
    );
  }

  // Game over screen
  if (gameState === 'gameOver') {
    return (
      <div className="min-h-screen bg-game-bg flex items-center justify-center p-4">
        <div className="text-center max-w-md w-full">
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-5xl font-bold text-white mb-2">GAME OVER!</h2>
          
          <div className="bg-game-card rounded-2xl p-8 mb-6 border-2 border-white/10">
            <div className="text-gray-400 mb-2">Final Score</div>
            <div className="text-6xl font-bold text-neon-blue mb-4">{score}</div>
            
            {score > highScore && (
              <div className="text-neon-yellow font-bold mb-4 animate-bounce">
                🎉 NEW HIGH SCORE! 🎉
              </div>
            )}

            <div className="text-gray-400 text-sm">
              Longest Streak: {streak} 🔥
            </div>
          </div>

          <div className="bg-game-card rounded-2xl p-6 mb-6 border-2 border-white/10">
            <input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveScore()}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-neon-blue"
              maxLength={20}
            />
            <button
              onClick={handleSaveScore}
              className="w-full bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all"
            >
              Save Score
            </button>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3 px-8 rounded-xl hover:shadow-lg transition-all mb-3"
          >
            Play Again
          </button>

          <button
            onClick={() => setGameState('menu')}
            className="w-full bg-game-card text-white font-bold py-3 px-8 rounded-xl hover:bg-white/10 transition-all border-2 border-white/20"
          >
            Main Menu
          </button>
        </div>

        {showLeaderboard && (
          <Leaderboard
            scores={getLeaderboard()}
            onClose={() => setShowLeaderboard(false)}
          />
        )}
      </div>
    );
  }

  // Playing screen
  return (
    <div className="min-h-screen bg-game-bg p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
            COLOR CLASH
          </h1>
          <button
            onClick={() => setGameState('menu')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕ Quit
          </button>
        </div>

        {/* Score Board */}
        <ScoreBoard
          score={score}
          streak={streak}
          timeLeft={timeLeft}
          highScore={highScore}
        />

        {/* Feedback */}
        {feedback && (
          <div className={`
            text-center py-4 mb-4 rounded-xl font-bold text-2xl
            ${feedback.type === 'correct' ? 'bg-neon-green/20 text-neon-green' : 'bg-neon-red/20 text-neon-red'}
            animate-pulse-fast
          `}>
            {feedback.type === 'correct' ? `+${feedback.points} 🎯` : 'Wrong! ❌'}
          </div>
        )}

        {/* Game Board */}
        <GameBoard
          targetColor={targetColor}
          colorGrid={colorGrid}
          onColorClick={handleColorClick}
          isGameActive={gameState === 'playing'}
        />
      </div>
    </div>
  );
}