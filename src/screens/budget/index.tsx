import React from "react";
import { SafeAreaView, Text, View } from "react-native";
import { useStyles } from "../../hooks/useStyles";
import { createStyles } from "./styles";

export const BudgetScreen: React.FC = () => {
  const styles = useStyles(createStyles);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Orçamento</Text>
        <Text style={styles.subtitle}>Em breve...</Text>
      </View>
    </SafeAreaView>
  );
};
