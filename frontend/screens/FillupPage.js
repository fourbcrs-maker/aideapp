import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, KeyboardAvoidingView, Platform } from "react-native";
import axios from "axios";

export default function FillupPage({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [other, setOther] = useState("");

  // DEVELOPMENT: if running in Expo web use localhost; if using Expo Go on phone replace with your PC's LAN IP
  const BASE_URL = "192.168.0.102"; // <-- change to http://192.168.x.y:3000 on phone

  const onProceed = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert("Validation", "Please enter name and email.");
      return;
    }
    try {
      const res = await axios.post(`${BASE_URL}/api/submit`, { name, email, gender, other });
      // navigate to Department and pass user id & name
      navigation.navigate("Department", { userId: res.data.id, name });
    } catch (err) {
      console.error(err);
      Alert.alert("Error", err?.response?.data?.error || err.message || "Failed to connect");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={{ flex:1, padding: 20, justifyContent: "center" }}>
        <Text style={{ fontSize: 18, marginBottom: 6 }}>Name</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Your name" style={{ borderWidth:1, padding:10, marginBottom:12, borderRadius:6 }} />
        <Text style={{ fontSize: 18, marginBottom: 6 }}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="Your email" keyboardType="email-address" style={{ borderWidth:1, padding:10, marginBottom:12, borderRadius:6 }} />
        <Text style={{ fontSize: 18, marginBottom: 6 }}>Gender</Text>
        <TextInput value={gender} onChangeText={setGender} placeholder="Gender" style={{ borderWidth:1, padding:10, marginBottom:12, borderRadius:6 }} />
        <Button title="Proceed" onPress={onProceed} />
      </View>
    </KeyboardAvoidingView>
  );
}
