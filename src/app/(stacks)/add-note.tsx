import { Colors } from "@/constants/theme";
import { useNotes } from "@/context/notes-context";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const theme = Colors.light;
const AddNotes = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const { addNote } = useNotes();
  const handleSave = () => {
    if (!title.trim() || !desc.trim()) {
      return;
    }

    addNote(title.trim(), desc.trim());
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Note Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.heading}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={desc}
        onChangeText={setDesc}
      />

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
};

export default AddNotes;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: theme.background,
    gap: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "semibold",
    color: theme.foreground,
  },
  input: {
    borderWidth: 0.5,
    borderColor: theme.border,
    borderRadius: 10,
    padding: 14,
    backgroundColor: theme.card,
    color: theme.foreground,
    fontSize: 16,
  },
  description: {
    height: 160,
  },
  button: {
    backgroundColor: theme.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: theme.primaryForeground,
    fontWeight: "bold",
    fontSize: 16,
  },
});
