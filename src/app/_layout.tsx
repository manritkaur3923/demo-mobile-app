import { Colors } from "@/constants/theme";
import { NotesProvider } from "@/context/notes-context";
import { Stack } from "expo-router";

const theme = Colors.light;
export default function Layout() {
  return (
    <NotesProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          headerTitleAlign: "center",

          contentStyle: {
            backgroundColor: theme.background,
            paddingTop: 40,
          },
        }}
      >
        <Stack.Screen
          name={"(tabs)"}
          options={{
            headerTitle: "Notes Manager",
          }}
          
        />
        <Stack.Screen name={"(stacks)/permissions"} />
        <Stack.Screen
          name={"(stacks)/add-note"}
          options={{
            headerTitle: "Add a note",
          }}
        />
      </Stack>
    </NotesProvider>
  );
}
