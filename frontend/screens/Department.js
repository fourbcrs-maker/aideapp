import React from "react";
import { View, Text } from "react-native";

export default function Department({ route }) {
  const { userId, name } = route.params || {};
  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center", padding:20 }}>
      <Text style={{ fontSize:22, fontWeight:"600" }}>Welcome{ name ? `, ${name}!` : "!" }</Text>
      <Text style={{ marginTop:12 }}>User ID: {userId ?? "N/A"}</Text>
      <Text style={{ marginTop:18, textAlign:"center" }}>This is your Department screen — replace with your design.</Text>
    </View>
  );
}
