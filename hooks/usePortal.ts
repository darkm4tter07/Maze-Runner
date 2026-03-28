import { useState, useCallback } from 'react';
import { Portal, generatePortals, getPortalExit } from '@/utils/portalGenerator';

export interface TeleportResult {
  exitRow: number;
  exitCol: number;
  exitPortalId: number;
}

export function usePortals(maze: number[][], riftEnabled: boolean) {
  const [portals, setPortals] = useState<Portal[]>([]);
  const [lastTeleportedPortalId, setLastTeleportedPortalId] = useState<number | null>(null);
  const [teleportFlash, setTeleportFlash] = useState<number | null>(null);
  const [riftCount, setRiftCount] = useState(0);

  const initPortals = useCallback(() => {
    if (!riftEnabled || maze.length === 0) {
      setPortals([]);
      return;
    }
    const generated = generatePortals(maze);
    setPortals(generated);
    setLastTeleportedPortalId(null);
    setTeleportFlash(null);
    setRiftCount(0);
  }, [maze, riftEnabled]);

  const checkPortalEntry = useCallback((
        wallRow: number,
        wallCol: number,
        ): TeleportResult | null => {
        if (!riftEnabled || portals.length === 0) return null;

        const enteredPortal = portals.find(
            p => p.wallRow === wallRow && p.wallCol === wallCol
        );

        if (!enteredPortal) return null;

        const exit = getPortalExit(enteredPortal.id, portals, maze);
        if (!exit) return null;

        const exitPortal = portals.find(p =>
            p.wallRow !== enteredPortal.wallRow ||
            p.wallCol !== enteredPortal.wallCol
        );

        const exitPortalId = exitPortal?.id ?? -1;

        setLastTeleportedPortalId(exitPortalId);
        setTeleportFlash(exitPortalId);
        setRiftCount(c => c + 1);

        setTimeout(() => setTeleportFlash(null), 600);

        return {
            exitRow: exit.row,
            exitCol: exit.col,
            exitPortalId,
        };
    }, [riftEnabled, portals, maze, lastTeleportedPortalId]);

  const resetPortals = useCallback(() => {
    setLastTeleportedPortalId(null);
    setTeleportFlash(null);
    setRiftCount(0);
  }, []);

  return {
    portals,
    initPortals,
    checkPortalEntry,
    teleportFlash,
    riftCount,
    resetPortals,
  };
}