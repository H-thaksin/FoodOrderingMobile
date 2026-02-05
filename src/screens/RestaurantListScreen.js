import React, { useContext, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { CartContext } from "../context/CartContext";

// Enhanced mock food data with better images
const FOOD_DATA = [
  {
    id: "1",
    name: "Cheese Burger",
    price: 5.0,
    description: "Juicy beef burger with melted cheese",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    rating: 4.8,
    category: "Burgers",
    restaurant: "Burger King",
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    price: 8.0,
    description: "Classic pizza with pepperoni",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    rating: 4.9,
    category: "Pizza",
    restaurant: "Pizza Hut",
  },
  {
    id: "3",
    name: "Chicken Wings",
    price: 6.5,
    description: "Crispy fried chicken wings",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400",
    rating: 4.7,
    category: "Chicken",
    restaurant: "KFC",
  },
  {
    id: "4",
    name: "Sushi Platter",
    price: 12.0,
    description: "Fresh sushi selection",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    rating: 4.9,
    category: "Asian",
    restaurant: "Sushi Bar",
  },
  {
    id: "5",
    name: "Caesar Salad",
    price: 4.5,
    description: "Fresh romaine with caesar dressing",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    rating: 4.6,
    category: "Salads",
    restaurant: "Salad Station",
  },
  {
    id: "6",
    name: "Pad Thai",
    price: 7.5,
    description: "Traditional Thai noodles",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400",
    rating: 4.8,
    category: "Asian",
    restaurant: "Thai Kitchen",
  },
];

export default function RestaurantListScreen({ navigation }) {
  const { addToCart, cartItems } = useContext(CartContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);

  const categories = ["All", "Burgers", "Pizza", "Asian", "Salads"];

  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0,
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    );
  };

  const filteredFood = FOOD_DATA.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderFoodCard = ({ item }) => {
    const isFavorite = favorites.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("FoodDetail", { food: item })}
        activeOpacity={0.9}
      >
        {/* Image Section */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.foodImage} />

          {/* Favorite Button */}
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item.id)}
          >
            <MaterialIcons
              name={isFavorite ? "favorite" : "favorite-border"}
              size={22}
              color={isFavorite ? "#FF5A7A" : "#666"}
            />
          </TouchableOpacity>

          {/* Rating Badge */}
          <View style={styles.ratingBadge}>
            <MaterialIcons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.cardContent}>
          <Text style={styles.foodName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.restaurantRow}>
            <Feather name="map-pin" size={12} color="#999" />
            <Text style={styles.restaurantName} numberOfLines={1}>
              {item.restaurant}
            </Text>
          </View>
          <Text style={styles.description} numberOfLines={1}>
            {item.description}
          </Text>

          <View style={styles.cardFooter}>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(item)}
            >
              <LinearGradient
                colors={["#FF5A7A", "#FF8BA7"]}
                style={styles.addButtonGradient}
              >
                <Feather name="plus" size={18} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#1a1a1a" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Menu</Text>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate("Cart")}
        >
          <Feather name="shopping-cart" size={24} color="#1a1a1a" />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather
          name="search"
          size={20}
          color="#999"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for food..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Feather name="x" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category, index) => {
          const isActive = category === selectedCategory;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.categoryTab, isActive && styles.activeCategoryTab]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  isActive && styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Food Grid */}
      <FlatList
        data={filteredFood}
        keyExtractor={(item) => item.id}
        renderItem={renderFoodCard}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Feather name="search" size={64} color="#E0E0E0" />
            <Text style={styles.emptyText}>No food found</Text>
            <Text style={styles.emptySubtext}>
              Try a different search or category
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
  },

  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  cartBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF5A7A",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },

  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },

  searchIcon: {
    marginRight: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },

  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 10,
  },

  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: "#F8F8F8",
  },

  activeCategoryTab: {
    backgroundColor: "#FF5A7A",
  },

  categoryText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#666",
  },

  activeCategoryText: {
    color: "#FFFFFF",
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  columnWrapper: {
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    overflow: "hidden",
  },

  imageContainer: {
    width: "100%",
    height: 140,
    position: "relative",
    backgroundColor: "#F8F8F8",
  },

  foodImage: {
    width: "100%",
    height: "100%",
  },

  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  ratingBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },

  ratingText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1a1a1a",
  },

  cardContent: {
    padding: 14,
  },

  foodName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
  },

  restaurantRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 4,
  },

  restaurantName: {
    fontSize: 12,
    color: "#999",
    fontWeight: "500",
    flex: 1,
  },

  description: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  price: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FF5A7A",
  },

  addButton: {
    borderRadius: 16,
    overflow: "hidden",
  },

  addButtonGradient: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
  },

  emptySubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
  },
});
