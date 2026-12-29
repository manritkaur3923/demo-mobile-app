// import { StyleSheet, Text, View } from "react-native";
// import { Tabs } from "expo-router";
// import { StatusBar } from "expo-status-bar";
// import { Home } from "lucide-react-native";

// const Layout = () => {
//   const size = 5
//   return (
//     <>
//       <Tabs
//         screenOptions={{
//           headerShown: false,
//           // headerTitle: "Hello",
//           // headerTitleAlign: "center",
//           // headerLeft: () => {
//           //   return (
//           //     <View>
//           //       <Text>left</Text>
//           //     </View>
//           //   );
//           // },
//           // headerRight: () => {
//           //   return (
//           //     <View>
//           //       <Text>Right </Text>
//           //     </View>
//           //   );
//           // },
//         }}
//       >
//         <Tabs.Screen
//           name="index"
//           options={{
//             title: "Home",
//             tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
//           }}
//         />
//         <Tabs.Screen
//           name="profile"
//           options={{
//             title: "Profile",
//           }}
//         />
//         <Tabs.Screen
//           name="settings"
//           options={{
//             title: "Settings",
//           }}
//         />
//       </Tabs>
//       <StatusBar style="dark" />
//     </>
//   );
// };

// export default Layout;

// const styles = StyleSheet.create({});

import { Colors } from "@/constants/theme";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Home, User, Settings, Camera } from "lucide-react-native";

const theme = Colors.light;
const Layout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,

          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: theme.foregroundMuted,

          tabBarStyle: {
            height: 65,
            paddingBottom: 8,
            paddingTop: 8,
            backgroundColor: theme.card,
            borderTopColor: theme.border,
          },

          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },

          sceneStyle: {
            backgroundColor: theme.background,
            flex: 1,
            padding: 20,
            gap: 16,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
          }}
        />

        <Tabs.Screen
          name="camera"
          options={{
            title: "Camera",
            tabBarIcon: ({ color, size }) => (
              <Camera size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ color, size }) => (
              <Settings size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      <StatusBar style="dark" />
    </>
  );
};

export default Layout;
