import {
  View,
  Text,
  Pressable,
  ScrollView,
  Image,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { CheckoutProps } from "../../types/navigation";
import { colors } from "../../utils/color-theme";
import Button from "../../components/Button";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store/store";
import { CartItems } from "../../store/slice/cartSlice";
import { getCart } from "../../services/cart.service";
import { setError, setLoading, setRefreshing } from "../../store/slice/uiSlice";
import { truncate } from "../../utils/helper";

export default function CheckoutScreen({ navigation, route }: CheckoutProps) {
  const cartItemIds: number[] = route.params?.cartItemSelected ?? [];

  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const [cartItemLocal, setCartLocal] = useState<CartItems[]>([]);
  const [priceTotal, setPrice] = useState<number>(0);

  const loadCartSelected = async () => {
    try {
      if (!isRefreshing) {
        dispatch(setLoading(true));
      }
      const res: CartItems[] = await getCart();
      const data = res.filter((item) => cartItemIds.includes(item.id));

      const totalPrice = data.reduce((sum, item) => sum + item.price, 0);

      setCartLocal(data);
      setPrice(totalPrice);
    } catch (error: any) {
      console.log("erros : ", error);
      dispatch(setError("Failed to load cart"));
    } finally {
      dispatch(setLoading(false));
      dispatch(setRefreshing(false));
    }
  };

  useEffect(() => {
    loadCartSelected();
  }, []);

  const handleOnPlaceOrder = () => {
    console.log("pesanan dibuat");
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain" edges={["top"]}>
      <Header className="px-3 py-3" height="h-16">
        <View className="relative flex-row items-center justify-center w-full">
          <Pressable
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Cart" }],
              })
            }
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
              <Text className="text-xl font-bold text-primary-main">
                Checkout
              </Text>
            </View>
          </View>
        </View>
      </Header>
      <View>
        <View className="gap-3 px-5 py-3">
          <View
            className="px-3 py-2 bg-white rounded-lg "
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 3,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            }}
          >
            <View className="flex-row items-center justify-between pb-1 border-b border-b-primary-border">
              <View className="flex-row gap-2 ">
                <MaterialIcons size={20} color={"red"} name="location-pin" />
                <Text className="text-base font-semibold text-primary-textprimary">
                  Address
                </Text>
              </View>
              <View className="">
                <Button
                  className="!flex-col !gap-0 !px-0 !py-0"
                  onPress={() => console.log("edit alamat")}
                  sizeIcon={12}
                  leftIcon={{
                    lib: FontAwesome5,
                    name: "pen",
                    color: colors.primaryMain,
                  }}
                  label="Edit"
                  labelColor="text-primary-main"
                  labelClass="!text-xs "
                />
              </View>
            </View>
            <View className="px-2 mt-2">
              <Text>ini isinya alamat</Text>
            </View>
          </View>
          <View
            className="flex-1 px-3 py-2 bg-white rounded-lg "
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 3,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            }}
          >
            <View className="flex-row items-center justify-between pb-1 border-b border-b-primary-border">
              <View className="flex-row gap-2 ">
                <Ionicons size={20} color={""} name="list-sharp" />
                <Text className="text-base font-semibold text-primary-textprimary">
                  List Products
                </Text>
              </View>
            </View>
            <View className="flex-1 px-2 mt-2">
              <FlatList
                data={cartItemLocal}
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
                    <View className="flex w-full py-5 bg-slate-600">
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
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          </View>

          <View
            className="gap-2 px-3 py-2 bg-white rounded-lg"
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 3,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            }}
          >
            <View className="flex-row justify-between px-2 border-b border-b-gray-200">
              <Text className="text-base text-primary-textprimary">
                Subtotal
              </Text>
              <Text className="text-primary-textprimary">Rp0</Text>
            </View>
            <View className="flex-row justify-between px-2">
              <Text className="text-base font-bold text-primary-textprimary">
                TOTAL PAYMENT
              </Text>
              <Text className="text-base font-bold text-primary-textprimary">
                Rp0
              </Text>
            </View>
          </View>
        </View>
      </View>
      {/* ini footer */}
      <View
        className="absolute bottom-0 left-0 right-0 flex-row items-center justify-center w-full h-24 gap-5 bg-white border-t border-t-gray-300 px-7"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 12,
        }}
      >
        <Button
          className="w-64 bg-primary-main "
          onPress={handleOnPlaceOrder}
          label="Place order"
          labelColor="text-primary-bgmain font-semibold"
          leftIcon={{
            lib: Ionicons,
            name: "bag-handle-sharp",
            color: `${colors.primaryBgMain}`,
          }}
          sizeIcon={22}
          loading={isLoading}
        />
      </View>
    </SafeAreaView>
  );
}
