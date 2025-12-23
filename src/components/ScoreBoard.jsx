import React from 'react';

export default function ScoreBoard({ score, streak, timeLeft, highScore }) {
  const getStreakColor = () => {
    if (streak >= 9) return 'text-neon-purple';
    if (streak >= 6) return 'text-neon-pink';
    if (streak >= 3) return 'text-neon-yellow';
    return 'text-neon-blue';
  };

  const getTimeColor = () => {
    if (timeLeft <= 5) return 'text-neon-red animate-pulse-fast';
    if (timeLeft <= 10) return 'text-neon-yellow';
    return 'text-neon-green';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-game-card rounded-xl p-4 border-2 border-neon-blue/30 hover:border-neon-blue/60 transition-all">
        <div className="text-gray-400 text-sm mb-1">Score</div>
        <div className="text-3xl font-bold text-neon-blue">{score}</div>
      </div>
      
      <div className="bg-game-card rounded-xl p-4 border-2 border-neon-pink/30 hover:border-neon-pink/60 transition-all">
        <div className="text-gray-400 text-sm mb-1">Streak</div>
        <div className={`text-3xl font-bold ${getStreakColor()}`}>
          {streak}🔥
        </div>
      </div>
      
      <div className="bg-game-card rounded-xl p-4 border-2 border-neon-green/30 hover:border-neon-green/60 transition-all">
        <div className="text-gray-400 text-sm mb-1">Time</div>
        <div className={`text-3xl font-bold ${getTimeColor()}`}>
          {timeLeft}s
        </div>
      </div>
      
      <div className="bg-game-card rounded-xl p-4 border-2 border-neon-purple/30 hover:border-neon-purple/60 transition-all">
        <div className="text-gray-400 text-sm mb-1">Best</div>
        <div className="text-3xl font-bold text-neon-purple">{highScore}</div>
      </div>
    </div>
  );
}