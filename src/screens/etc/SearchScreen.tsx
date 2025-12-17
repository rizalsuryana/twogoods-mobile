import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  Animated,
  FlatList,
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
import { Product } from "../../types/products";
import { getProductsWithSearch } from "../../services/product.service";

export default function SearchScreen({ navigation, route }: SearchPropsScreen) {
  const [valueSearch, setValueSearch] = useState<string>("");

  const inputRef = useRef<TextInput>(null);
  const dispatch = useAppDispatch();
  const badgeCount = useAppSelector((state) => state.cart.totalItems);
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const [searchValue, setSearchValue] = useState("");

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

  const handleOnSearch = (value: string) => {
    if (!value.trim()) return;

    navigation.navigate("Products", { valueSearch: value });
  };

  const handleOnCart = () => navigation.navigate("Cart");

  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <View className="flex-1">
        <Header className="justify-evenly">
          <View className="relative flex-row items-center justify-center w-full">
            <Pressable
              onPress={() =>
                navigation.navigate("MainTabs", { screen: "Home" })
              }
              className="absolute left-3"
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
              <View className="flex-row items-center justify-center py-[0.5px] bg-white rounded-full w-28">
                <Text className="text-xl font-bold text-primary-main">
                  Products
                </Text>
              </View>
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
          <View className="flex-row items-center px-5 mt-5">
            <InputBasic
              ref={inputRef}
              className="flex-1"
              name="search"
              icon="search-outline"
              placeholder="Find your search item here"
              returnKeyType="search"
              value={searchValue}
              onChangeText={setSearchValue}
              onSubmitEditing={() => handleOnSearch(searchValue)}
            />
          </View>
        </Header>
      </View>
      <View className="flex-1"></View>
    </SafeAreaView>
  );
}
