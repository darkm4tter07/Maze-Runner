import { View, Text, Animated, TouchableOpacity } from "react-native";
import { useRef, useEffect, useCallback } from "react";
import { useRouter } from "expo-router";
import { MazeLogo } from "@/components/ui/Icons";

export default function Index() {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslateY = useRef(new Animated.Value(-10)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(10)).current;
  const tapOpacity = useRef(new Animated.Value(0)).current;

  const router = useRouter();

  const subtitle = "FIND YOUR WAY OUT";
  const letters = subtitle.split('');

  const letterOpacities = useRef(
    letters.map(() => new Animated.Value(0))
  ).current;

  const startBlinking = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(tapOpacity, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(tapOpacity, {
          toValue: 0.5,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [tapOpacity]);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(logoTranslateY, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(200),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslateY, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(300),
      Animated.stagger(
        60,
        letterOpacities.map(opacity =>
          Animated.timing(opacity, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          })
        )
      ),
      Animated.delay(400),
    ]).start(() => {
      startBlinking();
    });
  }, [startBlinking]);

  const handleTap = useCallback(() => {
    Animated.timing(tapOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      router.replace('/home');
    });
  }, [tapOpacity]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={handleTap}
      style={{ flex: 1 }}
    >
      <View style={{
        flex: 1,
        backgroundColor: '#080808',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}>

        <Animated.View style={{
          opacity: logoOpacity,
          transform: [{ translateY: logoTranslateY }],
          marginBottom: 8,
        }}>
          <MazeLogo />
        </Animated.View>

        <Animated.Text style={{
          opacity: titleOpacity,
          transform: [{ translateY: titleTranslateY }],
          color: '#ffffff',
          fontSize: 52,
          fontFamily: 'Outfit_700Bold',
          letterSpacing: -1,
          textAlign: 'center',
          lineHeight: 56,
        }}>
          Maze{'\n'}Runner
          <Text style={{ color: '#ef4444' }}>.</Text>
        </Animated.Text>

        <View style={{ flexDirection: 'row', marginTop: 4 }}>
          {letters.map((letter, index) => (
            <Animated.Text
              key={index}
              style={{
                opacity: letterOpacities[index],
                color: '#858585',
                fontSize: 11,
                fontFamily: 'Outfit_400Regular',
                letterSpacing: 3,
              }}
            >
              {letter}
            </Animated.Text>
          ))}
        </View>

        <Animated.Text style={{
          opacity: tapOpacity,
          color: '#858585',
          fontSize: 12,
          fontFamily: 'Outfit_400Regular',
          letterSpacing: 4,
          marginTop: 48,
        }}>
          TAP ANYWHERE TO START
        </Animated.Text>

      </View>
    </TouchableOpacity>
  );
}