import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
const FOOD_DATA = [
  {
    id: "1",
    name: "Cheese Burger",
    price: "$5",
    description: "Juicy beef burger with cheese",
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    price: "$8",
    description: "Hot pizza with pepperoni",
  },
  {
    id: "3",
    name: "Coca-Cola",
    price: "$2",
    description: "Cold refreshing drink",
  },
];

export default function RestaurantListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={FOOD_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("FoodDetail", { food: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#FFF",
    borderRadius: 8,
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: "600" },
  price: { fontSize: 16, color: "green", marginTop: 4 },
});
