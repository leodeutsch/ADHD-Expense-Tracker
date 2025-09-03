import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export const useFocusMode = () => {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [focusTimer, setFocusTimer] = useState(0);

  useEffect(() => {
    loadFocusState();
  }, []);

  const loadFocusState = async () => {
    const saved = await AsyncStorage.getItem("@focus_mode");
    if (saved) setIsFocusMode(JSON.parse(saved));
  };

  const toggleFocusMode = async () => {
    const newState = !isFocusMode;
    setIsFocusMode(newState);
    await AsyncStorage.setItem("@focus_mode", JSON.stringify(newState));

    if (newState) {
      setFocusTimer(25 * 60);
    }
  };

  return { isFocusMode, focusTimer, toggleFocusMode };
};
