import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MercProfileProps } from "../../types/navigation";
import { getProductsByMerchantId } from "../../services/product.service";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { Product } from "../../types/products";
import { RootState } from "../../store/store";
import {
  clearError,
  setError,
  setLoading,
  setLoadingMore,
  setRefreshing,
} from "../../store/slice/uiSlice";
import { getInitialsName, truncate } from "../../utils/helper";
import Header from "../../components/Header";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../utils/color-theme";
import { MerchantProfile } from "../../types/users";
import Button from "../../components/Button";
import { getCart } from "../../services/cart.service";
import { setCart } from "../../store/slice/cartSlice";

export default function MerchantProductScreen({
  route,
  navigation,
}: MercProfileProps) {
  const merchantId = route.params?.merchantId;
  const [merchantDetail, setMerchantDetail] = useState<MerchantProfile | null>(
    null
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );
  const badgeCount = useAppSelector((state) => state.cart.totalItems);

  const fetcMerchantProducts = async () => {
    try {
      dispatch(setLoading(true));

      const res = await getProductsByMerchantId(Number(merchantId));

      setProducts(res.products);
      setMerchantDetail(res);
      setHasMore(false);
    } catch (error: any) {
      console.log("error : ", error);
      dispatch(setError("Failed to load product"));
    } finally {
      dispatch(setLoading(false));
    }
  };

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
    fetcMerchantProducts();
    loadCart();
  }, [merchantId]);

  const handleOnCart = () => navigation.navigate("Cart");

  return (
    <SafeAreaView className="flex-1">
      <Header className="px-3 py-3">
        <View className="flex-row items-center w-full ">
          <Pressable onPress={() => navigation.goBack()}>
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
        <View className="flex-row gap-3 mt-5">
          {merchantDetail?.profilePicture !== null ? (
            <Image
              className="w-20 h-20 rounded-full"
              source={{ uri: merchantDetail?.profilePicture }}
            />
          ) : (
            <View className="items-center justify-center w-20 h-20 rounded-full bg-primary-bgmain">
              <Text className="text-primary-main font-bold !text-3xl">
                {getInitialsName(merchantDetail.fullName)}
              </Text>
            </View>
          )}

          <View className="justify-center gap-1">
            <View className="flex-row items-center gap-1">
              <Ionicons name="storefront" color={"#fff"} size={18} />
              <Text className="text-2xl font-bold text-white">
                {merchantDetail?.fullName}
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Ionicons name="location" color={"red"} size={15} />
              <Text className="text-sm text-white">
                {merchantDetail?.location}
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Ionicons name="star" color={"#FFD700"} size={15} />
              <Text className="text-sm text-white">
                {merchantDetail?.rating!.toFixed(1)} (
                {merchantDetail?.totalReviews} review)
              </Text>
            </View>
            <Text></Text>
          </View>
        </View>
      </Header>
      <View className="flex-1 px-5 mt-6">
        <View className="flex-row items-center justify-center gap-3">
          <View className="flex-1 h-[2px] bg-primary-border" />
          <Text className="mb-3 text-2xl font-bold">Products</Text>
          <View className="flex-1 h-[2px] bg-primary-border" />
        </View>
        <View className="flex-1 ">
          <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{
              justifyContent: "space-between",
              marginBottom: 16,
            }}
            renderItem={({ item }) => {
              const conditionClassText =
                item.condition !== "USED"
                  ? "text-green-600"
                  : "text-yellow-600";
              const conditionClass =
                item.condition !== "USED"
                  ? "bg-green-100/90"
                  : "bg-yellow-100/90";
              return (
                <Pressable
                  onPress={() =>
                    navigation.navigate("ProductDetail", {
                      productId: item.id,
                    })
                  }
                >
                  <View
                    className="relative bg-white border border-primary-border h-60 w-52 rounded-xl"
                    style={{
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 3,
                      shadowOffset: { width: 0, height: 1 },
                      elevation: 1,
                    }}
                  >
                    <View
                      className={`${conditionClass} px-2 py-1 absolute z-10 right-0 top-0 rounded-tr-xl rounded-bl-xl`}
                    >
                      <Text
                        className={`text-sm font-semibold ${conditionClassText}`}
                      >
                        {item.condition}
                      </Text>
                    </View>
                    <View className="px-1 pt-1 rounded-t-xl">
                      <Image
                        source={
                          item.images.length > 0 && item.images[0].imageUrl
                            ? { uri: item.images[0].imageUrl }
                            : require("../../../assets/placeholder.jpg")
                        }
                        className="w-full h-40 rounded-t-xl"
                        resizeMode="stretch"
                      />
                    </View>
                    <View className="flex-1 px-5 pb-3 mt-3">
                      <View className="flex-1">
                        <Text className="text-sm font-bold text-black">
                          {truncate(item.name, 10)}
                        </Text>
                        <Text className="text-xl font-semibold text-primary-main">
                          Rp{item.price.toLocaleString("id-ID")}
                        </Text>
                      </View>
                      <View className="flex-row items-center gap-1"></View>
                    </View>
                  </View>
                </Pressable>
              );
            }}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              isLoadingMore ? (
                <View className="py-6">
                  <ActivityIndicator size={"small"} color={"#603678"} />
                </View>
              ) : null
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
