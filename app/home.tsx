import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Outfit_700Bold, Outfit_400Regular } from '@expo-google-fonts/outfit';
import { MazeLogo, PlayIcon, DifficultyIcon, SettingsIcon, TrophyIcon } from '@/components/ui/Icons';
import { DifficultyModal } from '@/components/modal/DifficultyModal';
import { SettingsModal } from '@/components/modal/SettingsModal';
import { HighScoresModal } from '@/components/modal/HighScoresModal';

export default function Home() {
  const router = useRouter();
  const [difficultyVisible, setDifficultyVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [highScoresVisible, setHighScoresVisible] = useState(false);

  const [fontsLoaded] = useFonts({ Outfit_700Bold, Outfit_400Regular });
  if (!fontsLoaded) return null;

  const menuItems = [
    {
      label: 'Play',
      onPress: () => router.push('/game'),
      primary: true,
      icon: <PlayIcon />,
    },
    {
      label: 'Difficulty',
      onPress: () => setDifficultyVisible(true),
      primary: false,
      icon: <DifficultyIcon color="#a3a3a3" />,
    },
    {
      label: 'Settings',
      onPress: () => setSettingsVisible(true),
      primary: false,
      icon: <SettingsIcon color="#a3a3a3" />,
    },
    {
      label: 'High Scores',
      onPress: () => setHighScoresVisible(true),
      primary: false,
      icon: <TrophyIcon color="#a3a3a3" />,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#080808' }}>
      <View style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        flexDirection: 'column',
        paddingHorizontal: 24,
      }}>

        <View style={{
          alignItems: 'center',
          gap: 12,
          marginRight: 0,
        }}>
          <MazeLogo />
          <View style={{ alignItems: 'center', gap: 2 }}>
            <Text style={{
              color: '#ffffff',
              fontSize: 44,
              fontFamily: 'Outfit_700Bold',
              lineHeight: 48,
              textAlign: 'center',
            }}>
              Maze{'\n'}Runner
              <Text style={{ color: '#ef4444' }}>.</Text>
            </Text>
            <Text style={{
              color: '#888888', // Brightened subtitle from #2a2a2a
              fontSize: 10,
              fontFamily: 'Outfit_400Regular',
              letterSpacing: 3,
              marginTop: 6,
              textAlign: 'center',
            }}>
              FIND YOUR WAY OUT
            </Text>
          </View>
        </View>

        <View style={{ gap: 10, alignItems: 'center' }}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={item.onPress}
              activeOpacity={0.7}
              style={{
                width: 280,
                backgroundColor: item.primary ? '#ffffff' : 'transparent',
                borderWidth: item.primary ? 0 : 1,
                borderColor: '#2a2a2a', // Lightened border from #1e1e1e
                borderRadius: 14,
                paddingVertical: item.primary ? 16 : 14,
                paddingHorizontal: 18,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                backgroundColor: item.primary ? '#080808' : '#1a1a1a', // Slightly brightened secondary icon background
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {item.icon}
              </View>
              <Text style={{
                color: item.primary ? '#080808' : '#ffffff',
                fontSize: item.primary ? 18 : 16,
                fontFamily: 'Outfit_700Bold',
              }}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <DifficultyModal
        visible={difficultyVisible}
        onClose={() => setDifficultyVisible(false)}
      />
      <SettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
      <HighScoresModal
        visible={highScoresVisible}
        onClose={() => setHighScoresVisible(false)}
      />
    </SafeAreaView>
  );
}