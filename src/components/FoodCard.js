import React from "react";
import { View, Text, StyleSheet, Image, Button } from "react-native";

export default function FoodCard({ title, price, image }) {
  return (
    <View style={styles.card}>
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>${price}</Text>
      <Button title="Add to Cart" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  image: { width: 100, height: 100, borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "600" },
  price: { fontSize: 16, color: "#888", marginBottom: 10 },
});
