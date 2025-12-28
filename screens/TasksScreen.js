import React from "react";
import { View, Text, Button, FlatList } from "react-native";

export default function TasksScreen({
  tasks,
  addTask,
  logout
}) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Tasks list
      </Text>

      <Button title="Add task" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.title} - {item.done ? "done" : "not done"}
          </Text>
        )}
      />

      <Button title="Logout" onPress={logout} />
    </View>
  );
}
