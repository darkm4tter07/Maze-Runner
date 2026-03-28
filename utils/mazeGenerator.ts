const N = 1, S = 2, E = 4, W = 8; // Bitmask values for directions (each direction is a unique power of 2)

const DX: Record<number, number> = { [E]: 1, [W]: -1, [N]: 0, [S]: 0 };
const DY: Record<number, number> = { [E]: 0, [W]: 0, [N]: -1, [S]: 1 };
const OPPOSITE: Record<number, number> = { [E]: W, [W]: E, [N]: S, [S]: N };

function shuffle<T>(array: T[]): T[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function carvePassagesFrom(cx: number, cy: number, grid: number[][]) {
  const directions = shuffle([N, S, E, W]);

  for (const direction of directions) {
    const nx = cx + DX[direction];
    const ny = cy + DY[direction];

    if (
      ny >= 0 && ny < grid.length &&
      nx >= 0 && nx < grid[ny].length &&
      grid[ny][nx] === 0
    ) {
      grid[cy][cx] |= direction;
      grid[ny][nx] |= OPPOSITE[direction];
      carvePassagesFrom(nx, ny, grid);
    }
  }
}

function convertToWallGrid(bitmaskGrid: number[][]): number[][] {
  const rows = bitmaskGrid.length;
  const cols = bitmaskGrid[0].length;

  const wallRows = rows * 2 + 1;
  const wallCols = cols * 2 + 1;

  const wallGrid = Array.from({ length: wallRows }, () =>
    Array(wallCols).fill(1)
  );

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const wr = row * 2 + 1;
      const wc = col * 2 + 1;

      wallGrid[wr][wc] = 0;

      if (bitmaskGrid[row][col] & S) wallGrid[wr + 1][wc] = 0;
      if (bitmaskGrid[row][col] & E) wallGrid[wr][wc + 1] = 0;
    }
  }

  return wallGrid;
}

export function generateMaze(rows: number, cols: number): number[][] {
  const bitmaskGrid = Array.from({ length: rows }, () =>
    Array(cols).fill(0)
  );

  carvePassagesFrom(0, 0, bitmaskGrid);

  const wallGrid = convertToWallGrid(bitmaskGrid);

  wallGrid[1][0] = 0;
  wallGrid[rows * 2 - 1][cols * 2] = 0;

  return wallGrid;
}