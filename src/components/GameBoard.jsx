import React from 'react';

export default function GameBoard({ targetColor, colorGrid, onColorClick, isGameActive }) {
  return (
    <div className="space-y-6">
      {/* Target Color Display */}
      <div className="bg-game-card rounded-2xl p-6 border-2 border-white/10">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-3 uppercase tracking-wider">
            Find This Color
          </div>
          <div className="flex items-center justify-center gap-4">
            <div 
              className={`w-20 h-20 rounded-xl ${targetColor.class} shadow-lg animate-pulse-fast`}
              style={{ boxShadow: `0 0 30px ${targetColor.hex}` }}
            ></div>
            <div className="text-4xl font-bold text-white">
              {targetColor.name}
            </div>
          </div>
        </div>
      </div>

      {/* Color Grid */}
      <div className="grid grid-cols-3 gap-4">
        {colorGrid.map((color, index) => (
          <button
            key={index}
            onClick={() => onColorClick(color)}
            disabled={!isGameActive}
            className={`
              aspect-square rounded-xl ${color.class}
              transform transition-all duration-200
              hover:scale-110 hover:rotate-3
              active:scale-95
              disabled:opacity-50 disabled:cursor-not-allowed
              shadow-lg hover:shadow-2xl
              border-2 border-white/20
            `}
            style={{ 
              boxShadow: `0 4px 20px ${color.hex}40`,
              filter: isGameActive ? 'brightness(1)' : 'brightness(0.5)'
            }}
          >
            <span className="sr-only">{color.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}