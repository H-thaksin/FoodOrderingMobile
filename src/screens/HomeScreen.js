import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to Food Ordering App 🍕</Text>

      <Button
        title="View Restaurants 🍽️"
        onPress={() => navigation.navigate("Restaurants")}
        color="#FF8C00"
      />

      <View style={{ height: 10 }} />

      <Button
        title="Go to Cart 🛒"
        onPress={() => navigation.navigate("Cart")}
        color="#32CD32"
      />

      <View style={{ height: 10 }} />

      <Button
        title="Login 🔑"
        onPress={() => navigation.navigate("Login")}
        color="#1E90FF"
      />

      <View style={{ height: 10 }} />

      <Button
        title="Register 📝"
        onPress={() => navigation.navigate("Register")}
        color="#FF6347"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
});
