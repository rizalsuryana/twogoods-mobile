import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import InputBasic from "../components/InputBasic";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1">
      <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <View className="w-full overflow-hidden h-28 bg-slate-400">
            <ImageBackground
              source={require("../../assets/banner3.png")}
              className="w-full h-full "
              resizeMode="cover"
            >
              <View className="px-10">
                <InputBasic
                  className="mt-8 "
                  name="search"
                  value=""
                  icon="search-outline"
                  placeholder="Temukan barang pencarian anda disini"
                />
              </View>
            </ImageBackground>
          </View>

          <Text>dsdsd</Text>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
