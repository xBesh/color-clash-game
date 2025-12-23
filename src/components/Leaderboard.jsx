import React from 'react';

export default function Leaderboard({ scores, onClose }) {
  const getMedalEmoji = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return '🎮';
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-game-card rounded-2xl p-8 max-w-md w-full border-2 border-neon-purple/50 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <span className="text-4xl">🏆</span>
            Leaderboard
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ✕
          </button>
        </div>

        {scores.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-400">No scores yet!</p>
            <p className="text-gray-500 text-sm mt-2">Be the first to play!</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {scores.map((entry, index) => (
              <div
                key={index}
                className={`
                  flex items-center justify-between p-4 rounded-xl
                  ${index < 3 ? 'bg-gradient-to-r from-neon-purple/20 to-neon-pink/20' : 'bg-white/5'}
                  border border-white/10 hover:border-white/30 transition-all
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getMedalEmoji(index)}</span>
                  <div>
                    <div className="text-white font-semibold">{entry.name}</div>
                    <div className="text-gray-400 text-xs">
                      {new Date(entry.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-neon-blue">
                  {entry.score}
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-6 bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}