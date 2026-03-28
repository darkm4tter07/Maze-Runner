import { useRef, useEffect } from 'react';
import { Animated, View } from 'react-native';

interface PortalCellProps {
  size: number;
  color: string;
  isFlashing: boolean;
}

export function PortalCell({ size, color, isFlashing }: PortalCellProps) {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;
  const flashAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (!isFlashing) return;
    Animated.sequence([
      Animated.parallel([
        Animated.timing(flashAnim, {
          toValue: 1,
          duration: 80,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1.4,
          useNativeDriver: true,
          speed: 40,
          bounciness: 10,
        }),
      ]),
      Animated.parallel([
        Animated.timing(flashAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 12,
          bounciness: 4,
        }),
      ]),
    ]).start();
  }, [isFlashing]);

  const innerSize = Math.max(2, Math.floor(size * 0.45));

  return (
    <Animated.View style={{
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{ scale: scaleAnim }],
    }}>
      <Animated.View style={{
        position: 'absolute',
        width: size,
        height: size,
        backgroundColor: color,
        opacity: pulseAnim,
      }} />

      <View style={{
        width: innerSize,
        height: innerSize,
        backgroundColor: '#000000',
        borderRadius: 1,
        zIndex: 2,
      }} />

      <Animated.View style={{
        position: 'absolute',
        width: size,
        height: size,
        backgroundColor: '#ffffff',
        opacity: flashAnim,
        zIndex: 3,
      }} />
    </Animated.View>
  );
}