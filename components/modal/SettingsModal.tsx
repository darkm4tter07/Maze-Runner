import { View, Text, TouchableOpacity, Modal, Animated, Switch, Pressable } from 'react-native';
import { useRef, useEffect } from 'react';
import { useSettings } from '@/context/SettingContext';
import { Theme } from '@/constants/theme';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export function SettingsModal({ visible, onClose }: SettingsModalProps) {
  const { theme, setTheme, soundEnabled, toggleSound } = useSettings();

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

  const themes: { label: string; value: Theme; accent: string }[] = [
    { label: 'Dark', value: 'dark', accent: '#ffffff' },
    { label: 'Neon', value: 'neon', accent: '#00d4ff' },
    { label: 'Blood', value: 'blood', accent: '#ef4444' },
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
                Settings
              </Text>
              <Text style={{
                color: '#888888',
                fontSize: 12,
                fontFamily: 'Outfit_400Regular',
                letterSpacing: 1,
              }}>
                Customize your experience
              </Text>
            </View>

            <View style={{ gap: 8 }}>
              <Text style={{
                color: '#888888',
                fontSize: 11,
                fontFamily: 'Outfit_400Regular',
                letterSpacing: 2,
              }}>
                THEME
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {themes.map((t) => {
                  const isSelected = theme === t.value;
                  return (
                    <TouchableOpacity
                      key={t.value}
                      onPress={() => setTheme(t.value)}
                      activeOpacity={0.7}
                      style={{
                        flex: 1,
                        paddingVertical: 12,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: isSelected ? t.accent : '#2a2a2a',
                        backgroundColor: isSelected ? t.accent + '18' : 'transparent',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <View style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: isSelected ? t.accent : '#333333',
                      }} />
                      <Text style={{
                        color: isSelected ? t.accent : '#a3a3a3',
                        fontSize: 13,
                        fontFamily: 'Outfit_700Bold',
                      }}>
                        {t.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={{
              height: 1,
              backgroundColor: '#2a2a2a',
            }} />

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ gap: 4 }}>
                <Text style={{
                  color: '#ffffff',
                  fontSize: 16,
                  fontFamily: 'Outfit_700Bold',
                }}>
                  Sound Effects
                </Text>
                <Text style={{
                  color: '#888888',
                  fontSize: 11,
                  fontFamily: 'Outfit_400Regular',
                  letterSpacing: 1,
                }}>
                  {soundEnabled ? 'Audio is on' : 'Audio is off'}
                </Text>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={toggleSound}
                trackColor={{ false: '#2a2a2a', true: '#ffffff' }}
                thumbColor={soundEnabled ? '#080808' : '#555555'}
              />
            </View>

            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.7}
              style={{
                backgroundColor: '#262626',
                borderRadius: 12,
                paddingVertical: 14,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#ffffff',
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