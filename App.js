import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import SplashScreen from "./src/screens/SplashScreen";
import HomeScreen from "./src/screens/HomeScreen";
import RestaurantListScreen from "./src/screens/RestaurantListScreen";
import FoodDetailScreen from "./src/screens/FoodDetailScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import CartScreen from "./src/screens/CartScreen";

// Cart Context
import { CartProvider } from "./src/context/CartContext";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false, // Hide headers - screens have their own custom headers
            animation: "slide_from_right",
          }}
        >
          {/* Splash Screen - shows first for 2.5 seconds */}
          <Stack.Screen name="Splash" component={SplashScreen} />

          {/* Home Screen */}
          <Stack.Screen name="Home" component={HomeScreen} />

          {/* Restaurant List Screen */}
          <Stack.Screen name="Restaurants" component={RestaurantListScreen} />

          {/* Food Detail Screen */}
          <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />

          {/* Login Screen */}
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* Register Screen */}
          <Stack.Screen name="Register" component={RegisterScreen} />

          {/* Cart Screen */}
          <Stack.Screen name="Cart" component={CartScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
