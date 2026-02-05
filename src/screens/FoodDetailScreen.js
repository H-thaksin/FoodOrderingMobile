import React, { useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { CartContext } from "../context/CartContext";

const { width } = Dimensions.get("window");

export default function FoodDetailScreen({ route, navigation }) {
  const { food } = route.params;
  const { addToCart, cartItems } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const existingItem = cartItems.find((item) => item.id === food.id);
  const totalInCart = (existingItem?.quantity || 0) + quantity;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(food);
    }
    navigation.navigate("Cart");
  };

  const increaseQuantity = () => setQuantity((q) => q + 1);
  const decreaseQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
        >
          <Feather name="arrow-left" size={24} color="#1a1a1a" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setIsFavorite(!isFavorite)}
          style={styles.headerButton}
        >
          <MaterialIcons
            name={isFavorite ? "favorite" : "favorite-border"}
            size={24}
            color={isFavorite ? "#FF5A7A" : "#1a1a1a"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Food Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: food.image }} style={styles.foodImage} />

          {/* Rating Badge */}
          <View style={styles.ratingBadge}>
            <MaterialIcons name="star" size={18} color="#FFD700" />
            <Text style={styles.ratingText}>{food.rating || "4.8"}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <View style={styles.titleWrapper}>
              <Text style={styles.foodName}>{food.name}</Text>
              <View style={styles.restaurantRow}>
                <Feather name="map-pin" size={16} color="#999" />
                <Text style={styles.restaurantName}>
                  {food.restaurant || "Restaurant"}
                </Text>
              </View>
            </View>
            <Text style={styles.price}>${food.price.toFixed(2)}</Text>
          </View>

          {/* Info Cards */}
          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Feather name="clock" size={20} color="#FF5A7A" />
              <Text style={styles.infoLabel}>Delivery</Text>
              <Text style={styles.infoValue}>20-30 min</Text>
            </View>

            <View style={styles.infoCard}>
              <Feather name="zap" size={20} color="#FF5A7A" />
              <Text style={styles.infoLabel}>Calories</Text>
              <Text style={styles.infoValue}>350 kcal</Text>
            </View>

            <View style={styles.infoCard}>
              <MaterialIcons
                name="local-fire-department"
                size={20}
                color="#FF5A7A"
              />
              <Text style={styles.infoLabel}>Spicy</Text>
              <Text style={styles.infoValue}>Medium</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              {food.description ||
                "Delicious food prepared with fresh ingredients and served hot. Perfect for any meal!"}
            </Text>
          </View>

          {/* Ingredients (Mock data) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            <View style={styles.ingredientsList}>
              {[
                "Fresh Vegetables",
                "Premium Meat",
                "Special Sauce",
                "Fresh Herbs",
              ].map((ingredient, index) => (
                <View key={index} style={styles.ingredientChip}>
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Reviews Preview */}
          <View style={styles.section}>
            <View style={styles.reviewsHeader}>
              <Text style={styles.sectionTitle}>Reviews</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/150?img=15" }}
                  style={styles.reviewAvatar}
                />
                <View style={styles.reviewInfo}>
                  <Text style={styles.reviewName}>Sarah Johnson</Text>
                  <View style={styles.reviewStars}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <MaterialIcons
                        key={star}
                        name="star"
                        size={14}
                        color="#FFD700"
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewDate}>2d ago</Text>
              </View>
              <Text style={styles.reviewText}>
                Amazing taste! The food was fresh and delicious. Highly
                recommend! 🔥
              </Text>
            </View>
          </View>

          {/* Spacer for bottom button */}
          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        {/* Quantity Selector */}
        <View style={styles.quantitySelector}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={decreaseQuantity}
          >
            <Feather name="minus" size={20} color="#FF5A7A" />
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={increaseQuantity}
          >
            <Feather name="plus" size={20} color="#FF5A7A" />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <LinearGradient
            colors={["#FF5A7A", "#FF8BA7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addButtonGradient}
          >
            <Feather name="shopping-cart" size={20} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Add to Cart</Text>
            <View style={styles.priceBadge}>
              <Text style={styles.priceBadgeText}>
                ${(food.price * quantity).toFixed(2)}
              </Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },

  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  imageContainer: {
    width: width,
    height: width * 0.8,
    position: "relative",
    backgroundColor: "#F8F8F8",
  },

  foodImage: {
    width: "100%",
    height: "100%",
  },

  ratingBadge: {
    position: "absolute",
    bottom: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  ratingText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
  },

  content: {
    flex: 1,
  },

  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },

  titleWrapper: {
    flex: 1,
    marginRight: 16,
  },

  foodName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: 8,
  },

  restaurantRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  restaurantName: {
    fontSize: 15,
    color: "#999",
    fontWeight: "500",
  },

  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FF5A7A",
  },

  infoCards: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },

  infoCard: {
    flex: 1,
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },

  infoLabel: {
    fontSize: 12,
    color: "#999",
    marginTop: 8,
    marginBottom: 4,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a1a",
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: "#666",
    lineHeight: 24,
  },

  ingredientsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  ingredientChip: {
    backgroundColor: "#FFE8EE",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },

  ingredientText: {
    fontSize: 14,
    color: "#FF5A7A",
    fontWeight: "600",
  },

  reviewsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  seeAll: {
    fontSize: 14,
    color: "#FF5A7A",
    fontWeight: "600",
  },

  reviewCard: {
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
  },

  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },

  reviewInfo: {
    flex: 1,
  },

  reviewName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },

  reviewStars: {
    flexDirection: "row",
    gap: 2,
  },

  reviewDate: {
    fontSize: 13,
    color: "#999",
  },

  reviewText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  bottomBar: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },

  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 4,
    gap: 12,
  },

  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  quantityText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    minWidth: 32,
    textAlign: "center",
  },

  addButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#FF5A7A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  addButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 10,
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  priceBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 8,
  },

  priceBadgeText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
