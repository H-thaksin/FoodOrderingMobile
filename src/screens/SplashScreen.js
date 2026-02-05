import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen({ navigation }) {
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const ornamentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(ornamentOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#E91E63", "#F8BBD0", "#FCE4EC"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

      {/* Top Ornament */}
      <Animated.View
        style={[styles.decorativeTop, { opacity: ornamentOpacity }]}
      >
        <Text style={styles.ornament}>◈ ◆ ◈</Text>
      </Animated.View>

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoWrapper,
          { transform: [{ scale: logoScale }], opacity: logoOpacity },
        ]}
      >
        <View style={styles.traditionalFrame}>
          <View style={styles.frameInner}>
            <View style={styles.logoIcon}>
              <Text style={styles.apsaraText}>APSARA HERITAGE</Text>
            </View>
          </View>
        </View>

        <Text style={styles.logo}>Apsara Flavors</Text>
        <Text style={styles.khmerText}>រសជាតិខ្មែរ</Text>

        <View style={styles.decorativeLine}>
          <View style={styles.lineSegment} />
          <View style={styles.diamond} />
          <View style={styles.lineSegment} />
        </View>

        <Text style={styles.tagline}>Authentic Cambodian Flavors</Text>
        <Text style={styles.subtagline}>Tradition • Taste • Elegance</Text>
      </Animated.View>

      {/* Bottom Text */}
      <Animated.View
        style={[styles.decorativeBottom, { opacity: ornamentOpacity }]}
      >
        <Text style={styles.bottomOrnament}>Made Fresh with Love 💖</Text>
      </Animated.View>

      {/* Loading */}
      <View style={styles.loadingContainer}>
        <View style={styles.loadingDots}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  decorativeTop: {
    position: "absolute",
    top: 80,
  },

  ornament: {
    fontSize: 24,
    color: "#AD1457",
    letterSpacing: 8,
  },

  logoWrapper: {
    alignItems: "center",
  },

  traditionalFrame: {
    width: 160,
    height: 160,
    borderWidth: 3,
    borderColor: "#C2185B",
    borderRadius: 80,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.35)",
    shadowColor: "#E91E63",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 24,
  },

  frameInner: {
    width: 140,
    height: 140,
    borderWidth: 2,
    borderColor: "#F06292",
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
    borderStyle: "dashed",
  },

  logoIcon: {
    alignItems: "center",
  },

  apsaraText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#AD1457",
    letterSpacing: 2,
  },

  logo: {
    fontSize: 38,
    fontWeight: "800",
    color: "#AD1457",
    marginBottom: 6,
    textShadowColor: "rgba(233,30,99,0.25)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },

  khmerText: {
    fontSize: 16,
    color: "#C2185B",
    fontWeight: "600",
    marginBottom: 16,
  },

  decorativeLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  lineSegment: {
    width: 50,
    height: 2,
    backgroundColor: "#C2185B",
  },

  diamond: {
    width: 8,
    height: 8,
    backgroundColor: "#E91E63",
    transform: [{ rotate: "45deg" }],
    marginHorizontal: 8,
  },

  tagline: {
    fontSize: 16,
    color: "#AD1457",
    fontWeight: "600",
    marginBottom: 6,
  },

  subtagline: {
    fontSize: 13,
    color: "#C2185B",
    fontWeight: "500",
    opacity: 0.85,
  },

  decorativeBottom: {
    position: "absolute",
    bottom: 120,
  },

  bottomOrnament: {
    fontSize: 14,
    color: "#AD1457",
    fontWeight: "600",
  },

  loadingContainer: {
    position: "absolute",
    bottom: 80,
  },

  loadingDots: {
    flexDirection: "row",
    gap: 10,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#E91E63",
  },
});
