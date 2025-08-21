export interface AppSettings {
  theme: "light" | "dark" | "system";
  primaryColor: string;
  useGlassmorphism: boolean;
  reducedMotion: boolean;
  fontSize: "small" | "medium" | "large";

  focusModeEnabled: boolean;
  gamificationEnabled: boolean;
}
