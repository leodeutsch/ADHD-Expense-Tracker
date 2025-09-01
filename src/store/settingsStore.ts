import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance } from "react-native";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { AppSettings } from "../types";

const defaultSettings: AppSettings = {
  theme: "system",
  primaryColor: "#4A90E2",
  useGlassmorphism: true,
  reducedMotion: false,
  fontSize: "medium",
  focusModeEnabled: true,
  gamificationEnabled: true,
};

const calculateIsDarkMode = (theme: AppSettings["theme"]): boolean => {
  const systemScheme = Appearance.getColorScheme();
  return theme === "dark" || (theme === "system" && systemScheme === "dark");
};

interface SettingsStore {
  settings: AppSettings;
  loading: boolean;
  isDarkMode: boolean;
  isFocusAvailable: boolean;
  toggleDarkMode: () => void;
  toggleGamification: () => void;
  setDarkMode: (value: boolean) => void;
  setGamification: (value: boolean) => void;
  isGamificationEnabled: boolean;
  loadSettings: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => Promise<void>;
  resetSettings: () => Promise<void>;
  exportSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      loading: false,
      isDarkMode: calculateIsDarkMode(defaultSettings.theme),
      isFocusAvailable: true,
      isGamificationEnabled: true,

      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      toggleGamification: () =>
        set((state) => ({
          isGamificationEnabled: !state.isGamificationEnabled,
        })),

      setDarkMode: (value: boolean) => set({ isDarkMode: value }),
      setGamification: (value: boolean) =>
        set({ isGamificationEnabled: value }),

      loadSettings: async () => {
        set({ loading: true });
        try {
          const stored = await AsyncStorage.getItem("app_settings");
          if (stored) {
            const parsed = JSON.parse(stored) as Partial<AppSettings>;
            const updatedSettings = { ...defaultSettings, ...parsed };
            set({
              settings: updatedSettings,
              isDarkMode: calculateIsDarkMode(updatedSettings.theme),
              isFocusAvailable: updatedSettings.focusModeEnabled,
            });
          } else {
            set({
              isFocusAvailable: defaultSettings.focusModeEnabled,
            });
          }
        } catch (error) {
          console.error("Error loading settings:", error);
          set({
            settings: defaultSettings,
            isDarkMode: calculateIsDarkMode(defaultSettings.theme),
            isFocusAvailable: defaultSettings.focusModeEnabled,
          });
        } finally {
          set({ loading: false });
        }
      },

      updateSetting: async (key, value) => {
        const updated = { ...get().settings, [key]: value };

        const newState: Partial<SettingsStore> = {
          settings: updated,
        };

        if (key === "theme") {
          newState.isDarkMode = calculateIsDarkMode(
            value as AppSettings["theme"]
          );
        }

        if (key === "focusModeEnabled") {
          newState.isFocusAvailable = value as boolean;
        }

        if (key === "gamificationEnabled") {
          newState.isGamificationEnabled = value as boolean;
        }

        set(newState);
      },

      resetSettings: async () => {
        set({
          settings: defaultSettings,
          isDarkMode: calculateIsDarkMode(defaultSettings.theme),
          isFocusAvailable: defaultSettings.focusModeEnabled,
        });
      },

      exportSettings: async () => {
        const currentSettings = get().settings;
        set({
          isFocusAvailable: currentSettings.focusModeEnabled,
          isDarkMode: calculateIsDarkMode(currentSettings.theme),
        });
      },
    }),
    {
      name: "settings-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);

// Listener para mudanças do sistema
Appearance.addChangeListener(() => {
  const store = useSettingsStore.getState();
  if (store.settings.theme === "system") {
    useSettingsStore.setState({
      isDarkMode: calculateIsDarkMode("system"),
    });
  }
});

// Export individual selectors for convenience
export const useIsDarkMode = () =>
  useSettingsStore((state) => state.isDarkMode);
export const useIsGamificationEnabled = () =>
  useSettingsStore((state) => state.isGamificationEnabled);
