import { View, Text, Image, ActivityIndicator, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

export default function SplashScreen() {
  const imageScale = useRef(new Animated.Value(0.1)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(imageScale, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View className="items-center justify-center flex-1 bg-white">
      <Animated.Image
        source={require("../../../assets/logo-2goods-new-color.png")}
        style={{
          width: 200,
          height: 200,
          resizeMode: "contain",
          opacity: opacity,
          transform: [{ scale: imageScale }],
        }}
      />
    </View>
  );
}
