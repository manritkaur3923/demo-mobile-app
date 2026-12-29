import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { Colors } from "@/constants/theme";
import { useNotes } from "@/context/notes-context";
import { Plus } from "lucide-react-native";
import { useState } from "react";

const theme = Colors.light;

const Home = () => {
  const { notes } = useNotes();
  const [modalOpen, setModalOpen] = useState(false);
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
    // <View style={styles.container}>
    //   <Text>Hey there! What's happening today?</Text>

    //   <Pressable
    //     style={styles.addButton}
    //     onPress={() => router.push("/(stacks)/add-note")}
    //   >
    //     <Plus color={theme.primaryForeground} size={28} />
    //   </Pressable>
    //   {/* <Button
    //     title="Go to Permissions Page"
    //     color={Colors.light.primary}
    //     onPress={() => router.push("/(stacks)/permissions")}
    //   /> */}

    //   <View>
    //     <Text>List of Notes</Text>
    //     <FlatList
    //       data={notes}
    //       ListEmptyComponent={
    //         <>
    //           <View style={styles.badge}>
    //             <Plus size={10} />
    //           </View>
    //           <Text>No notes yet. Add your first note</Text>
    //         </>
    //       }
    //       renderItem={({ item }) => (
    //         <View style={styles.noteCard}>
    //           <Text style={styles.noteTitle}>{item.title}</Text>
    //           <Text style={styles.noteDescription}>{item.description}</Text>
    //         </View>
    //       )}
    //     />
    //   </View>
    // </View>
    <View style={styles.container}>
      <Text style={styles.heading}>My Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Add your first note!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteDescription}>{item.description}</Text>
          </View>
        )}
      />

      <Pressable
        style={styles.addButton}
        // onPress={() => router.push("/(stacks)/add-note")}
        onPress={() => setModalOpen(true)}
      >
        <Plus color={theme.primaryForeground} size={28} />
      </Pressable>

      <Modal
        visible={modalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setModalOpen(false)} style={styles.modalContent}
      >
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
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // backgroundColor: theme.background,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.foreground,
    marginBottom: 20,
  },
  list: {
    gap: 12,
    flexGrow: 1,
  },
  empty: {
    textAlign: "center",
    color: theme.foregroundMuted,
    marginTop: 40,
  },
  badge: {
    backgroundColor: theme.background,
  },
  noteCard: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.foreground,
  },
  noteDescription: {
    fontSize: 14,
    color: theme.foregroundSecondary,
  },
  addButton: {
    position: "absolute",
    bottom: 25,
    right: 25,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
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
  modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.5)",
  justifyContent: "center",
  alignItems: "center",
},

modalContent: {
  width: "85%",
  padding: 20,
  backgroundColor: theme.card,
  borderRadius: 15,
},
});
