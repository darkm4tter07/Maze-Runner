import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useState, useEffect, useCallback, useMemo, memo, useRef } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { generateMaze } from '@/utils/mazeGenerator';
import { MazeGrid } from '@/components/maze/MazeGrid';
import { Controls } from '@/components/maze/Controls';
import { usePlayer } from '@/hooks/usePlayer';
import { useTimer } from '@/hooks/useTimer';
import { useSound } from '@/hooks/useSound';
import { usePortals } from '@/hooks/usePortal';
import { WinScreen } from '@/components/maze/WinScreen';
import { RiftToast } from '@/components/ui/RiftToast';
import { useSettings } from '@/context/SettingContext';
import { themes, ThemeColors } from '@/constants/theme';
import { Difficulty } from '@/context/SettingContext';

const mazeSizes: Record<Difficulty, number> = {
  easy: 7,
  medium: 11,
  hard: 15,
  nightmare: 19,
};

const StatsRow = memo(({
  moves,
  formatted,
  currentBest,
  colors,
  riftEnabled,
  riftCount,
}: {
  moves: number;
  formatted: string;
  currentBest: string | null;
  colors: ThemeColors;
  riftEnabled: boolean;
  riftCount: number;
}) => (
  <View style={{
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  }}>
    <View style={{ alignItems: 'center' }}>
      <Text style={{
        color: colors.textMuted,
        fontSize: 11,
        fontFamily: 'Creepster_400Regular',
        letterSpacing: 2,
      }}>MOVES</Text>
      <Text style={{
        color: colors.text,
        fontSize: 20,
        fontFamily: 'Creepster_400Regular',
        width: 50,
        textAlign: 'center',
      }}>{moves}</Text>
    </View>

    <View style={{ width: 1, height: 32, backgroundColor: colors.textMuted }} />

    <View style={{ alignItems: 'center' }}>
      <Text style={{
        color: colors.textMuted,
        fontSize: 11,
        fontFamily: 'Creepster_400Regular',
        letterSpacing: 2,
      }}>TIME</Text>
      <Text style={{
        color: colors.text,
        fontSize: 20,
        fontFamily: 'Creepster_400Regular',
        width: 90,
        textAlign: 'center',
      }}>{formatted}</Text>
    </View>

    <View style={{ width: 1, height: 32, backgroundColor: colors.textMuted }} />

    <View style={{ alignItems: 'center' }}>
      <Text style={{
        color: colors.textMuted,
        fontSize: 11,
        fontFamily: 'Creepster_400Regular',
        letterSpacing: 2,
      }}>BEST</Text>
      <Text style={{
        color: colors.text,
        fontSize: 20,
        fontFamily: 'Creepster_400Regular',
        width: 90,
        textAlign: 'center',
      }}>{currentBest ?? '--:--.--'}</Text>
    </View>

    {riftEnabled && (
      <>
        <View style={{ width: 1, height: 32, backgroundColor: colors.textMuted }} />
        <View style={{ alignItems: 'center' }}>
          <Text style={{
            color: '#7c3aed',
            fontSize: 11,
            fontFamily: 'Creepster_400Regular',
            letterSpacing: 2,
          }}>RIFTS</Text>
          <Text style={{
            color: '#a78bfa',
            fontSize: 20,
            fontFamily: 'Creepster_400Regular',
            width: 40,
            textAlign: 'center',
          }}>{riftCount}</Text>
        </View>
      </>
    )}
  </View>
));

export default function Game() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const {
    difficulty,
    theme,
    soundEnabled,
    bestScores,
    updateBestScore,
    toggleSound,
    riftEnabled,
  } = useSettings();

  const colors = themes[theme];

  const MAZE_CONTAINER_SIZE = useMemo(() => {
    if (isLandscape) {
      return Math.floor(Math.min(height * 0.88, width * 0.55));
    }
    const topSectionHeight = 120;
    const controlsHeight = 160;
    const padding = 48;
    const available = height - topSectionHeight - controlsHeight - padding;
    return Math.floor(Math.min(width * 0.92, available));
  }, [width, height, isLandscape]);

  const [maze, setMaze] = useState<number[][]>([]);
  const [won, setWon] = useState(false);
  const [winData, setWinData] = useState<{
    formatted: string;
    milliseconds: number;
  } | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastPortalColor, setToastPortalColor] = useState('#a78bfa');
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cellSize = useMemo(() => {
    const size = mazeSizes[difficulty];
    const wallGridSize = size * 2 + 1;
    return Math.floor(MAZE_CONTAINER_SIZE / wallGridSize);
  }, [difficulty, MAZE_CONTAINER_SIZE]);

  const { milliseconds, formatted, start, stop, reset } = useTimer();
  const { playMove, playWall, playWin } = useSound();

  const {
    portals,
    initPortals,
    checkPortalEntry,
    teleportFlash,
    riftCount,
    resetPortals,
  } = usePortals(maze, riftEnabled);

  const generateNewMaze = useCallback(() => {
    const size = mazeSizes[difficulty];
    const newMaze = generateMaze(size, size);
    setMaze(newMaze);
    setWon(false);
    setWinData(null);
    reset();
    resetPortals();
  }, [difficulty, reset, resetPortals]);

  useEffect(() => {
    generateNewMaze();
  }, [generateNewMaze]);

  useEffect(() => {
    if (maze.length > 0 && riftEnabled) {
      initPortals();
    }
  }, [maze, riftEnabled]);

  const handleWin = useCallback(() => {
    setWon(true);
    stop();
    if (soundEnabled) playWin();
    setWinData({ formatted, milliseconds });
  }, [stop, playWin, soundEnabled, formatted, milliseconds]);

  useEffect(() => {
    if (winData) {
      updateBestScore(difficulty, winData.formatted, winData.milliseconds, riftEnabled);
    }
  }, [winData]);

  const handleMove = useCallback(() => {
    if (soundEnabled) playMove();
  }, [soundEnabled, playMove]);

  const handleWall = useCallback(() => {
    if (soundEnabled) playWall();
  }, [soundEnabled, playWall]);

  const handlePortalEnter = useCallback((wallRow: number, wallCol: number) => {
    const result = checkPortalEntry(wallRow, wallCol);
    if (!result) return null;

    const portal = portals.find(p => p.id === result.exitPortalId);
    const color = portal?.color ?? '#a78bfa';

    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastPortalColor(color);
    setToastVisible(true);
    toastTimeoutRef.current = setTimeout(() => setToastVisible(false), 2000);

    return result;
  }, [checkPortalEntry, portals]);

  const { position, move, moves, trail } = usePlayer(
    maze,
    handleWin,
    start,
    handleMove,
    handleWall,
    handlePortalEnter,
  );

  if (maze.length === 0) return null;

  const currentBest = riftEnabled
    ? bestScores[`${difficulty}_rift` as keyof typeof bestScores]
    : bestScores[difficulty];

  const Header = (
    <View style={{
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 8,
    }}>
      <TouchableOpacity
        onPress={() => router.replace('/home')}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.textMuted,
        }}
      >
        <Text style={{
          color: colors.textMuted,
          fontSize: 14,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 2,
        }}>
          Back
        </Text>
      </TouchableOpacity>

      <View style={{ alignItems: 'center' }}>
        <Text style={{
          color: difficulty === 'nightmare' ? '#ef4444' : colors.text,
          fontSize: 20,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 4,
          textTransform: 'uppercase',
        }}>
          {difficulty}
        </Text>
        {riftEnabled && (
          <Text style={{
            color: '#7c3aed',
            fontSize: 11,
            fontFamily: 'Creepster_400Regular',
            letterSpacing: 2,
          }}>
            RIFT MODE
          </Text>
        )}
      </View>

      <TouchableOpacity
        onPress={toggleSound}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.textMuted,
        }}
      >
        <Text style={{
          color: colors.textMuted,
          fontSize: 14,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 2,
        }}>
          {soundEnabled ? 'SFX ON' : 'SFX OFF'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const MazeSection = (
    <View style={{
      width: MAZE_CONTAINER_SIZE,
      height: MAZE_CONTAINER_SIZE,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <MazeGrid
        maze={maze}
        playerPos={position}
        exitPos={{ row: maze.length - 2, col: maze[0].length - 2 }}
        cellSize={cellSize}
        colors={colors}
        trail={trail}
        isNightmare={difficulty === 'nightmare'}
        portals={riftEnabled ? portals : []}
        teleportFlash={teleportFlash}
      />
      <RiftToast
        visible={toastVisible}
        portalColor={toastPortalColor}
        riftCount={riftCount}
      />
    </View>
  );

  const ControlsSection = (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      {won ? (
        <WinScreen
          moves={moves}
          formatted={winData?.formatted ?? formatted}
          onPlayAgain={generateNewMaze}
          colors={colors}
        />
      ) : (
        <Controls onMove={move} colors={colors} />
      )}
    </View>
  );

  if (isLandscape) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        {Header}
        <View style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          paddingHorizontal: 24,
        }}>
          {MazeSection}
          <View style={{
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}>
            <StatsRow
              moves={moves}
              formatted={formatted}
              currentBest={currentBest ?? null}
              colors={colors}
              riftEnabled={riftEnabled}
              riftCount={riftCount}
            />
            {ControlsSection}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        paddingVertical: 8,
        paddingHorizontal: 16,
      }}>
        {Header}
        <StatsRow
          moves={moves}
          formatted={formatted}
          currentBest={currentBest ?? null}
          colors={colors}
          riftEnabled={riftEnabled}
          riftCount={riftCount}
        />
        {MazeSection}
        {ControlsSection}
      </View>
    </SafeAreaView>
  );
}