import { View, Text, ImageBackground } from "react-native";
import React, { ReactNode } from "react";

interface HeaderProps {
  children: ReactNode;
  className?: string;
}

export default function Header({ children, className }: HeaderProps) {
  return (
    <View
      className="w-full overflow-hidden h-44 bg-slate-400"
      pointerEvents="box-none"
    >
      <View className="w-full h-full" pointerEvents="box-none">
        <ImageBackground
          source={require("../../assets/banner2.png")}
          className={` w-full h-full ${className}`}
          resizeMode="stretch"
        >
          {children}
        </ImageBackground>
      </View>
    </View>
  );
}
