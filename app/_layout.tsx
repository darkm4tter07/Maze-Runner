import "../global.css";
import { Stack } from "expo-router";
import { useFonts, Creepster_400Regular } from "@expo-google-fonts/creepster";
import { Outfit_700Bold, Outfit_400Regular } from "@expo-google-fonts/outfit";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SettingsProvider } from "@/context/SettingContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Creepster_400Regular,
    Outfit_700Bold,
    Outfit_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <SettingsProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SettingsProvider>
  );
}