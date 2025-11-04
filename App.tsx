import React from "react";
import { ScrollView, StatusBar, View, Text, StyleSheet,  } from "react-native";
import ProfileCard from "./src/components/ProfileCard";
import LoginForm from "./src/components/LoginForm";
import HeroSection from "./src/components/HeroSection";
import { SafeAreaView } from "react-native-safe-area-context";


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#101010" }}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>💥 Evaluasi Harian - Core Components 💥</Text>

        <ProfileCard />   
        <LoginForm />
        <HeroSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
});
