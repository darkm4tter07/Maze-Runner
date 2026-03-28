export interface Portal {
  id: number;
  wallRow: number;
  wallCol: number;
  entryRow: number;
  entryCol: number;
  color: string;
}

const PORTAL_COLORS = [
  '#a78bfa',
  '#22d3ee',
  '#fb923c',
  '#f472b6',
  '#a3e635',
];

const PORTAL_COUNT = 5;

function getAdjacentPaths(
  wallRow: number,
  wallCol: number,
  maze: number[][]
): { row: number; col: number }[] {
  const neighbors = [
    { row: wallRow - 1, col: wallCol },
    { row: wallRow + 1, col: wallCol },
    { row: wallRow, col: wallCol - 1 },
    { row: wallRow, col: wallCol + 1 },
  ];

  return neighbors.filter(n =>
    n.row > 0 &&
    n.row < maze.length - 1 &&
    n.col > 0 &&
    n.col < maze[0].length - 1 &&
    maze[n.row][n.col] === 0
  );
}

export function generatePortals(maze: number[][]): Portal[] {
  const rows = maze.length;
  const cols = maze[0].length;
  const portals: Portal[] = [];
  const usedWalls = new Set<string>();

  let attempts = 0;
  const maxAttempts = 1000;

  while (portals.length < PORTAL_COUNT && attempts < maxAttempts) {
    attempts++;

    const wallRow = Math.floor(Math.random() * (rows - 2)) + 1;
    const wallCol = Math.floor(Math.random() * (cols - 2)) + 1;

    const key = `${wallRow},${wallCol}`;

    if (maze[wallRow][wallCol] !== 1) continue;
    if (usedWalls.has(key)) continue;

    const adjacentPaths = getAdjacentPaths(wallRow, wallCol, maze);
    if (adjacentPaths.length === 0) continue;

    const entryPath = adjacentPaths[
      Math.floor(Math.random() * adjacentPaths.length)
    ];

    usedWalls.add(key);

    portals.push({
      id: portals.length,
      wallRow,
      wallCol,
      entryRow: entryPath.row,
      entryCol: entryPath.col,
      color: PORTAL_COLORS[portals.length % PORTAL_COLORS.length],
    });
  }

  return portals;
}

export function getPortalExit(
  enteredPortalId: number,
  portals: Portal[],
  maze: number[][]
): { row: number; col: number } | null {
  const otherPortals = portals.filter(p => p.id !== enteredPortalId);

  if (otherPortals.length === 0) return null;

  const exitPortal = otherPortals[
    Math.floor(Math.random() * otherPortals.length)
  ];

  const availableExits = getAdjacentPaths(
    exitPortal.wallRow,
    exitPortal.wallCol,
    maze
  );

  if (availableExits.length === 0) return null;

  return availableExits[
    Math.floor(Math.random() * availableExits.length)
  ];
}