import { View, Text, ImageBackground } from "react-native";
import React, { ReactNode } from "react";

interface HeaderProps {
  children: ReactNode;
  className?: string;
  height?: string;
}

export default function Header({
  children,
  className,
  height = "h-44",
}: HeaderProps) {
  return (
    <View
      className={`w-full overflow-hidden bg-slate-400 ${height}`}
      pointerEvents="box-none"
    >
      <View className="w-full h-full" pointerEvents="box-none">
        <ImageBackground
          source={require("../../assets/banner2.png")}
          className={` w-full h-full ${className} justify-center`}
          resizeMode="stretch"
        >
          {children}
        </ImageBackground>
      </View>
    </View>
  );
}
