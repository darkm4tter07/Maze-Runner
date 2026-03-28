import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { useRef, useEffect } from 'react';
import { ThemeColors } from '@/constants/theme';

interface WinScreenProps {
  moves: number;
  formatted: string;
  onPlayAgain: () => void;
  colors: ThemeColors;
}

export function WinScreen({ moves, formatted, onPlayAgain, colors }: WinScreenProps) {
  const titleScale = useRef(new Animated.Value(0.5)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const statsOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(titleScale, {
          toValue: 1.2,
          useNativeDriver: true,
          speed: 20,
          bounciness: 8,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(titleScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 4,
      }),
      Animated.timing(statsOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <Animated.Text style={{
        opacity: titleOpacity,
        transform: [{ scale: titleScale }],
        color: colors.text,
        fontSize: 36,
        fontFamily: 'Creepster_400Regular',
        letterSpacing: 4,
      }}>
        You Escaped!
      </Animated.Text>

      <Animated.View style={{
        opacity: statsOpacity,
        alignItems: 'center',
        gap: 10,
      }}>
        <Text style={{
          color: colors.textMuted,
          fontSize: 16,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 2,
        }}>
          {moves} moves · {formatted}
        </Text>
        <TouchableOpacity
          onPress={onPlayAgain}
          style={{
            backgroundColor: colors.button,
            paddingHorizontal: 24,
            paddingVertical: 10,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text style={{
            color: colors.text,
            fontSize: 18,
            fontFamily: 'Creepster_400Regular',
            letterSpacing: 2,
          }}>
            Play Again
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}