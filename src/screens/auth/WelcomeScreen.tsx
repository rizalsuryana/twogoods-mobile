import { View, Text, Pressable, Image } from "react-native";
import React from "react";
import Button from "../../components/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  onContinue: () => void;
};

export default function WelcomeScreen({ onContinue }: Props) {
  return (
    <SafeAreaView className="flex-1 mt-20">
      <View className="flex-1 px-6 pb-10">
        <Text className="mb-8 text-6xl font-openBold text-primary-textprimary">
          Define yourself in your unique way.
        </Text>
        <View className="flex-1 ">
          <Image
            source={require("../../../assets/welcome.jpg")}
            style={{ height: 420, width: 280 }}
            resizeMode="contain"
            className="self-end rounded-l-[78]"
          />
        </View>
        <Button
          label="Get Started"
          onPress={onContinue}
          className="bg-primary-main"
          rightIcon={{
            lib: Ionicons,
            name: "arrow-forward",
          }}
          sizeIcon={24}
        />
      </View>
    </SafeAreaView>
  );
}
