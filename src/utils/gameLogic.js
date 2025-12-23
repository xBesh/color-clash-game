// Game configuration
export const GAME_CONFIG = {
  INITIAL_TIME: 30,
  TIME_BONUS: 2,
  BASE_POINTS: 10,
  STREAK_MULTIPLIER: 1.5,
  COLORS: [
    { name: 'Blue', hex: '#3b82f6', class: 'bg-neon-blue' },
    { name: 'Pink', hex: '#ec4899', class: 'bg-neon-pink' },
    { name: 'Green', hex: '#10b981', class: 'bg-neon-green' },
    { name: 'Yellow', hex: '#f59e0b', class: 'bg-neon-yellow' },
    { name: 'Purple', hex: '#a855f7', class: 'bg-neon-purple' },
    { name: 'Red', hex: '#ef4444', class: 'bg-neon-red' }
  ]
};

// Generate random color
export const getRandomColor = () => {
  const colors = GAME_CONFIG.COLORS;
  return colors[Math.floor(Math.random() * colors.length)];
};

// Generate grid of colors with one target color
export const generateColorGrid = (targetColor, gridSize = 9) => {
  const grid = [];
  const targetIndex = Math.floor(Math.random() * gridSize);
  
  for (let i = 0; i < gridSize; i++) {
    if (i === targetIndex) {
      grid.push(targetColor);
    } else {
      let randomColor;
      do {
        randomColor = getRandomColor();
      } while (randomColor.name === targetColor.name);
      grid.push(randomColor);
    }
  }
  
  return grid;
};

// Calculate score with streak multiplier
export const calculateScore = (basePoints, streak) => {
  return Math.floor(basePoints * Math.pow(GAME_CONFIG.STREAK_MULTIPLIER, Math.floor(streak / 3)));
};

// Leaderboard management
export const saveScore = (playerName, score) => {
  const leaderboard = getLeaderboard();
  leaderboard.push({ 
    name: playerName, 
    score, 
    date: new Date().toISOString() 
  });
  
  leaderboard.sort((a, b) => b.score - a.score);
  const topScores = leaderboard.slice(0, 10);
  
  localStorage.setItem('colorClashLeaderboard', JSON.stringify(topScores));
  return topScores;
};

export const getLeaderboard = () => {
  const stored = localStorage.getItem('colorClashLeaderboard');
  return stored ? JSON.parse(stored) : [];
};

// Sound effects (using Web Audio API)
export const playSound = (frequency, duration = 100) => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    console.log('Audio not supported');
  }
};

export const SOUNDS = {
  correct: () => playSound(800, 100),
  wrong: () => playSound(200, 200),
  gameOver: () => {
    playSound(400, 100);
    setTimeout(() => playSound(300, 100), 100);
    setTimeout(() => playSound(200, 200), 200);
  },
  tick: () => playSound(600, 50)
};