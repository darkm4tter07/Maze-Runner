import { View } from 'react-native';
import { ThemeColors } from '@/constants/theme';

type CellType = 'wall' | 'path' | 'player' | 'exit';

interface MazeCellProps {
  type: CellType;
  size: number;
  colors: ThemeColors;
  fogOpacity?: number;
}

export function MazeCell({ type, size, colors, fogOpacity = 1 }: MazeCellProps) {
  const cellColors: Record<CellType, string> = {
    wall: colors.wall,
    path: colors.path,
    player: colors.player,
    exit: colors.exit,
  };

  return (
    <View style={{
      width: size,
      height: size,
      backgroundColor: fogOpacity === 0 ? '#000000' : cellColors[type],
      opacity: fogOpacity,
    }} />
  );
}