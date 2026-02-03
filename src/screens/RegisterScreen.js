import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function RegisterScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Register Screen 📝</Text>
      <Button
        title="Back to Home"
        onPress={() => navigation.navigate("Home")}
        color="#FF6347"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
});
