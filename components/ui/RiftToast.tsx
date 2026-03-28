import { useRef, useEffect } from 'react';
import { Animated, Text, View } from 'react-native';

interface RiftToastProps {
  visible: boolean;
  portalColor: string;
  riftCount: number;
}

export function RiftToast({ visible, portalColor, riftCount }: RiftToastProps) {
  const translateY = useRef(new Animated.Value(40)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const messages = [
    'The rift swallowed you...',
    'Reality tore apart...',
    'You slipped through the void...',
    'The maze shifted...',
    'Darkness took you...',
    'The portal had other plans...',
    'You have been rifted...',
    'The void spat you out...',
  ];

  const message = messages[riftCount % messages.length];

  useEffect(() => {
    if (!visible) return;

    Animated.sequence([
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(1200),
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -20,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      translateY.setValue(40);
      opacity.setValue(0);
    });
  }, [visible, riftCount]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        bottom: 24,
        alignSelf: 'center',
        opacity,
        transform: [{ translateY }],
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <View style={{
        backgroundColor: '#0d0d0d',
        borderWidth: 1,
        borderColor: portalColor,
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 10,
        alignItems: 'center',
        gap: 2,
      }}>
        <Text style={{
          color: portalColor,
          fontSize: 16,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 3,
        }}>
          RIFT #{riftCount}
        </Text>
        <Text style={{
          color: portalColor + 'aa',
          fontSize: 12,
          fontFamily: 'Creepster_400Regular',
          letterSpacing: 1,
        }}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}