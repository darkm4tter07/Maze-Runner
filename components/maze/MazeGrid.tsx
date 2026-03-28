import { View } from 'react-native';
import { MazeCell } from './MazeCell';
import { TrailLayer } from './TrailLayer';
import { PortalCell } from './PortalCell';
import { ThemeColors } from '@/constants/theme';
import { TrailCell } from '@/hooks/usePlayer';
import { Portal } from '@/utils/portalGenerator';

const VISIBILITY_RADIUS = 4.5;
const FADE_START = 3;

interface MazeGridProps {
  maze: number[][];
  playerPos: { row: number; col: number };
  exitPos: { row: number; col: number };
  cellSize: number;
  colors: ThemeColors;
  trail: TrailCell[];
  isNightmare?: boolean;
  portals?: Portal[];
  teleportFlash?: number | null;
}

function getFogOpacity(
  rowIndex: number,
  colIndex: number,
  playerRow: number,
  playerCol: number,
): number {
  const distance = Math.sqrt(
    Math.pow(rowIndex - playerRow, 2) +
    Math.pow(colIndex - playerCol, 2)
  );
  if (distance <= FADE_START) return 1;
  if (distance > VISIBILITY_RADIUS) return 0;
  return 1 - (distance - FADE_START) / (VISIBILITY_RADIUS - FADE_START);
}

export function MazeGrid({
  maze,
  playerPos,
  exitPos,
  cellSize,
  colors,
  trail,
  isNightmare = false,
  portals = [],
  teleportFlash = null,
}: MazeGridProps) {
  const portalWallMap = new Map(
    portals.map(p => [`${p.wallRow},${p.wallCol}`, p])
  );

  return (
    <View style={{ position: 'relative' }}>
      {maze.map((row, rowIndex) => (
        <View key={rowIndex} style={{ flexDirection: 'row' }}>
          {row.map((cell, colIndex) => {
            const isPlayer =
              playerPos.row === rowIndex && playerPos.col === colIndex;
            const isExit =
              exitPos.row === rowIndex && exitPos.col === colIndex;

            const portalWall = portalWallMap.get(`${rowIndex},${colIndex}`);

            const fogOpacity = isNightmare
              ? getFogOpacity(rowIndex, colIndex, playerPos.row, playerPos.col)
              : 1;

            if (portalWall && fogOpacity > 0) {
              return (
                <View
                  key={colIndex}
                  style={{
                    width: cellSize,
                    height: cellSize,
                    opacity: fogOpacity,
                  }}
                >
                  <PortalCell
                    size={cellSize}
                    color={portalWall.color}
                    isFlashing={teleportFlash === portalWall.id}
                  />
                </View>
              );
            }

            const type = isPlayer ? 'player'
                       : isExit   ? 'exit'
                       : cell === 1 ? 'wall'
                       : 'path';

            return (
              <MazeCell
                key={colIndex}
                type={type}
                size={cellSize}
                colors={colors}
                fogOpacity={fogOpacity}
              />
            );
          })}
        </View>
      ))}

      <TrailLayer
        trail={trail}
        cellSize={cellSize}
        colors={colors}
        isNightmare={isNightmare}
        playerPos={playerPos}
        visibilityRadius={VISIBILITY_RADIUS}
      />
    </View>
  );
}