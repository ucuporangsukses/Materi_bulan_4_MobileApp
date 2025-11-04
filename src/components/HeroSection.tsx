import React from "react";
import { View, Text, ImageBackground, StyleSheet } from "react-native";

const HeroSection = () => {
  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1503264116251-35a269479413" }}
      style={styles.hero}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Welcome to React Native 🚀</Text>
        <Text style={styles.subtext}>Build awesome mobile apps with ease!</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  hero: {
    height: 200,
    justifyContent: "center",
    borderRadius: 16,
    overflow: "hidden",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  subtext: {
    color: "#ccc",
    fontSize: 14,
  },
});

export default HeroSection;
