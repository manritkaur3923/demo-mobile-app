import { Alert, Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

const Home = () => {
  return (
    <View>
      <Text>Home Page</Text>
      <Button
        title="Go to Permissions Page"
        color="#154e84ff"
        onPress={() => router.push("/(stacks)/permissions")}
      />

      <StatusBar style="dark"/>
      {/* <StatusBar translucent backgroundColor="red" barStyle="light-content" /> */}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({

});
