import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useSettingsStore } from "../store/settingsStore";

interface FocusContextType {
  isFocusMode: boolean;
  focusTimer: number;
  totalFocusTime: number;
  toggleFocusMode: () => void;
  startFocusSession: () => void;
  stopFocusSession: () => void;
  isSessionComplete: boolean;
}

const FocusContext = createContext<FocusContextType | undefined>(undefined);

const FOCUS_DURATION = 25 * 60; // 25 minutos em segundos

export const FocusProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isFocusAvailable } = useSettingsStore();
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [focusTimer, setFocusTimer] = useState(FOCUS_DURATION); // Inicia com 25 minutos
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  // Desativa o modo foco automaticamente quando isFocusAvailable se torna false
  useEffect(() => {
    if (!isFocusAvailable && isFocusMode) {
      setIsFocusMode(false);
      setFocusTimer(FOCUS_DURATION);
      setIsSessionComplete(false);
    }
  }, [isFocusAvailable, isFocusMode]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isFocusMode && isFocusAvailable && focusTimer > 0) {
      interval = setInterval(() => {
        setFocusTimer((prev) => {
          const newTime = prev - 1;

          // Se chegou a zero, finaliza a sessão
          if (newTime <= 0) {
            setIsFocusMode(false);
            setIsSessionComplete(true);
            // Reset para próxima sessão após um delay
            setTimeout(() => {
              setFocusTimer(FOCUS_DURATION);
              setIsSessionComplete(false);
            }, 3000); // 3 segundos para mostrar feedback
            return 0;
          }

          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isFocusMode, isFocusAvailable, focusTimer]);

  const toggleFocusMode = useCallback(() => {
    if (!isFocusAvailable) return;

    if (isFocusMode) {
      // Para a sessão e reseta o timer
      setIsFocusMode(false);
      setFocusTimer(FOCUS_DURATION);
      setIsSessionComplete(false);
    } else {
      // Inicia nova sessão
      setIsFocusMode(true);
      setFocusTimer(FOCUS_DURATION);
      setIsSessionComplete(false);
    }
  }, [isFocusMode, isFocusAvailable]);

  const startFocusSession = useCallback(() => {
    if (!isFocusAvailable) return;

    setIsFocusMode(true);
    setFocusTimer(FOCUS_DURATION);
    setIsSessionComplete(false);
  }, [isFocusAvailable]);

  const stopFocusSession = useCallback(() => {
    setIsFocusMode(false);
    setFocusTimer(FOCUS_DURATION);
    setIsSessionComplete(false);
  }, []);

  return (
    <FocusContext.Provider
      value={{
        isFocusMode,
        focusTimer,
        totalFocusTime: FOCUS_DURATION,
        toggleFocusMode,
        startFocusSession,
        stopFocusSession,
        isSessionComplete,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
};

export const useFocus = () => {
  const context = useContext(FocusContext);
  if (context === undefined) {
    throw new Error("useFocus must be used within a FocusProvider");
  }
  return context;
};
