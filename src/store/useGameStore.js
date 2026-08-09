import { create } from 'zustand';

export const CHARACTER_OPTIONS = [
  { id: 'chicken', name: 'Chick', color: 0xffffff, accent: 0xf0619a, icon: '🐣' },
  { id: 'duck', name: 'Ducky', color: 0xfacc15, accent: 0xf97316, icon: '🐥' },
  { id: 'frog', name: 'Froggo', color: 0x22c55e, accent: 0x15803d, icon: '🐸' },
  { id: 'fox', name: 'Foxy', color: 0xeab308, accent: 0xd97706, icon: '🦊' }
];

export const playerState = {
  currentRow: 0,
  currentTile: 0,
  movesQueue: [],
  ref: null,
};

export function resetPlayerState() {
  playerState.currentRow = 0;
  playerState.currentTile = 0;
  playerState.movesQueue = [];
  if (playerState.ref) {
    playerState.ref.position.x = 0;
    playerState.ref.position.y = 0;
    if (playerState.ref.children[0]) {
      playerState.ref.children[0].rotation.z = 0;
      playerState.ref.children[0].position.z = 0;
    }
  }
}

export function queueMove(direction, mapRows) {
  const minTileIndex = -8;
  const maxTileIndex = 8;

  const totalMoves = [...playerState.movesQueue, direction];
  let finalRow = playerState.currentRow;
  let finalTile = playerState.currentTile;

  for (const move of totalMoves) {
    if (move === 'forward') finalRow += 1;
    if (move === 'backward') finalRow -= 1;
    if (move === 'left') finalTile -= 1;
    if (move === 'right') finalTile += 1;
  }

  if (finalRow < 0 || finalTile < minTileIndex || finalTile > maxTileIndex) {
    return false;
  }

  const targetRow = mapRows[finalRow - 1];
  if (targetRow && targetRow.type === 'forest') {
    const hitsTree = targetRow.trees.some((tree) => tree.tileIndex === finalTile);
    if (hitsTree) return false;
  }

  playerState.movesQueue.push(direction);
  return true;
}

export const useGameStore = create((set, get) => ({
  status: 'start', // 'start' | 'running' | 'over'
  score: 0,
  highScore: 0,
  character: CHARACTER_OPTIONS[0],
  soundEnabled: true,
  isHydrated: false,

  initStore: () => {
    if (typeof window !== 'undefined' && !get().isHydrated) {
      const savedScore = Number(localStorage.getItem('crossroad_highscore') || 0);
      const savedSound = localStorage.getItem('crossroad_sound') !== 'false';
      set({ highScore: savedScore, soundEnabled: savedSound, isHydrated: true });
    }
  },

  setCharacter: (characterId) => {
    const char = CHARACTER_OPTIONS.find(c => c.id === characterId) || CHARACTER_OPTIONS[0];
    set({ character: char });
  },

  toggleSound: () => {
    const newSound = !get().soundEnabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('crossroad_sound', String(newSound));
    }
    set({ soundEnabled: newSound });
  },

  startGame: () => {
    resetPlayerState();
    set({ status: 'running', score: 0 });
  },

  updateScore: (rowIndex) => {
    set((state) => {
      const newScore = Math.max(rowIndex, state.score);
      const newHighScore = Math.max(newScore, state.highScore);
      if (typeof window !== 'undefined' && newHighScore > state.highScore) {
        localStorage.setItem('crossroad_highscore', String(newHighScore));
      }
      return { score: newScore, highScore: newHighScore };
    });
  },

  endGame: () => {
    set({ status: 'over' });
  },

  resetGame: () => {
    resetPlayerState();
    set({ status: 'running', score: 0 });
  },
}));
