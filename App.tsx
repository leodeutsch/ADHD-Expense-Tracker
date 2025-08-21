import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomSheetProvider } from "./src/contexts/BottomSheetContext";
import { FocusProvider } from "./src/contexts/FocusContext";
import { ThemeProvider } from "./src/contexts/ThemeContext";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { useSubscriptionStore } from "./src/store/subscriptionStore";

export default function App() {
  const { loadSubscriptions, initializeNotifications } = useSubscriptionStore();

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

  return (
    <SafeAreaProvider>
      <BottomSheetProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <FocusProvider>
            <ThemeProvider>
              <StatusBar style="auto" />
              <AppNavigator />
            </ThemeProvider>
          </FocusProvider>
        </GestureHandlerRootView>
      </BottomSheetProvider>
    </SafeAreaProvider>
  );
}
