import React from "react";
import { SafeAreaView, Text, View } from "react-native";
import { styles } from "./styles";

export const BudgetScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Orçamento</Text>
        <Text style={styles.subtitle}>Em breve...</Text>
      </View>
    </SafeAreaView>
  );
};
