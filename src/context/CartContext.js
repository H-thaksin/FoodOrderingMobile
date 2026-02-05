// src/context/CartContext.js
import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Create context
export const CartContext = createContext();

// Cart provider
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from storage on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await AsyncStorage.getItem("@cart");
        if (data) setCartItems(JSON.parse(data));
      } catch (e) {
        console.log("Failed to load cart:", e);
      }
    };
    loadCart();
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem("@cart", JSON.stringify(cartItems));
      } catch (e) {
        console.log("Failed to save cart:", e);
      }
    };
    saveCart();
  }, [cartItems]);

  // Add item to cart
  const addToCart = (item) => {
    const existing = cartItems.find((i) => i.id === item.id);
    if (existing) {
      setCartItems(
        cartItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    const existing = cartItems.find((i) => i.id === itemId);
    if (!existing) return;

    if (existing.quantity > 1) {
      setCartItems(
        cartItems.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i,
        ),
      );
    } else {
      setCartItems(cartItems.filter((i) => i.id !== itemId));
    }
  };

  // Clear cart
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
