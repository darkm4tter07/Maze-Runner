import { View, Text, TouchableOpacity, Modal, Animated, Pressable } from 'react-native';
import { useRef, useEffect, useState } from 'react';
import { useSettings, Difficulty } from '@/context/SettingContext';

interface HighScoresModalProps {
  visible: boolean;
  onClose: () => void;
}

export function HighScoresModal({ visible, onClose }: HighScoresModalProps) {
  const [showRiftScores, setShowRiftScores] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { bestScores } = useSettings();

  const normalScoreRows: { label: string; diff: Difficulty }[] = [
    { label: 'Easy', diff: 'easy' },
    { label: 'Medium', diff: 'medium' },
    { label: 'Hard', diff: 'hard' },
    { label: 'Nightmare', diff: 'nightmare' },
  ];

  const riftScoreRows: { label: string; diff: string }[] = [
    { label: 'Easy', diff: 'easy_rift' },
    { label: 'Medium', diff: 'medium_rift' },
    { label: 'Hard', diff: 'hard_rift' },
    { label: 'Nightmare', diff: 'nightmare_rift' },
  ];

  useEffect(() => {
    if (!visible) {
        setTimeout(() => setShowRiftScores(false), 300);
    }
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

  const activeRows = showRiftScores ? riftScoreRows : normalScoreRows;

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
            
            {/* Header */}
            <View style={{ gap: 6 }}>
              <Text style={{
                color: '#ffffff',
                fontSize: 22,
                fontFamily: 'Outfit_700Bold',
              }}>
                Best Scores
              </Text>
              <Text style={{
                color: '#888888', 
                fontSize: 12,
                fontFamily: 'Outfit_400Regular',
                letterSpacing: 1,
              }}>
                Your fastest escape times
              </Text>
            </View>

            {/* Segmented Control (Two buttons in a rounded rectangle) */}
            <View style={{
              flexDirection: 'row',
              backgroundColor: '#1a1a1a', 
              borderRadius: 12,
              padding: 4,
              borderWidth: 1,
              borderColor: '#2a2a2a',
            }}>
              <TouchableOpacity
                onPress={() => setShowRiftScores(false)}
                activeOpacity={0.7}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  backgroundColor: !showRiftScores ? '#2a2a2a' : 'transparent', // Lightens when active
                  borderRadius: 8,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: !showRiftScores ? '#ffffff' : '#737373',
                  fontSize: 14,
                  fontFamily: 'Outfit_700Bold',
                }}>
                  Standard
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowRiftScores(true)}
                activeOpacity={0.7}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  backgroundColor: showRiftScores ? '#2a2a2a' : 'transparent',
                  borderRadius: 8,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: showRiftScores ? '#a78bfa' : '#737373', // Subtle purple for active rift mode
                  fontSize: 14,
                  fontFamily: 'Outfit_700Bold',
                }}>
                  Rift Mode
                </Text>
              </TouchableOpacity>
            </View>

            {/* Score Table */}
            <View style={{
              borderWidth: 1,
              borderColor: '#2a2a2a',
              borderRadius: 12,
              overflow: 'hidden',
            }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 10,
                paddingHorizontal: 16,
                backgroundColor: '#1a1a1a',
                borderBottomWidth: 1,
                borderBottomColor: '#2a2a2a',
              }}>
                <Text style={{
                  color: '#888888',
                  fontSize: 11,
                  fontFamily: 'Outfit_700Bold',
                  letterSpacing: 2,
                }}>DIFFICULTY</Text>
                <Text style={{
                  color: '#888888',
                  fontSize: 11,
                  fontFamily: 'Outfit_700Bold',
                  letterSpacing: 2,
                }}>BEST TIME</Text>
              </View>

              {activeRows.map((row, index) => {
                const isNightmare = row.diff.includes('nightmare');
                const score = bestScores[row.diff as keyof typeof bestScores];
                
                return (
                  <View
                    key={row.diff}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingVertical: 14,
                      paddingHorizontal: 16,
                      backgroundColor: index % 2 === 0 ? 'transparent' : '#141414',
                      borderBottomWidth: index < activeRows.length - 1 ? 1 : 0,
                      borderBottomColor: '#2a2a2a',
                    }}
                  >
                    <Text style={{
                      color: isNightmare ? '#ef4444' : '#a3a3a3',
                      fontSize: 15,
                      fontFamily: 'Outfit_700Bold',
                    }}>
                      {row.label}
                    </Text>
                    <Text style={{
                      color: score
                        ? isNightmare ? '#ef4444' : showRiftScores ? '#a78bfa' : '#ffffff'
                        : '#555555',
                      fontSize: 15,
                      fontFamily: 'Outfit_400Regular',
                      letterSpacing: 1,
                    }}>
                      {score ?? '--:--.--'}
                    </Text>
                  </View>
                );
              })}
            </View>

            {/* Done Button */}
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