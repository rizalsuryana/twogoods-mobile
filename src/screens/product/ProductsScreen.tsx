import {
  View,
  Text,
  Image,
  Pressable,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProductProps } from "../../types/navigation";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store/store";
import Header from "../../components/Header";
import Button from "../../components/Button";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import InputBasic from "../../components/InputBasic";
import { getInitialsName, truncate } from "../../utils/helper";
import {
  clearError,
  setError,
  setLoading,
  setLoadingMore,
  setRefreshing,
} from "../../store/slice/uiSlice";
import { Product } from "../../types/products";
import { getProductsWithSearch } from "../../services/product.service";
import { colors } from "../../utils/color-theme";
import { getCart } from "../../services/cart.service";
import { setCart } from "../../store/slice/cartSlice";
import { getAllMerchants } from "../../services/user.service";
import { setMerchants } from "../../store/slice/merchantSlice";

export default function ProductsScreen({ navigation, route }: ProductProps) {
  const valueSearch = route.params?.valueSearch;
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const badgeCount = useAppSelector((state) => state.cart.totalItems);
  const merchants = useAppSelector((state) => state.merchant.listMerchant);

  const fetchProducts = async (
    pageNum: number = 0,
    isRefresh: boolean = false,
    valueSearch: string
  ) => {
    try {
      if (!isRefreshing && !isRefresh && pageNum === 0) {
        dispatch(setLoading(true));
      }

      if (isRefresh) {
        dispatch(setRefreshing(true));
        dispatch(clearError());
      }

      const res = await getProductsWithSearch({
        page: pageNum,
        pageSize: 10,
        search: valueSearch,
      });

      if (isRefresh) {
        setProducts(res);
      } else {
        setProducts((prev) => (pageNum === 0 ? res : [...prev, ...res]));
      }

      setHasMore(!res.last);
      setPage(pageNum + 1);
    } catch (error: any) {
      console.log("Error : ", error);
      dispatch(setError("Failed to load products"));
    } finally {
      dispatch(setLoading(false));
      dispatch(setRefreshing(false));
    }
  };

  const handleOnSearch = () => {
    navigation.navigate("SearchProducts");
  };

  const handleOnCart = () => {
    navigation.navigate("Cart");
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
    fetchProducts(0, false, valueSearch!);
    loadCart();

    const loadMerchants = async () => {
      try {
        const usersMerchant = await getAllMerchants();

        dispatch(setMerchants(usersMerchant));
      } catch (err) {
        console.log("error :", err);
      }
    };

    loadMerchants();
  }, []);

  const loadMore = async () => {
    if (!hasMore || isLoadingMore || isLoading) return;

    try {
      dispatch(setLoadingMore(true));
      await fetchProducts(page, false, valueSearch!);
    } catch (error: any) {
      console.log("Error loading more: ", error);
      dispatch(setError("Failed to load more products"));
    } finally {
      dispatch(setLoadingMore(false));
    }
  };

  const onRefresh = async () => {
    try {
      dispatch(setRefreshing(true));
      setPage(0);
      setHasMore(true);
      await fetchProducts(0, true, valueSearch!);
    } finally {
      dispatch(setRefreshing(false));
    }
  };
  return (
    <SafeAreaView className="flex-1 bg-white " edges={["top"]}>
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
          <Pressable
            onPress={handleOnSearch}
            className="flex-row items-center px-5 mt-5"
          >
            <InputBasic
              readOnly
              className="flex-1 "
              name="search"
              icon="search-outline"
              placeholder="Find your search item here"
            />
          </Pressable>
        </Header>

        <View className="flex-1 px-5 mt-6">
          <View className="flex-1 ">
            {products.length > 0 ? (
              <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
                renderItem={({ item }) => {
                  const merchant = merchants?.find(
                    (m) => m.id === item.merchantId
                  );

                  const merchantName = merchant?.fullName ?? "Anonymous Store";
                  const merchantLogo = merchant?.profilePicture;
                  const conditionClassText =
                    item.condition !== "USED"
                      ? "text-green-600"
                      : "text-yellow-600";
                  const conditionClass =
                    item.condition !== "USED"
                      ? "bg-green-100/70"
                      : "bg-yellow-100/70";

                  return (
                    <Pressable
                      onPress={() =>
                        navigation.navigate("ProductDetail", {
                          productId: item.id,
                        })
                      }
                    >
                      <View
                        className="relative bg-white h-72 w-52 rounded-xl"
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
                          <View className="flex-1 ">
                            <View className="flex-row items-center justify-between">
                              <Text className="text-sm font-bold text-black">
                                {truncate(item.name, 10)}
                              </Text>
                              <Text className="self-end text-xs font-semibold text-gray-400">
                                {merchant?.location}
                              </Text>
                            </View>
                            <Text className="text-xl font-semibold text-primary-main">
                              Rp{item.price.toLocaleString("id-ID")}
                            </Text>
                          </View>
                          <View className="flex-row items-center gap-1">
                            <Button
                              className=" self-start items-center !px-0 !py-0"
                              onPress={() =>
                                navigation.navigate("MerchantProductProfile", {
                                  merchantId: item.merchantId,
                                })
                              }
                              labelColor="text-secondary-textsecondary text-sm"
                              label={merchantName}
                            >
                              {merchantLogo !== null ? (
                                <Image
                                  className="rounded-full w-7 h-7"
                                  source={{ uri: merchantLogo }}
                                />
                              ) : (
                                <View className="items-center justify-center rounded-full w-7 h-7 bg-primary-main">
                                  <Text className="text-primary-bgmain !text-xs">
                                    {getInitialsName(merchantName)}
                                  </Text>
                                </View>
                              )}
                            </Button>
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  );
                }}
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                  isLoadingMore ? (
                    <View className="py-6">
                      <ActivityIndicator size={"small"} color={"#603678"} />
                    </View>
                  ) : null
                }
              />
            ) : (
              <View className="items-center justify-center flex-1 -mt-20">
                <FontAwesome5
                  name="tshirt"
                  size={50}
                  color={colors.primaryText}
                />
                <Text className="text-lg font-semibold">
                  The Products does not exist
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
