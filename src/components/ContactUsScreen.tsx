import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AvatarLogo from "../assets/AvatarLogo";
import BackButton from "./BackButton";
import { s, vs } from "react-native-size-matters";

const ContactUsScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton />
        <AvatarLogo />
      </View>
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  container: {
    marginTop: vs(50),
    paddingHorizontal: s(17), // horizontal padding
  },
  header: {
    flexDirection: "row", // row view
    justifyContent: "space-between", // space between header components
  },
});
