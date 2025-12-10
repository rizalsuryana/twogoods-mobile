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
      <View className="flex-1">
        <View>
          <Header>
            <View className="flex-row items-center justify-between px-3">
              <View className="flex-row items-center justify-center w-full h-full px-3 py-1 rounded-full bg-white/70">
                <Pressable onPress={() => handleOnBack()} className="">
                  <View className="">
                    <Ionicons
                      name="arrow-back-circle-sharp"
                      color={"#603678"}
                      size={28}
                    />
                  </View>
                </Pressable>
                <Text className="flex-1 -ml-10 text-xl font-semibold text-center">
                  SEARCH
                </Text>
              </View>
            </View>
            <View className="flex-row items-center px-5 mt-5">
              <InputBasic
                ref={inputRef}
                className="flex-1"
                name="search"
                icon="search-outline"
                placeholder="Find your search item here"
              />
            </View>
          </Header>
        </View>
      </View>
    </SafeAreaView>
  );
}
