import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import {
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Icon } from "../components/ui/Icon";
import { RootStackParamList, TabParamList } from "../types";

// Screens
import { useTheme } from "../hooks/useTheme";
import { BudgetScreen } from "../screens/budget/";
import { DashboardScreen } from "../screens/dashboard/";
import { InsightsScreen } from "../screens/insights/";
import { SettingsScreen } from "../screens/settings";
import { SubscriptionsScreen } from "../screens/subscriptions/";
import { useSettingsStore } from "../store/settingsStore";
import { Theme } from "../utils/theme";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const MainTabs = () => {
  const currentTheme = useTheme();
  const styles = createStyles(currentTheme);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        animationEnabled: true,
        tabBarPressColor: "transparent",
        tabBarPressOpacity: 1,
        lazy: false,
        unmountOnBlur: true,
        tabBarButton: (props) => {
          const { onPress } = props;
          return (
            <TouchableWithoutFeedback onPress={onPress}>
              <View style={props.style}>{props.children}</View>
            </TouchableWithoutFeedback>
          );
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          switch (route.name) {
            case "Dashboard":
              iconName = "layout-dashboard";
              break;
            case "Expenses":
              iconName = "receipt";
              break;
            case "Subscriptions":
              iconName = "credit-card";
              break;
            case "Insights":
              iconName = "brain";
              break;
            case "Budget":
              iconName = "piggy-bank";
              break;
          }

          return (
            <View style={[styles.iconContainer]}>
              <Icon
                name={iconName}
                size={focused ? 24 : 22}
                color={focused ? currentTheme.colors.primary : color}
                strokeWidth={focused ? 2 : 1.5}
              />
            </View>
          );
        },
        tabBarActiveTintColor: currentTheme.colors.primary,
        tabBarInactiveTintColor: currentTheme.colors.textTertiary,
        tabBarStyle: {
          position: "absolute",
          bottom: 24,
          left: 0,
          right: 0,
          backgroundColor: "transparent",
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: Platform.OS === "ios" ? 90 : 80,
          paddingBottom: Platform.OS === "ios" ? 28 : 16,
          paddingTop: 8,
          paddingHorizontal: 20,
        },
        tabBarBackground: () => (
          <View style={styles.tabBarBackground}>
            <View style={styles.glassContainer}>
              <LinearGradient
                colors={[
                  currentTheme.colors.background + "33",
                  currentTheme.colors.background + "22",
                  currentTheme.colors.background + "11",
                ]}
                style={styles.gradientOverlay}
              />

              {Platform.OS === "ios" ? (
                <BlurView
                  intensity={45}
                  tint="light"
                  style={styles.blurOverlay}
                />
              ) : (
                <View style={styles.androidBackground} />
              )}

              {/* Border e Shadow */}
              <View style={styles.borderOverlay} />
            </View>
          </View>
        ),
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          marginTop: 4,
          zIndex: 10,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
          borderRadius: 12,
          marginHorizontal: 4,
          zIndex: 10,
        },
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: "Dashboard" }}
      />
      <Tab.Screen
        name="Expenses"
        component={SubscriptionsScreen}
        options={{ tabBarLabel: "Expenses" }}
      />
      <Tab.Screen
        name="Subscriptions"
        component={SubscriptionsScreen}
        options={{ tabBarLabel: "Subs" }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{ tabBarLabel: "Insights" }}
      />
      <Tab.Screen
        name="Budget"
        component={BudgetScreen}
        options={{ tabBarLabel: "Budget" }}
      />
    </Tab.Navigator>
  );
};

const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    iconContainer: {
      alignItems: "center",
      justifyContent: "center",
      width: 44,
      height: 36,
      borderRadius: currentTheme.borderRadius.xl,
      zIndex: 10,
    },

    tabBarBackground: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: Platform.OS === "ios" ? 90 : 80,
      backgroundColor: "transparent",
    },
    glassContainer: {
      flex: 1,
      borderRadius: 40,
      marginHorizontal: "auto",
      width: "96%",
      overflow: "hidden",
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor: currentTheme.colors.glassBorder,
      backgroundColor: currentTheme.colors.background + "77",

      ...(Platform.OS === "ios" && {
        shadowColor: currentTheme.shadows.md.shadowColor,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      }),

      ...(Platform.OS === "android" && {
        elevation: 8,
      }),
    },
    gradientOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    blurOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "transparent",
    },
    androidBackground: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: currentTheme.colors.background + "DD",
    },
    borderOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: currentTheme.colors.glassBorder + "50",
    },
  });

export const AppNavigator: React.FC = () => {
  const { isDarkMode, loadSettings } = useSettingsStore();

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style={isDarkMode ? "light" : "dark"} />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animationTypeForReplace: "push",
        }}
        initialRouteName="MainTabs"
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
