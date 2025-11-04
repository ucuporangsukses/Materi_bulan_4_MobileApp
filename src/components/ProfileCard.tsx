import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const ProfileCard = () => {
  return (
    <View style={styles.card}>
      <Image
        source={require("../image/Do-hyun.jpg")} // pastiin path-nya sesuai!
        style={styles.avatar}
        resizeMode="cover"
      />
      <Text style={styles.name}>Yusuf Ramadhani</Text>
      <Text style={styles.bio}>Frontend Developer | React Native Enthusiast</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  bio: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
  },
});

export default ProfileCard;
