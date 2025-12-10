import { View, Text, ImageBackground } from "react-native";
import React, { ReactNode } from "react";

interface HeaderProps {
  children: ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <View
      className="w-full overflow-hidden h-36 bg-slate-400"
      pointerEvents="box-none"
    >
      <View className="w-full h-full" pointerEvents="box-none">
        <ImageBackground
          source={require("../../assets/banner2.png")}
          className="justify-center w-full h-full "
          resizeMode="stretch"
        >
          {children}
        </ImageBackground>
      </View>
    </View>
  );
}
