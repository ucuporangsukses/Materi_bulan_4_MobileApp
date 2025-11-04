import React, { useState } from "react";
import { View, Text, TextInput, Button, Modal, StyleSheet, Switch } from "react-native";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan username"
        placeholderTextColor="#999"
        value={username}
        onChangeText={setUsername}
      />

      <Button title="Submit" onPress={() => setShowModal(true)} />

      <View style={styles.switchContainer}>
        <Text style={{ color: "#fff" }}>Dark Mode</Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
          thumbColor={isDarkMode ? "#4CAF50" : "#f4f3f4"}
        />
      </View>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Halo, {username || "User"}! 👋</Text>
          <Button title="Tutup" onPress={() => setShowModal(false)} />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1a1a1a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 8,
    color: "#fff",
    padding: 10,
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    justifyContent: "space-between",
  },
  modalView: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.8)",
    alignItems: "center",
  },
  modalText: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 20,
  },
});

export default LoginForm;
