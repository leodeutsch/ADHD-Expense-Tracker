import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ColorPicker from "reanimated-color-picker";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { SettingsItem } from "../../components/ui/SettingsItem";
import { useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useSettingsStore } from "../../store/settingsStore";
import { createStyles } from "./styles";

type SheetType = "none" | "theme" | "color" | "fontSize";

export const SettingsScreen: React.FC = () => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const { settings, updateSetting, resetSettings } = useSettingsStore();
  const sheetRef = useRef<BottomSheet>(null);
  const [sheetType, setSheetType] = useState<SheetType>("none");
  const snapPoints = ["40%", "80%"];

  const openSheet = (type: SheetType) => {
    setSheetType(type);
    sheetRef.current?.expand();
  };

  const closeSheet = () => {
    sheetRef.current?.close();
    setSheetType("none");
  };

  const handleReset = () => {
    resetSettings();
  };

  const handleUpdate = async <K extends keyof typeof settings>(
    key: K,
    value: any | (typeof settings)[K]
  ) => {
    await updateSetting(key, value);
    closeSheet();
  };

  const renderSheetContent = () => {
    switch (sheetType) {
      case "theme":
        return (
          <BottomSheetView style={styles.bottomSheetContent}>
            <Text style={styles.bottomSheetTitle}>Escolha Tema</Text>
            {["light", "dark", "system"].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.optionButton}
                onPress={() =>
                  handleUpdate("theme", opt as typeof settings.theme)
                }
              >
                <Text style={styles.optionText}>
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </BottomSheetView>
        );
      case "color":
        return (
          <BottomSheetView style={styles.bottomSheetContent}>
            <Text style={styles.bottomSheetTitle}>Cor de Destaque</Text>
            <ColorPicker
              style={styles.colorPicker}
              value="#4A90E2"
              onComplete={(color) => handleUpdate("primaryColor", color)}
              thumbSize={24}
              sliderThickness={20}
            />
          </BottomSheetView>
        );
      case "fontSize":
        return (
          <BottomSheetView style={styles.bottomSheetContent}>
            <Text style={styles.bottomSheetTitle}>Tamanho da Fonte</Text>
            {["small", "medium", "large"].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.optionButton}
                onPress={() =>
                  handleUpdate("fontSize", opt as typeof settings.fontSize)
                }
              >
                <Text style={styles.optionText}>
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </BottomSheetView>
        );
      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: currentTheme.colors.background },
      ]}
    >
      <LinearGradient
        colors={[
          currentTheme.colors.primary + "15",
          currentTheme.colors.background,
          currentTheme.colors.background,
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <AnimatedSection style={styles.header}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View>
                <Text style={styles.title}>Configurações</Text>
                <Text style={styles.subtitle}>Personalize sua experiência</Text>
              </View>
              <TouchableOpacity onPress={handleReset}>
                <Icon
                  name="refresh-cw"
                  size={24}
                  color={currentTheme.colors.primary}
                />
              </TouchableOpacity>
            </View>
          </AnimatedSection>

          <AnimatedSection
            delay={200}
            style={{ ...styles.section, ...styles.sectionContainer }}
          >
            <Text style={styles.sectionTitle}>Aparência</Text>
            <GlassCard>
              <SettingsItem
                title="Tema"
                subtitle="Escolha entre claro, escuro ou automático"
                icon="palette"
                type="navigation"
                value={settings.theme}
                onPress={() => openSheet("theme")}
                showChevron={true}
              />
              <SettingsItem
                title="Cor de Destaque"
                subtitle="Personalize a cor principal do app"
                icon="palette"
                type="navigation"
                onPress={() => openSheet("color")}
                showChevron={true}
              />
              <SettingsItem
                title="Tamanho da Fonte"
                subtitle="Ajuste o tamanho do texto para melhor legibilidade"
                icon="type"
                type="navigation"
                value={settings.fontSize}
                onPress={() => openSheet("fontSize")}
                showChevron={true}
              />
              <SettingsItem
                title="Reduzir Animações"
                subtitle="Desative animações para melhor performance"
                icon="activity"
                type="toggle"
                value={settings.reducedMotion}
                onToggle={(val) => handleUpdate("reducedMotion", val)}
                showChevron={false}
              />
              <SettingsItem
                title="Efeito Glassmorphism"
                subtitle="Ative o efeito de vidro nas interfaces"
                icon="palette"
                type="toggle"
                value={settings.useGlassmorphism}
                onToggle={(val) => handleUpdate("useGlassmorphism", val)}
                showChevron={false}
              />
            </GlassCard>
          </AnimatedSection>

          <AnimatedSection
            delay={300}
            style={{ ...styles.section, ...styles.sectionContainer }}
          >
            <Text style={styles.sectionTitle}>Recursos TDAH</Text>
            <GlassCard>
              <SettingsItem
                title="Modo Foco"
                subtitle="Ative o modo foco para reduzir distrações"
                icon="target"
                type="toggle"
                value={settings.focusModeEnabled}
                onToggle={(val) => handleUpdate("focusModeEnabled", val)}
                showChevron={false}
              />
              <SettingsItem
                title="Gamificação"
                subtitle="Ative conquistas e recompensas para motivação"
                icon="trophy"
                type="toggle"
                value={settings.gamificationEnabled}
                onToggle={(val) => handleUpdate("gamificationEnabled", val)}
                showChevron={false}
              />
            </GlassCard>
          </AnimatedSection>

          <AnimatedSection
            delay={400}
            style={{ ...styles.section, ...styles.sectionContainer }}
          >
            <Text style={styles.sectionTitle}>Sobre</Text>
            <GlassCard>
              <SettingsItem
                title="Versão do App"
                subtitle="Informações sobre a versão atual"
                icon="info"
                type="navigation"
                value="1.0.0"
                onPress={() => {}}
                showChevron={true}
              />
              <SettingsItem
                title="Política de Privacidade"
                subtitle="Como protegemos seus dados"
                icon="lock"
                type="navigation"
                onPress={() => {}}
                showChevron={true}
              />
              <SettingsItem
                title="Termos de Uso"
                subtitle="Condições de uso do aplicativo"
                icon="file-text"
                type="navigation"
                onPress={() => {}}
                showChevron={true}
              />
            </GlassCard>
          </AnimatedSection>
        </ScrollView>
      </SafeAreaView>

      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        onClose={closeSheet}
        backgroundStyle={{
          backgroundColor: currentTheme.colors.background,
        }}
      >
        {renderSheetContent()}
      </BottomSheet>
    </View>
  );
};
