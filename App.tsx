import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomSheetProvider } from "./src/contexts/BottomSheetContext";
import { FocusProvider } from "./src/contexts/FocusContext";
import { ThemeProvider } from "./src/contexts/ThemeContext";
import { setupI18n } from "./src/i18n";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { useSubscriptionStore } from "./src/store/subscriptionStore";

export default function App() {
  const { loadSubscriptions, initializeNotifications } = useSubscriptionStore();
  const [isI18nReady, setIsI18nReady] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        await loadSubscriptions();
        await initializeNotifications();
      } catch (error) {
        console.error("Error initializing app:", error);
      }
    };

    initialize();
  }, []);

  useEffect(() => {
    const initializeI18n = async () => {
      try {
        await setupI18n();
        setIsI18nReady(true);
      } catch (error) {
        console.error("Failed to initialize i18n:", error);
        setIsI18nReady(true);
      }
    };

    initializeI18n();

    return () => {
      // no cleanup needed for i18n setup
    };
  }, []);

  if (!isI18nReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <BottomSheetProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <FocusProvider>
              <ThemeProvider>
                <AppNavigator />
              </ThemeProvider>
            </FocusProvider>
          </GestureHandlerRootView>
        </BottomSheetProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
