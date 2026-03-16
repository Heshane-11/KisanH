import React, { useEffect } from "react";
import images from "../images";
import imageStyles from "../imagestyles";
import { View, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Loading({ navigation }) {

  useEffect(() => {
    const checkLogin = async () => {

      const id = await AsyncStorage.getItem("id");
      const role = await AsyncStorage.getItem("role");

      if (id && role) {
        navigation.replace(role === "dealer" ? "ddashboard" : "fdashboard");
      } else {
        navigation.replace("login");
      }

    };

    setTimeout(() => {
      checkLogin();
    }, 2000);

  }, []);

  return (
    <View style={imageStyles.background}>
      <Image source={images["logo"]} style={imageStyles.logo} />
      <Image source={images["farmer"]} style={imageStyles.farmer} />
      <Image source={images["barn"]} style={imageStyles.barn} />
      <Image source={images["mound"]} style={imageStyles.mound} />
      <Image source={images["stackshort"]} style={imageStyles.stackshort} />
      <Image source={images["stacktall"]} style={imageStyles.stacktall} />
    </View>
  );
}