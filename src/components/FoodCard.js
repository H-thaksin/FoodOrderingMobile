import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function FoodCard({ food, onAddToCart }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: food.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.description}>{food.description}</Text>
        <Text style={styles.price}>${food.price.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => onAddToCart(food)}
        >
          <Text style={styles.buttonText}>Add to Cart 🛒</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    overflow: "hidden",
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#32CD32",
  },
  button: {
    marginTop: 5,
    backgroundColor: "#FF6347",
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
