import React from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function RegisterScreen({
  email,
  password,
  setEmail,
  setPassword,
  register,
  goToLogin
}) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Register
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

      <Button title="Create account" onPress={register} />
      <Button title="Back to login" onPress={goToLogin} />
    </View>
  );
}
