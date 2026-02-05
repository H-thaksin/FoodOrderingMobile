import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { CartContext } from "../context/CartContext";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const { cartItems } = useContext(CartContext);
  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0,
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoContainer}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logo}
              />
            </View>
            <Text style={styles.brand}>ApsaraFlavors</Text>
          </View>

          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={() => navigation.navigate("Login")}
          >
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=12" }}
              style={styles.avatar}
            />
            <View style={styles.onlineIndicator} />
          </TouchableOpacity>
        </View>

        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.subtitle}>What would you like to eat today?</Text>
        </View>

        {/* Featured Banner */}
        <LinearGradient
          colors={["#FF5A7A", "#FF8BA7"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.featuredBanner}
        >
          <View style={styles.bannerContent}>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Special Offer!</Text>
              <Text style={styles.bannerSubtitle}>
                Get 20% off on your first order
              </Text>
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Order Now</Text>
                <Feather name="arrow-right" size={16} color="#FF5A7A" />
              </TouchableOpacity>
            </View>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200",
              }}
              style={styles.bannerImage}
            />
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("Restaurants")}
          >
            <LinearGradient
              colors={["#FF5A7A", "#FF7A95"]}
              style={styles.actionGradient}
            >
              <Feather name="grid" size={28} color="#FFFFFF" />
            </LinearGradient>
            <Text style={styles.actionTitle}>Browse Menu</Text>
            <Text style={styles.actionSubtitle}>Explore dishes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("Cart")}
          >
            <LinearGradient
              colors={["#4CAF50", "#66BB6A"]}
              style={styles.actionGradient}
            >
              <Feather name="shopping-cart" size={28} color="#FFFFFF" />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </LinearGradient>
            <Text style={styles.actionTitle}>My Cart</Text>
            <Text style={styles.actionSubtitle}>{cartCount} items</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("Restaurants")}
          >
            <LinearGradient
              colors={["#FFA726", "#FFB74D"]}
              style={styles.actionGradient}
            >
              <Feather name="star" size={28} color="#FFFFFF" />
            </LinearGradient>
            <Text style={styles.actionTitle}>Favorites</Text>
            <Text style={styles.actionSubtitle}>Your picks</Text>
          </TouchableOpacity>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {[
              "🍔 Burgers",
              "🍕 Pizza",
              "🍜 Asian",
              "🥗 Salads",
              "🍰 Desserts",
            ].map((category, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryChip}
                onPress={() => navigation.navigate("Restaurants")}
              >
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Bottom CTA */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("Restaurants")}
        >
          <LinearGradient
            colors={["#FF5A7A", "#FF8BA7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <MaterialIcons name="restaurant-menu" size={24} color="#FFFFFF" />
            <Text style={styles.primaryText}>Start Ordering</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Auth Section */}
        <View style={styles.authSection}>
          <Text style={styles.authPrompt}>New to ApsaraFlavors?</Text>
          <View style={styles.authRow}>
            <TouchableOpacity
              style={styles.authButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.authButtonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.authButton, styles.authButtonPrimary]}
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.authButtonTextPrimary}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFE8EE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  logo: {
    width: 28,
    height: 28,
  },

  brand: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a1a1a",
    letterSpacing: 0.5,
  },

  avatarContainer: {
    position: "relative",
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "#FF5A7A",
  },

  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  greetingSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    fontWeight: "400",
  },

  featuredBanner: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#FF5A7A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  bannerContent: {
    flexDirection: "row",
    padding: 20,
    alignItems: "center",
  },

  bannerText: {
    flex: 1,
  },

  bannerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 6,
  },

  bannerSubtitle: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
    marginBottom: 16,
  },

  bannerButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
    gap: 6,
  },

  bannerButtonText: {
    color: "#FF5A7A",
    fontWeight: "700",
    fontSize: 14,
  },

  bannerImage: {
    width: 100,
    height: 100,
    borderRadius: 16,
  },

  quickActions: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 32,
    gap: 12,
  },

  actionCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  actionGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    position: "relative",
  },

  cartBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF3B30",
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

  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },

  actionSubtitle: {
    fontSize: 12,
    color: "#999",
  },

  section: {
    marginBottom: 24,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
  },

  seeAll: {
    fontSize: 14,
    color: "#FF5A7A",
    fontWeight: "600",
  },

  categoriesScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },

  categoryChip: {
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },

  categoryText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },

  primaryButton: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 24,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#FF5A7A",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },

  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 10,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  authSection: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    alignItems: "center",
  },

  authPrompt: {
    fontSize: 15,
    color: "#666",
    marginBottom: 16,
  },

  authRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },

  authButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  authButtonPrimary: {
    backgroundColor: "#FF5A7A",
    borderColor: "#FF5A7A",
  },

  authButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },

  authButtonTextPrimary: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
