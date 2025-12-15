import {
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import { CartProps } from "../../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store/store";
import { setError, setLoading, setRefreshing } from "../../store/slice/uiSlice";
import { getCart } from "../../services/cart.service";
import { setCart } from "../../store/slice/cartSlice";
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

export default function CartScreen({ navigation }: CartProps) {
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const { items, totalItems, totalPrice } = useAppSelector(
    (state: RootState) => state.cart
  );

  const [totalSelected, setTotalSelected] = useState<number>(0);
  const [priceTotalSelected, setPriceTotalSelected] = useState<number>(0);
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

  useEffect(() => {
    loadCart();
    console.log(cartItemIds);
  }, []);

  const handleToSelected = (itemId: number) => {
    const exist = cartItemIds.some((item) => item === itemId);

    if (exist) {
      const data = cartItemIds.filter((item) => item !== itemId);
      setCartItems(data);
    } else {
      setCartItems((prev) => [...prev, itemId]);
    }
    setTotalSelected(cartItemIds.length);
  };

  const handleToCheckout = async () => {
    console.log("ini masuk");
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
      {items.length > 0 ? (
        <View className="flex-1">
          <FlatList
            data={items}
            keyExtractor={(item) => item.productId.toString()}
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
                  className="flex-row items-center justify-between w-full px-5 py-3 bg-white"
                  style={{
                    shadowColor: "#000",
                    shadowOpacity: 0.08,
                    shadowRadius: 3,
                    shadowOffset: { width: 0, height: 1 },
                    elevation: 1,
                  }}
                >
                  <View className="">
                    <Text className="text-xl font-semibold text-primary-textprimary">
                      {item.productName}
                    </Text>
                    <Text className="text-sm">
                      Rp{item.price.toLocaleString("id-ID")}
                    </Text>
                  </View>
                  <View className="">
                    <BouncyCheckbox
                      size={25}
                      fillColor={colors.primaryMain}
                      onPress={() => handleToSelected(item.id)}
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
        </View>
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
        {items.length > 0 ? (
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
        ) : (
          <Button
            className="w-48 bg-primary-main"
            onPress={handleToHome}
            label="Home"
            labelColor="text-primaryBgMain font-semibold"
            leftIcon={{
              lib: Ionicons,
              name: "home",
              color: `${colors.primaryBgMain}`,
            }}
            sizeIcon={22}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
