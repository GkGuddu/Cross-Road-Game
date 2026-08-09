import { create } from 'zustand';

const minTileIndex = -8;
const maxTileIndex = 8;

function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateForestMetadata() {
  const occupiedTiles = new Set();
  const trees = Array.from({ length: randInt(3, 5) }, () => {
    let tileIndex;
    do {
      tileIndex = randInt(minTileIndex, maxTileIndex);
    } while (occupiedTiles.has(tileIndex));
    occupiedTiles.add(tileIndex);

    const height = randomElement([20, 45, 60]);
    return { tileIndex, height };
  });

  return { type: 'forest', trees };
}

function generateCarLaneMetadata() {
  const direction = randomElement([true, false]);
  const speed = randomElement([130, 160, 195]);
  const occupiedTiles = new Set();

  const vehicles = Array.from({ length: randInt(2, 3) }, () => {
    let initialTileIndex;
    do {
      initialTileIndex = randInt(minTileIndex, maxTileIndex);
    } while (occupiedTiles.has(initialTileIndex));
    occupiedTiles.add(initialTileIndex - 1);
    occupiedTiles.add(initialTileIndex);
    occupiedTiles.add(initialTileIndex + 1);

    const color = randomElement([0xa52523, 0xbdb638, 0x78b14b, 0x3b82f6, 0x8b5cf6]);

    return { initialTileIndex, color };
  });

  return { type: 'car', direction, speed, vehicles };
}

function generateTruckLaneMetadata() {
  const direction = randomElement([true, false]);
  const speed = randomElement([110, 140, 175]);
  const occupiedTiles = new Set();

  const vehicles = Array.from({ length: randInt(1, 2) }, () => {
    let initialTileIndex;
    do {
      initialTileIndex = randInt(minTileIndex, maxTileIndex);
    } while (occupiedTiles.has(initialTileIndex));
    occupiedTiles.add(initialTileIndex - 2);
    occupiedTiles.add(initialTileIndex - 1);
    occupiedTiles.add(initialTileIndex);
    occupiedTiles.add(initialTileIndex + 1);
    occupiedTiles.add(initialTileIndex + 2);

    const color = randomElement([0xd97706, 0xd946ef, 0x0284c7, 0x16a34a]);

    return { initialTileIndex, color };
  });

  return { type: 'truck', direction, speed, vehicles };
}

function generateRow() {
  const type = randomElement(['car', 'truck', 'forest', 'car']);
  if (type === 'car') return generateCarLaneMetadata();
  if (type === 'truck') return generateTruckLaneMetadata();
  return generateForestMetadata();
}

export function generateRows(amount) {
  const rows = [];
  for (let i = 0; i < amount; i++) {
    rows.push(generateRow());
  }
  return rows;
}

export const useMapStore = create((set) => ({
  rows: generateRows(25),

  addRows: (count = 15) => {
    const newRows = generateRows(count);
    set((state) => ({ rows: [...state.rows, ...newRows] }));
  },

  reset: () => set({ rows: generateRows(25) }),
}));
