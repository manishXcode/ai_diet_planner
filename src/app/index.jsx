import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../../shared/Colors";

const index = () => {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        {/* logo */}
        <Image
          source={require("../../assets/img/dietLandingLogo.png")}
          style={styles.logo}
        />

        {/* title & subtitle */}
        <Text style={styles.title}>Diet Planner</Text>
        <Text style={styles.subtitle}>Plan your meals with AI assistance!</Text>
        <Text style={styles.subtitle2}>
          Craft delicious, Healty meal plans tailored just for you. Achice your
          goal with ease!
        </Text>

        {/* btns */}
        <View style={styles.btnContainer}>
          <Pressable onPress={() => router.push('/(auth)/SignUp')} style={[styles.btn]}>
            <Text style={styles.btnTxt}>SignUp</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/(auth)/Login")}
            style={[styles.btn]}
          >
            <Text style={styles.btnTxt}>Login</Text>
          </Pressable>
        </View>
      </SafeAreaView>

      <StatusBar barStyle={"dark-content"} />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    height: 160,
    width: 160,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 10,
    color: Colors.HEADDING,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "400",
    color: Colors.SUBTITLE,
  },
  subtitle2: {
    fontSize: 16,
    fontWeight: "400",
    color: "#666666",
    textAlign: "center",
    lineHeight: 22,
    marginHorizontal: 24,
    marginTop: 8,
  },
  btnContainer: {
    flexDirection: "row",
    height: 80,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 40,
    paddingLeft: 20,
    paddingRight: 20,
  },
  btn: {
    height: 50,
    width: "45%",
    backgroundColor: Colors.BUTTON_BG,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
  },
  btnTxt: {
    fontSize: 18,
    fontWeight: "500",
    color: Colors.BUTTON_TXT,
  },
});
