import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface FocusContextType {
  isFocusMode: boolean;
  focusTimer: number;
  toggleFocusMode: () => Promise<void>;
  resetFocusTimer: () => void;
}

const FocusContext = createContext<FocusContextType | undefined>(undefined);

export const FocusProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [focusTimer, setFocusTimer] = useState(0);

  useEffect(() => {
    loadFocusState();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isFocusMode && focusTimer > 0) {
      interval = setInterval(() => {
        setFocusTimer((prev) => {
          if (prev <= 1) {
            setIsFocusMode(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isFocusMode, focusTimer]);

  const loadFocusState = async () => {
    try {
      const saved = await AsyncStorage.getItem("@focus_mode");
      if (saved) {
        const { isFocus, timer } = JSON.parse(saved);
        setIsFocusMode(isFocus);
        setFocusTimer(timer);
      }
    } catch (error) {
      console.error("Error loading focus state:", error);
    }
  };

  const saveFocusState = async (isFocus: boolean, timer: number) => {
    try {
      await AsyncStorage.setItem(
        "@focus_mode",
        JSON.stringify({ isFocus, timer })
      );
    } catch (error) {
      console.error("Error saving focus state:", error);
    }
  };

  const toggleFocusMode = async () => {
    const newState = !isFocusMode;
    const newTimer = newState ? 25 * 60 : 0; // 25 minutos Pomodoro

    setIsFocusMode(newState);
    setFocusTimer(newTimer);

    await saveFocusState(newState, newTimer);
  };

  const resetFocusTimer = () => {
    setFocusTimer(25 * 60);
  };

  return (
    <FocusContext.Provider
      value={{
        isFocusMode,
        focusTimer,
        toggleFocusMode,
        resetFocusTimer,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
};

export const useFocus = (): FocusContextType => {
  const context = useContext(FocusContext);
  if (!context) {
    throw new Error("useFocus must be used within a FocusProvider");
  }
  return context;
};
