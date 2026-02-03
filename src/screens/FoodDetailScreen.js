import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FoodDetailScreen({ route }) {
  const { food } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{food.name}</Text>
      <Text style={styles.price}>{food.price}</Text>
      <Text style={styles.desc}>{food.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  name: { fontSize: 24, fontWeight: "700" },
  price: { fontSize: 20, color: "green", marginVertical: 10 },
  desc: { fontSize: 16, color: "#555" },
});
