import { View, Animated } from 'react-native';
import { useRef, useEffect } from 'react';
import { TrailCell } from '@/hooks/usePlayer';
import { ThemeColors } from '@/constants/theme';

interface TrailCellViewProps {
  cell: TrailCell;
  cellSize: number;
  colors: ThemeColors;
  fogOpacity: number;
}

function TrailCellView({ cell, cellSize, colors, fogOpacity }: TrailCellViewProps) {
  const animOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animOpacity, {
      toValue: cell.opacity * fogOpacity,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [cell.opacity, fogOpacity]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: cell.row * cellSize,
        left: cell.col * cellSize,
        width: cellSize,
        height: cellSize,
        backgroundColor: colors.player,
        opacity: animOpacity,
      }}
    />
  );
}

interface TrailLayerProps {
  trail: TrailCell[];
  cellSize: number;
  colors: ThemeColors;
  isNightmare?: boolean;
  playerPos: { row: number; col: number };
  visibilityRadius: number;
}

export function TrailLayer({
  trail,
  cellSize,
  colors,
  isNightmare = false,
  playerPos,
  visibilityRadius,
}: TrailLayerProps) {
  return (
    <>
      {trail.map(cell => {
        const distance = Math.sqrt(
          Math.pow(cell.row - playerPos.row, 2) +
          Math.pow(cell.col - playerPos.col, 2)
        );
        const fogOpacity = isNightmare
          ? Math.max(0, 1 - distance / visibilityRadius)
          : 1;

        return (
          <TrailCellView
            key={cell.id}
            cell={cell}
            cellSize={cellSize}
            colors={colors}
            fogOpacity={fogOpacity}
          />
        );
      })}
    </>
  );
}