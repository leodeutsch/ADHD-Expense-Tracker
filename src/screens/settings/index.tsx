import BottomSheet, {
  BottomSheetFlatList,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { ColorCard } from "../../components/ui/ColorCard";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { SettingsItem } from "../../components/ui/SettingsItem";
import { TripleSwitch } from "../../components/ui/TripleSwitch";
import { useAnimationDuration, useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { useSettingsStore } from "../../store/settingsStore";
import { createStyles } from "./styles";

type SheetType = "none" | "theme" | "color" | "fontSize";

const PREDEFINED_COLORS = [
  "#4A90E2", // Default blue
  "#40C4FF", // Blue Grey
  "#03A9F4", // Persian Green
  "#0288D1", // Horizon
  "#01579B", // Dark Blue
  "#1B263B", // Lined Spruce
  "#673AB7", // Grape
  "#AB47BC", // Purple
  "#C2185B", // Amaranth
  "#D32F2F", // Red
  "#F44336", // Indian Red
  "#FF9999", // Light Coral
  "#FFC1CC", // Pink Flare
  "#FFCCCB", // Inure
  "#D7CCC8", // Makeup Tan
  "#B0BEC5", // Beach Grey
  "#F1EDEB", // Cashemere
  "#B87333", // Copperfield
  "#F57C00", // Orange
  "#FFCA28", // Yellow
  "#FFEB3B", // Egg Yellow
  "#4A7047", // Lochinvar
  "#388E3C", // Medium Green
  "#1B5E20", // Emerald Green
  "#00695C", // Teal
  "#00ACC1", // Caribbean
];

const THEME_SNAP_POINTS = ["25%"];
const COLOR_SNAP_POINTS = ["95%"];

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const animationDuration = useAnimationDuration();
  const { settings, updateSetting, resetSettings } = useSettingsStore();

  const sheetRef = useRef<BottomSheet>(null);
  const colorSheetRef = useRef<BottomSheet>(null);
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  const [sheetType, setSheetType] = useState<SheetType>("none");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const closeSheet = useCallback(() => {
    colorSheetRef.current?.close();
    sheetRef.current?.close();
  }, []);

  const openSheet = useCallback((type: SheetType) => {
    if (type === "color") {
      colorSheetRef.current?.expand();
    } else {
      setSheetType(type);
      sheetRef.current?.expand();
    }
  }, []);

  const animateOverlay = useCallback(
    (toValue: number) => {
      Animated.timing(overlayOpacity, {
        toValue,
        duration: animationDuration,
        useNativeDriver: true,
      }).start();
    },
    [overlayOpacity, animationDuration]
  );

  const handleSheetChanges = useCallback(
    (index: number) => {
      const isOpening = index >= 0;
      setIsSheetOpen(isOpening);
      animateOverlay(isOpening ? 1 : 0);

      if (index === -1) {
        setSheetType("none");
        closeSheet();
      }
    },
    [animateOverlay, closeSheet]
  );

  const handleUpdate = useCallback(
    async <K extends keyof typeof settings>(
      key: K,
      value: any | (typeof settings)[K]
    ) => {
      await updateSetting(key, value);
    },
    [updateSetting]
  );

  const handleColorChange = useCallback(
    (color: any) => {
      const hexColor = typeof color === "string" ? color : color.hex;
      handleUpdate("primaryColor", hexColor);
      closeSheet();
    },
    [handleUpdate, closeSheet]
  );

  const handleReset = useCallback(() => {
    resetSettings();
  }, [resetSettings]);

  useEffect(() => {
    if (isSheetOpen) {
      animateOverlay(1);
    }
  }, [isSheetOpen, animateOverlay]);

  const getThemeDisplayName = useCallback((theme: string): string => {
    const themeMap: Record<string, string> = {
      light: t("settings.lightMode"),
      dark: t("settings.darkMode"),
      system: t("settings.auto"),
    };
    return themeMap[theme] || theme.charAt(0).toUpperCase() + theme.slice(1);
  }, []);

  const getFontSizeDisplayName = useCallback((fontSize: string): string => {
    const fontSizeMap: Record<string, string> = {
      small: t("settings.small"),
      medium: t("settings.medium"),
      large: t("settings.large"),
    };
    return (
      fontSizeMap[fontSize] ||
      fontSize.charAt(0).toUpperCase() + fontSize.slice(1)
    );
  }, []);

  const createColorData = useCallback(
    () => [
      { color: "#4A90E2", label: t("settings.default"), isDefault: true },
      ...PREDEFINED_COLORS.slice(1).map((color) => ({
        color,
        label: color,
        isDefault: false,
      })),
    ],
    []
  );

  const renderThemeSection = useCallback(
    () => (
      <BottomSheetView style={styles.bottomSheetContent}>
        <Text style={styles.bottomSheetTitle}>{t("settings.chooseTheme")}</Text>
        <TripleSwitch
          labels={[t("settings.auto"), t("settings.light"), t("settings.dark")]}
          value={[
            settings.theme === "system",
            settings.theme === "light",
            settings.theme === "dark",
          ]}
          onValueChange={(newValue) => {
            if (newValue[0]) handleUpdate("theme", "system");
            if (newValue[1]) handleUpdate("theme", "light");
            if (newValue[2]) handleUpdate("theme", "dark");
          }}
        />
      </BottomSheetView>
    ),
    [styles, settings.theme, handleUpdate]
  );

  const renderFontSizeSection = useCallback(
    () => (
      <BottomSheetView style={styles.bottomSheetContent}>
        <Text style={styles.bottomSheetTitle}>Tamanho da Fonte</Text>
        <TripleSwitch
          labels={["A", "A", "A"]}
          value={[
            settings.fontSize === "small",
            settings.fontSize === "medium",
            settings.fontSize === "large",
          ]}
          onValueChange={(newValue) => {
            if (newValue[0]) handleUpdate("fontSize", "small");
            if (newValue[1]) handleUpdate("fontSize", "medium");
            if (newValue[2]) handleUpdate("fontSize", "large");
          }}
        />
      </BottomSheetView>
    ),
    [styles, settings.fontSize, handleUpdate]
  );

  const renderSheetContent = useCallback(() => {
    const contentMap: Record<SheetType, () => React.ReactNode> = {
      none: () => null,
      theme: renderThemeSection,
      fontSize: renderFontSizeSection,
      color: () => null,
    };
    return contentMap[sheetType]();
  }, [sheetType, renderThemeSection, renderFontSizeSection]);

  const renderColorItem = useCallback(
    ({ item }: { item: any }) => (
      <ColorCard
        color={item.color}
        label={item.label}
        onPress={() => {
          handleColorChange(item.color);
        }}
        isDefault={item.isDefault} // Highlight default
      />
    ),
    [styles, handleColorChange]
  );

  const renderColorListHeader = useCallback(
    () => (
      <Text style={styles.bottomSheetTitle}>{t("settings.accentColors")}</Text>
    ),
    [styles]
  );

  const renderHeader = useCallback(
    () => (
      <AnimatedSection style={styles.header}>
        <View>
          <Text style={styles.title}>{t("settings.title")}</Text>
          <Text style={styles.subtitle}>{t("settings.subtitle")}</Text>
        </View>
        <TouchableOpacity onPress={handleReset}>
          <Icon
            name="refresh-cw"
            size={24}
            color={currentTheme.colors.primary}
          />
        </TouchableOpacity>
      </AnimatedSection>
    ),
    [styles, handleReset, currentTheme]
  );

  const renderAppearanceSection = useCallback(
    () => (
      <AnimatedSection
        delay={200}
        style={{ ...styles.section, ...styles.sectionContainer }}
      >
        <Text style={styles.sectionTitle}>{t("settings.appearance")}</Text>
        <GlassCard border={false}>
          <SettingsItem
            title={t("settings.theme")}
            subtitle={t("settings.chooseTheme")}
            icon="sun-moon"
            type="navigation"
            value={getThemeDisplayName(settings.theme)}
            onPress={() => openSheet("theme")}
            showChevron={true}
          />
          <SettingsItem
            title={t("settings.accentColors")}
            subtitle={t("settings.customizeAccentColor")}
            icon="palette"
            type="navigation"
            onPress={() => openSheet("color")}
            showChevron={true}
          />
          <SettingsItem
            title={t("settings.fontSize")}
            subtitle={t("settings.customizeFontSize")}
            icon="type"
            type="navigation"
            value={getFontSizeDisplayName(settings.fontSize)}
            onPress={() => openSheet("fontSize")}
            showChevron={true}
            isLast
          />
        </GlassCard>
      </AnimatedSection>
    ),
    [styles, settings, getThemeDisplayName, getFontSizeDisplayName, openSheet]
  );

  const renderADHDSection = useCallback(
    () => (
      <AnimatedSection
        delay={300}
        style={{ ...styles.section, ...styles.sectionContainer }}
      >
        <Text style={styles.sectionTitle}>{t("settings.adhdSettings")}</Text>
        <GlassCard border={false}>
          <SettingsItem
            title={t("settings.focusMode")}
            subtitle={t("settings.focusModeDescription")}
            icon="target"
            type="toggle"
            value={settings.focusModeEnabled}
            onToggle={(val) => handleUpdate("focusModeEnabled", val)}
            showChevron={false}
          />
          <SettingsItem
            title={t("settings.gamification")}
            subtitle={t("settings.gamificationDescription")}
            icon="trophy"
            type="toggle"
            value={settings.gamificationEnabled}
            onToggle={(val) => handleUpdate("gamificationEnabled", val)}
            showChevron={false}
            isLast
          />
        </GlassCard>
      </AnimatedSection>
    ),
    [styles, settings, handleUpdate]
  );

  const renderAboutSection = useCallback(
    () => (
      <AnimatedSection
        delay={400}
        style={{ ...styles.section, ...styles.sectionContainer }}
      >
        <Text style={styles.sectionTitle}>{t("settings.about")}</Text>
        <GlassCard border={false}>
          <SettingsItem
            title={t("settings.version")}
            icon="info"
            type="navigation"
            value="1.0.0"
            onPress={() => {}}
            showChevron={false}
            disabled={true}
            isLast
          />
        </GlassCard>
      </AnimatedSection>
    ),
    [styles]
  );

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
          currentTheme.colors.primary + "15",
          currentTheme.colors.primary + "15",
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          scrollEnabled={!isSheetOpen}
        >
          {renderHeader()}
          {renderAppearanceSection()}
          {renderADHDSection()}
          {renderAboutSection()}
        </ScrollView>
      </SafeAreaView>

      <Animated.View
        style={[
          styles.bottomSheetOverlay,
          {
            opacity: overlayOpacity,
            pointerEvents: isSheetOpen ? "auto" : "none",
          },
        ]}
      >
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={closeSheet}
        />
      </Animated.View>

      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={THEME_SNAP_POINTS}
        enableOverDrag={false}
        enableDynamicSizing={false}
        onChange={handleSheetChanges}
        onClose={closeSheet}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.bottomSheetHandleIndicator}
        handleStyle={styles.bottomSheetHandle}
        style={styles.bottomSheetStyle}
      >
        {renderSheetContent()}
      </BottomSheet>

      <BottomSheet
        ref={colorSheetRef}
        index={-1}
        snapPoints={COLOR_SNAP_POINTS}
        enablePanDownToClose={true}
        enableHandlePanningGesture={true}
        enableOverDrag={true}
        enableDynamicSizing={false}
        onChange={handleSheetChanges}
        onClose={closeSheet}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.bottomSheetHandleIndicator}
        handleStyle={styles.bottomSheetHandle}
        style={styles.bottomSheetStyle}
      >
        <BottomSheetFlatList
          data={createColorData()}
          keyExtractor={(item) => item.color}
          numColumns={2}
          ListHeaderComponent={renderColorListHeader}
          renderItem={renderColorItem}
          style={[styles.bottomSheetContent, { paddingBottom: 40 }]}
          contentContainerStyle={styles.colorGrid}
          nestedScrollEnabled={true}
          scrollEnabled={true}
          bounces={true}
        />
      </BottomSheet>
    </View>
  );
};
