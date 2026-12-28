import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { Colors } from "@/constants/theme";
import { useNotes } from "@/context/notes-context";
import { Plus } from "lucide-react-native";

const theme = Colors.light;

const Home = () => {
  const { notes } = useNotes();
  console.log(notes);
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
        onPress={() => router.push("/(stacks)/add-note")}
      >
        <Plus color={theme.primaryForeground} size={28} />
      </Pressable>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: theme.background,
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
});
