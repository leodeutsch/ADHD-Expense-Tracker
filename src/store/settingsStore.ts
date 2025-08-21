import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance } from "react-native";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AppSettings } from "../types"; // Import the refined type for strong typing

const defaultSettings: AppSettings = {
  theme: "system",
  primaryColor: "#4A90E2",
  useGlassmorphism: true,
  reducedMotion: false,
  fontSize: "medium",
  focusModeEnabled: true,
  gamificationEnabled: true,
};

// Store interface: Includes loading state for UI feedback, async actions for persistence
interface SettingsStore {
  settings: AppSettings;
  loading: boolean;
  isDarkMode: boolean;
  loadSettings: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => Promise<void>;
  resetSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      loading: false,
      isDarkMode: false,

      loadSettings: async () => {
        set({ loading: true });
        try {
          const stored = await AsyncStorage.getItem("app_settings");
          if (stored) {
            const parsed = JSON.parse(stored) as Partial<AppSettings>;
            set({ settings: { ...defaultSettings, ...parsed } });
          }
        } catch (error) {
          console.error("Error loading settings:", error);
        } finally {
          set({ loading: false });
        }
      },

      updateSetting: async (key, value) => {
        const updated = { ...get().settings, [key]: value };
        try {
          await AsyncStorage.setItem("app_settings", JSON.stringify(updated));
          set({ settings: updated });
        } catch (error) {
          console.error(`Error updating ${key}:`, error);
        }
      },

      resetSettings: async () => {
        try {
          await AsyncStorage.setItem(
            "app_settings",
            JSON.stringify(defaultSettings)
          );
          set({ settings: defaultSettings });
        } catch (error) {
          console.error("Error resetting settings:", error);
        }
      },

      exportSettings: async () => {
        const currentSettings = get().settings;
        const systemScheme = Appearance.getColorScheme();
        const isDark =
          currentSettings.theme === "dark" ||
          (currentSettings.theme === "system" && systemScheme === "dark"); // Computa "se é dark ou não"

        set({
          isDarkMode: isDark,
        });
      },
    }),
    {
      name: "settings-storage",
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);
