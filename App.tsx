import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { useSubscriptionStore } from "./src/store/subscriptionStore";

export default function App() {
  const loadSubscriptions = useSubscriptionStore(
    (state) => state.loadSubscriptions
  );

  useEffect(() => {
    loadSubscriptions();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <AppNavigator />
    </>
  );
}
