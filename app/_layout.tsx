import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SupabaseProvider, useSupabase } from "../context/SupabaseProvider";
// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  return (
    <SafeAreaProvider>
      <SupabaseProvider>
        <RootLayoutContent
          setAppIsReady={setAppIsReady}
          appIsReady={appIsReady}
        />
        {/* <Stack /> */}
      </SupabaseProvider>
    </SafeAreaProvider>
  );
}

// This component is inside the SupabaseProvider context
function RootLayoutContent({
  setAppIsReady,
  appIsReady,
}: {
  setAppIsReady: (ready: boolean) => void;
  appIsReady: boolean;
}) {
  const { init } = useSupabase();

  useEffect(() => {
    async function prepare() {
      try {
        // Initialize data from Supabase
        await init();

        // Artificially delay for one second to ensure splash screen is visible if needed
        // await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn("Initialization error:", e);
      } finally {
        // Tell the application to render
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      // This tells the splash screen to hide immediately
      NavigationBar.setStyle("dark");
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="dark" />
    </View>
  );
}
