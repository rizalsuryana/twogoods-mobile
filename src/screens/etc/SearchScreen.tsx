import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  Animated,
} from "react-native";
import React, { useEffect, useRef, useState, useCallback } from "react";
import Header from "../../components/Header";

import InputBasic from "../../components/InputBasic";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SearchPropsScreen } from "../../types/navigation";
import { colors } from "../../utils/color-theme";

export default function SearchScreen({ navigation }: SearchPropsScreen) {
  const [valueSearch, setValueSearch] = useState<string>("");
  const inputRef = useRef<TextInput>(null);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }, [])
  );

  const handleOnSearch = () => {
    console.log("Search:", valueSearch);
  };
  const handleOnBack = () => {
    navigation.navigate("MainTabs", {
      screen: "Home",
    });
  };

  return (
    <SafeAreaView className="flex-1">
      <Header className="px-3 py-3">
        <View className="flex-row items-center w-full ">
          <Pressable
            onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
          >
            <View className="px-3 py-[1px] bg-white rounded-lg">
              <Ionicons
                name="arrow-back-circle-sharp"
                color={colors.primaryMain}
                size={30}
              />
            </View>
          </Pressable>
          <View className="items-center flex-1">
            <Image
              source={require("../../../assets/logo.png")}
              style={{ width: 140 }}
              className="w-full -ml-16 h-7"
              resizeMode="contain"
            />
          </View>
        </View>
        <View className="flex-row items-center px-5 mt-14">
          <InputBasic
            ref={inputRef}
            className="flex-1"
            name="search"
            icon="search-outline"
            placeholder="Find your search item here"
          />
        </View>
      </Header>
      <View className="flex-1">
        <View></View>
      </View>
    </SafeAreaView>
  );
}
