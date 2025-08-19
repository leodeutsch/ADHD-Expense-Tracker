import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { Icon } from "../components/ui/Icon";
import { RootStackParamList, TabParamList } from "../types";
import { theme } from "../utils/theme";

// Screens
import { BudgetScreen } from "../screens/budget/";
import { DashboardScreen } from "../screens/dashboard/";
import { InsightsScreen } from "../screens/insights/";
import { SubscriptionsScreen } from "../screens/subscriptions/";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: any;

        switch (route.name) {
          case "Dashboard":
            iconName = "layout-dashboard";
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
          <View
            style={[
              styles.iconContainer,
              focused && styles.iconContainerActive,
            ]}
          >
            <Icon
              name={iconName}
              size={24}
              color={focused ? theme.colors.primary : color}
            />
            {focused && (
              <View
                style={[
                  styles.activeIndicator,
                  { backgroundColor: theme.colors.primary },
                ]}
              />
            )}
          </View>
        );
      },
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.textTertiary,
      tabBarStyle: {
        position: "absolute",
        backgroundColor:
          Platform.OS === "ios"
            ? "rgba(255,255,255,0.1)"
            : theme.colors.background,
        borderTopWidth: 0,
        elevation: Platform.OS === "android" ? 8 : 0,
        shadowColor: theme.shadows.lg.shadowColor,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        height: Platform.OS === "ios" ? 77 : 66,
        paddingBottom: Platform.OS === "ios" ? 28 : 12,
        paddingTop: 4,
        paddingHorizontal: 16,
        borderRadius: Platform.OS === "android" ? 40 : 0,
        marginHorizontal: Platform.OS === "android" ? 16 : 0,
        marginBottom: Platform.OS === "android" ? 40 : 0,
      },
      tabBarBackground: () => (
        <View style={StyleSheet.absoluteFill}>
          <LinearGradient
            colors={[
              "rgba(255,255,255,0.1)",
              "rgba(255,255,255,0.4)",
              "rgba(255,255,255,0.7)",
              "rgba(255,255,255,0.9)",
              "rgba(255,255,255,1.5)",
            ]}
            locations={[0, 0.5, 1]}
            style={[
              {
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                marginHorizontal: -18,
                height: Platform.OS === "ios" ? 110 : 100,
                bottom: Platform.OS === "ios" ? -20 : -10,
              },
            ]}
          />

          {Platform.OS === "ios" ? (
            <BlurView
              intensity={80}
              tint="systemMaterial"
              style={StyleSheet.absoluteFill}
            />
          ) : (
            <View
              style={[
                StyleSheet.absoluteFill,
                {
                  backgroundColor: theme.colors.surface,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                },
              ]}
            />
          )}
        </View>
      ),
      tabBarLabelStyle: {
        fontSize: 10,
        fontWeight: "500",
        marginTop: 2,
      },
      tabBarItemStyle: {
        paddingVertical: 4,
        borderRadius: 12,
        marginHorizontal: 2,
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
      name="Subscriptions"
      component={SubscriptionsScreen}
      options={{ tabBarLabel: "Subscriptions" }}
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

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 32,
    borderRadius: 16,
  },
  iconContainerActive: {
    // backgroundColor:
    //   Platform.OS === "ios"
    //     ? "rgba(255,255,255,0.15)"
    //     : theme.colors.glassBackground,
    // borderWidth: Platform.OS === "ios" ? 0.5 : 0,
    // borderColor: "rgba(255,255,255,0.2)",
    // shadowColor: Platform.OS === "ios" ? "#000" : "transparent",
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 0.05,
    // shadowRadius: 2,
    // elevation: Platform.OS === "android" ? 2 : 0,
  },
  activeIndicator: {
    position: "absolute",
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    opacity: Platform.OS === "ios" ? 1 : 0,
  },
});

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
