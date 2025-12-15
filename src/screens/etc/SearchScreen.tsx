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
import { RootState } from "../../store/store";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setError, setLoading, setRefreshing } from "../../store/slice/uiSlice";
import { getCart } from "../../services/cart.service";
import { setCart } from "../../store/slice/cartSlice";
import Button from "../../components/Button";

export default function SearchScreen({ navigation }: SearchPropsScreen) {
  const [valueSearch, setValueSearch] = useState<string>("");

  const inputRef = useRef<TextInput>(null);
  const dispatch = useAppDispatch();
  const badgeCount = useAppSelector((state) => state.cart.totalItems);
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const loadCart = async () => {
    try {
      if (!isRefreshing) {
        dispatch(setLoading(true));
      }

      const res = await getCart();
      dispatch(setCart(res));
    } catch (error: any) {
      console.log("erros : ", error);
      dispatch(setError("Failed to load cart"));
    } finally {
      dispatch(setLoading(false));
      dispatch(setRefreshing(false));
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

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

  const handleOnCart = () => navigation.navigate("Cart");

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
          <View className="mr-5">
            <Button
              className=" !px-0 !py-0"
              icon={{
                lib: Ionicons,
                name: "cart-outline",
              }}
              sizeIcon={28}
              onPress={handleOnCart}
            />
            {badgeCount === 0 ? null : (
              <View className="absolute items-center justify-center px-1 bg-red-500 rounded-full -right-3 -top-1">
                <Text className="text-sm font-semibold text-white">
                  {badgeCount}
                </Text>
              </View>
            )}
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
