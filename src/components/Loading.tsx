import { View, Text, Image, ActivityIndicator } from "react-native";
import React from "react";

export default function Loading() {
  return (
    <View className="items-center justify-center flex-1 bg-primary-main">
      <Image
        source={require("../../assets/logo-2goods-putih.png")}
        style={{ width: 200, resizeMode: "contain" }}
      />
      <View className="absolute bottom-16">
        <ActivityIndicator color="#fff" size={35} />
      </View>
    </View>
  );
}
