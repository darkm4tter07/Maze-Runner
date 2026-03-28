import { useState, useCallback, useEffect } from 'react';
import { Portal } from '@/utils/portalGenerator';

const TRAIL_LENGTH = 12;

export interface TrailCell {
  row: number;
  col: number;
  opacity: number;
  id: number;
}

export function usePlayer(
  maze: number[][],
  onWin: () => void,
  onFirstMove: () => void,
  onMove: () => void,
  onWall: () => void,
  onPortalEnter?: (entryRow: number, entryCol: number) => { exitRow: number; exitCol: number; exitPortalId: number } | null,
) {
  const [position, setPosition] = useState({ row: 1, col: 1 });
  const [moves, setMoves] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const [trail, setTrail] = useState<TrailCell[]>([]);
  const [stepId, setStepId] = useState(0);

  const exitRow = maze.length - 2;
  const exitCol = maze[0]?.length - 2;

  useEffect(() => {
    setPosition({ row: 1, col: 1 });
    setMoves(0);
    setHasMoved(false);
    setTrail([]);
    setStepId(0);
  }, [maze]);

  const updateTrail = useCallback((fromRow: number, fromCol: number) => {
    setStepId(id => {
      const newId = id + 1;
      setTrail(prevTrail => {
        const updated = [
          { row: fromRow, col: fromCol, opacity: 0.85, id: newId },
          ...prevTrail,
        ].slice(0, TRAIL_LENGTH);

        return updated.map((cell, index) => ({
          ...cell,
          opacity: Math.max(0, 0.85 * Math.pow(0.72, index)),
        }));
      });
      return newId;
    });
  }, []);

  const move = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    setPosition(current => {
      const next = { ...current };

      if (direction === 'up')    next.row -= 1;
      if (direction === 'down')  next.row += 1;
      if (direction === 'left')  next.col -= 1;
      if (direction === 'right') next.col += 1;

      const maxRow = maze.length - 1;
      const maxCol = maze[0]?.length - 1;

      if (next.row < 0 || next.row > maxRow) { onWall(); return current; }
      if (next.col < 0 || next.col > maxCol) { onWall(); return current; }

      const isWall = maze[next.row]?.[next.col] === 1;

      if (isWall && onPortalEnter) {
        const teleport = onPortalEnter(next.row, next.col);
        if (teleport) {
          if (!hasMoved) {
            onFirstMove();
            setHasMoved(true);
          }

          setMoves(m => m + 1);
          onMove();
          updateTrail(current.row, current.col);

          if (teleport.exitRow === exitRow && teleport.exitCol === exitCol) {
            onWin();
          }

          return { row: teleport.exitRow, col: teleport.exitCol };
        }
      }

      if (isWall) { onWall(); return current; }

      if (!hasMoved) {
        onFirstMove();
        setHasMoved(true);
      }

      setMoves(m => m + 1);
      onMove();
      updateTrail(current.row, current.col);

      if (next.row === exitRow && next.col === exitCol) {
        onWin();
      }

      return next;
    });
  }, [maze, exitRow, exitCol, onWin, onFirstMove, onMove, onWall, onPortalEnter, hasMoved, updateTrail]);

  return { position, move, moves, trail };
}