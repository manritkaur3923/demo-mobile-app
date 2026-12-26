import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

const Layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerTitle: "Hello",
        headerTitleAlign: "center",
        headerLeft: () => {
          return (
            <View>
              <Text>left </Text>{" "}
            </View>
          );
        },
        headerRight: () => {
          return (
            <View>
              <Text>Right </Text>{" "}
            </View>
          );
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: "hello in screen",
        }}
      />
      <Tabs.Screen name="settings" />
      <StatusBar style="light" />
    </Tabs>
  );
};

export default Layout;

const styles = StyleSheet.create({});
