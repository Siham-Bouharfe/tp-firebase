import React from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function LoginScreen({
  email,
  password,
  setEmail,
  setPassword,
  login,
  goToRegister
}) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
      />

      <Button title="Login" onPress={login} />
      <Button title="Go to register" onPress={goToRegister} />
    </View>
  );
}
