import { View, Text, TouchableOpacity, Modal, Animated, Switch, Pressable } from 'react-native';
import { useRef, useEffect } from 'react';
import { useSettings, Difficulty } from '@/context/SettingContext';

interface DifficultyModalProps {
  visible: boolean;
  onClose: () => void;
}

export function DifficultyModal({ visible, onClose }: DifficultyModalProps) {
  const { difficulty, setDifficulty, riftEnabled, toggleRift } = useSettings();

  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 6,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.85,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const difficulties: { label: string; value: Difficulty; isNightmare?: boolean }[] = [
    { label: 'Easy', value: 'easy' },
    { label: 'Medium', value: 'medium' },
    { label: 'Hard', value: 'hard' },
    { label: 'Nightmare', value: 'nightmare', isNightmare: true },
  ];

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.75)',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Pressable onPress={() => {}}>
          <Animated.View style={{
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
            backgroundColor: '#111111',
            borderRadius: 20,
            padding: 24,
            width: 300,
            borderWidth: 1,
            borderColor: '#2a2a2a', 
            gap: 20,
          }}>

            <View style={{ gap: 6 }}>
              <Text style={{
                color: '#ffffff',
                fontSize: 22,
                fontFamily: 'Outfit_700Bold',
              }}>
                Difficulty
              </Text>
              <Text style={{
                color: '#888888', // Much brighter subtitle
                fontSize: 12,
                fontFamily: 'Outfit_400Regular',
                letterSpacing: 1,
              }}>
                Select your challenge level
              </Text>
            </View>

            <View style={{ gap: 8 }}>
              {difficulties.map((item) => {
                const isSelected = difficulty === item.value;
                const borderColor = isSelected
                  ? item.isNightmare ? '#ef4444' : '#ffffff'
                  : item.isNightmare ? '#5a1818' : '#333333'; // Brighter unselected borders
                const bgColor = isSelected
                  ? item.isNightmare ? '#1a0505' : '#ffffff'
                  : 'transparent';
                const textColor = isSelected
                  ? item.isNightmare ? '#ef4444' : '#080808'
                  : item.isNightmare ? '#dc2626' : '#a3a3a3'; // Brighter unselected text

                return (
                  <TouchableOpacity
                    key={item.value}
                    onPress={() => setDifficulty(item.value)}
                    activeOpacity={0.7}
                    style={{
                      backgroundColor: bgColor,
                      borderWidth: 1,
                      borderColor,
                      borderRadius: 12,
                      paddingVertical: 14,
                      paddingHorizontal: 18,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text style={{
                      color: textColor,
                      fontSize: 16,
                      fontFamily: 'Outfit_700Bold',
                    }}>
                      {item.label}
                    </Text>
                    {isSelected && (
                      <View style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: item.isNightmare ? '#ef4444' : '#080808',
                      }} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={{
              height: 1,
              backgroundColor: '#2a2a2a', // Lightened divider
            }} />

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ gap: 4 }}>
                <Text style={{
                  color: riftEnabled ? '#a78bfa' : '#a3a3a3', // Brighter disabled state
                  fontSize: 16,
                  fontFamily: 'Outfit_700Bold',
                }}>
                  Rift Mode
                </Text>
                <Text style={{
                  color: riftEnabled ? '#c4b5fd' : '#737373', // Brighter enabled & disabled subtitles
                  fontSize: 11,
                  fontFamily: 'Outfit_400Regular',
                  letterSpacing: 1,
                }}>
                  {riftEnabled ? 'Portals are active' : 'Random portals'}
                </Text>
              </View>
              <Switch
                value={riftEnabled}
                onValueChange={toggleRift}
                trackColor={{ false: '#2a2a2a', true: '#7c3aed' }}
                thumbColor={riftEnabled ? '#ffffff' : '#888888'} // Brighter toggle thumbs
              />
            </View>

            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.7}
              style={{
                backgroundColor: '#262626', // Lighter background for the button
                borderRadius: 12,
                paddingVertical: 14,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#ffffff', // High contrast text so users can actually read "DONE"
                fontSize: 14,
                fontFamily: 'Outfit_700Bold',
                letterSpacing: 1,
              }}>
                DONE
              </Text>
            </TouchableOpacity>

          </Animated.View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}