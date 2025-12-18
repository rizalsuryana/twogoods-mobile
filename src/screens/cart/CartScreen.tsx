import {
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
  FlatList,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { CartProps } from "../../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store/store";
import { setError, setLoading, setRefreshing } from "../../store/slice/uiSlice";
import { getCart, removeFromCart } from "../../services/cart.service";
import { removeItem, setCart } from "../../store/slice/cartSlice";
import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { colors } from "../../utils/color-theme";
import Header from "../../components/Header";
import Button from "../../components/Button";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { set } from "react-hook-form";
import Loading from "../../components/Loading";
import { truncate } from "../../utils/helper";
import { useFocusEffect } from "@react-navigation/native";

export default function CartScreen({ navigation }: CartProps) {
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  // ngambil data cart dari global state
  const { items, totalItems } = useAppSelector(
    (state: RootState) => state.cart
  );

  const [totalSelected, setTotalSelected] = useState<number>(0);
  const [priceTotalSelected, setPriceTotalSelected] = useState<number>(0);

  // untuk dikirim ke BE
  const [cartItemIds, setCartItems] = useState<number[]>([]);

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

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, [])
  );

  const handleToSelected = (itemId: number) => {
    setCartItems((prev) => {
      const exists = prev.includes(itemId);

      const updatedIds = exists
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];

      setTotalSelected(updatedIds.length);

      const totalPrice = items
        .filter((item) => updatedIds.includes(item.id))
        .reduce((sum, item) => sum + item.price, 0);

      setPriceTotalSelected(totalPrice);

      return updatedIds;
    });
  };

  const removeItemCart = async (itemId: number) => {
    dispatch(removeItem(itemId));
    try {
      await removeFromCart(itemId);
    } catch (error) {
      Alert.alert("Error", "Failed to remove item");
      const res = await getCart();
      dispatch(setCart(res));
    }
  };

  const handleToRemoveItem = async (itemId: number) => {
    Alert.alert("Delete item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "OK",
        style: "destructive",
        onPress: () => removeItemCart(itemId),
      },
    ]);
  };

  const handleToCheckout = async () => {
    if (cartItemIds.length === 0) {
      Alert.alert(
        "Checkout is unavailable",
        "Please select at least one item before proceeding to checkout."
      );
    } else {
      navigation.navigate("Checkout", { cartItemSelected: cartItemIds });
    }
  };

  const handleToHome = () => {
    navigation.navigate("MainTabs", {
      screen: "Home",
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain" edges={["top"]}>
      <Header className="px-3 py-3" height="h-16">
        <View className="relative flex-row items-center justify-center w-full">
          <Pressable
            onPress={() => navigation.goBack()}
            className="absolute left-0"
          >
            <View className="px-3 py-[1px] bg-white rounded-lg">
              <Ionicons
                name="arrow-back-circle-sharp"
                color={colors.primaryMain}
                size={30}
              />
            </View>
          </Pressable>
          <View className="items-center flex-1 ">
            <View className="flex-row items-center justify-center py-[0.5px] bg-white rounded-full w-28">
              <Text className="text-xl font-bold text-primary-main">Cart</Text>
            </View>
          </View>
        </View>
      </Header>
      {isLoading ? (
        <View className="items-center justify-center flex-1">
          <ActivityIndicator size="small" color={colors.primaryMain} />
          <Text className="mt-2 text-sm text-gray-500">Loading cart...</Text>
        </View>
      ) : (
        <View className="flex-1">
          {items.length > 0 ? (
            <FlatList
              data={items}
              keyExtractor={(item, index) =>
                item?.id ? item.id.toString() : index.toString()
              }
              className="flex-1"
              contentContainerStyle={{
                paddingBottom: 100,
                flexGrow: 1,
              }}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <View className="h-1 "></View>}
              renderItem={({ item }) => {
                return (
                  <View
                    className="flex w-full py-5 bg-white px-7"
                    style={{
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 3,
                      shadowOffset: { width: 0, height: 1 },
                      elevation: 1,
                    }}
                  >
                    <View className="flex-row items-start gap-1">
                      <Ionicons
                        name="storefront-outline"
                        color={colors.primaryMain}
                        size={20}
                      />
                      <Text className="text-lg font-bold">
                        {item.merchantName}
                      </Text>
                    </View>
                    <View className="flex-row items-center mt-2">
                      <View className="flex-row items-center flex-1">
                        <View className="">
                          <BouncyCheckbox
                            size={15}
                            fillColor={colors.primaryMain}
                            onPress={() => handleToSelected(item.id)}
                            isChecked={cartItemIds.includes(item.id)}
                          />
                        </View>
                        <View className="w-16 h-16 mr-2 overflow-hidden bg-white border border-gray-200 rounded-xl">
                          <Image
                            source={
                              item.productImage !== null
                                ? { uri: item.productImage }
                                : require("../../../assets/placeholder.jpg")
                            }
                            className="w-full h-full rounded-xl"
                            resizeMode="stretch"
                          />
                        </View>
                        <View className="flex-1 gap-2">
                          <Text className="text-xl font-semibold text-primary-textprimary">
                            {truncate(item.productName, 15)}
                          </Text>
                          <Text className="text-sm">
                            Rp{item.price.toLocaleString("id-ID")}
                          </Text>
                        </View>
                      </View>
                      <Button
                        className="bg-gray-200"
                        icon={{
                          lib: Ionicons,
                          name: "trash",
                        }}
                        sizeIcon={20}
                        onPress={() => handleToRemoveItem(item.id)}
                        colorIcon={colors.primaryMain}
                      />
                    </View>
                  </View>
                );
              }}
              ListFooterComponent={
                isLoadingMore ? (
                  <View className="py-6">
                    <View className="h-1 bg-primary-bgmain"></View>
                  </View>
                ) : null
              }
            />
          ) : (
            <View className="items-center justify-center flex-1">
              <MaterialCommunityIcons
                name="cart-remove"
                size={50}
                color={colors.primaryText}
              />
              <Text className="text-2xl font-semibold">The cart is empty.</Text>
              <Text className="mt-5">It's time to shopping...</Text>
            </View>
          )}
        </View>
      )}

      <View
        className="absolute bottom-0 left-0 right-0 flex-row items-center justify-between w-full h-24 gap-5 bg-white border-t border-t-gray-300 px-7"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 12,
        }}
      >
        <View className="">
          <Text className="text-xl font-bold text-primary-textprimary">
            Rp{priceTotalSelected.toLocaleString("id-ID")}
          </Text>
          <Text className="text-sm text-primary-textprimary">
            {totalSelected > 1
              ? `${totalSelected} items`
              : `${totalSelected} item`}
          </Text>
        </View>
        <Button
          className="w-48 bg-primary-main "
          onPress={handleToCheckout}
          label="Checkout now"
          labelColor="text-primary-bgmain font-semibold"
          leftIcon={{
            lib: MaterialIcons,
            name: "paid",
            color: `${colors.primaryBgMain}`,
          }}
          sizeIcon={22}
        />
      </View>
    </SafeAreaView>
  );
}
