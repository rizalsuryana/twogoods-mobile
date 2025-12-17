import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  Pressable,
} from "react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import InputBasic from "../../components/InputBasic";
import Button from "../../components/Button";
import { CategoryList, CategoryType } from "../../types/utils.type";
import { HomeProps } from "../../types/navigation";
import { Product } from "../../types/products";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  clearError,
  setError,
  setLoading,
  setLoadingMore,
  setRefreshing,
} from "../../store/slice/uiSlice";
import {
  getProducts,
  getProductsWithCategory,
} from "../../services/product.service";
import { RootState } from "../../store/store";
import { getInitialsName, truncate } from "../../utils/helper";
import { getAllMerchants } from "../../services/user.service";
import { setMerchants } from "../../store/slice/merchantSlice";
import Header from "../../components/Header";
import { Ionicons } from "@expo/vector-icons";
import { getCart } from "../../services/cart.service";
import { setCart } from "../../store/slice/cartSlice";
import { useFocusEffect } from "@react-navigation/native";
import { colors } from "../../utils/color-theme";

export default function HomeScreen({ navigation, route }: HomeProps) {
  const reset = route.params?.reset;
  const [products, setProducts] = useState<Product[]>([]);
  const onEndReachedCalled = useRef(false);
  const [activeCategory, setActiveCategory] = useState<CategoryType | null>(
    null
  );
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const badgeCount = useAppSelector((state) => state.cart.totalItems);
  const merchants = useAppSelector((state) => state.merchant.listMerchant);

  const fetchProducts = async (pageNum: number = 0) => {
    try {
      if (!isLoading && pageNum === 0) {
        dispatch(setLoading(true));
      }

      const res = await getProducts({
        page: pageNum,
        pageSize: 10,
      });

      setProducts((prev) =>
        pageNum === 0 ? res.data : [...prev, ...res.data]
      );

      setHasMore(!res.last);
      setPage(pageNum + 1);
    } catch (error: any) {
      console.log("Error : ", error);
      dispatch(setError("Failed to load products"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const loadMore = async () => {
    if (!hasMore || isLoading || isLoadingMore || isRefreshing) return;

    try {
      dispatch(setLoadingMore(true));

      if (activeCategory) {
        await handleOnCategory(activeCategory, page);
      } else {
        await fetchProducts(page);
      }
    } catch (error: any) {
      console.log("Error loading more: ", error);
      dispatch(setError("Failed to load more products"));
    } finally {
      dispatch(setLoadingMore(false));
    }
  };

  const onRefresh = async () => {
    if (isLoading || isLoadingMore) return;
    try {
      dispatch(setRefreshing(true));
      setActiveCategory(null);
      setPage(0);
      setHasMore(true);
      await fetchProducts(0);
    } finally {
      dispatch(setRefreshing(false));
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
    fetchProducts(0);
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

  useFocusEffect(
    useCallback(() => {
      if (route.params?.reset) {
        onRefresh();
        navigation.setParams({ reset: false });
      }
    }, [route.params?.reset])
  );

  const handleOnSearch = () => {
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate("SearchProducts");
    }
  };

  const handleOnCart = () => {
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate("Cart");
    }
  };

  const handleOnCategory = async (
    value: CategoryType,
    pageNum: number = 0,
    isRefresh: boolean = false
  ) => {
    if (isLoading || isRefreshing || isLoadingMore) return;
    try {
      if (!isRefreshing && !isRefresh && pageNum === 0) {
        dispatch(setLoading(true));
      }

      if (isRefresh) {
        dispatch(setRefreshing(true));
        dispatch(clearError());
      }

      const res = await getProductsWithCategory({
        page: pageNum,
        pageSize: 10,
        categories: value ? [value] : undefined,
      });

      console.log(res);

      if (isRefresh) {
        setProducts(res);
      } else {
        setProducts((prev) => (pageNum === 0 ? res : [...prev, ...res]));
      }

      setHasMore(!res.last);
      setPage(pageNum + 1);
      setActiveCategory(value);
    } catch (error: any) {
      console.log("Error : ", error);
      dispatch(setError("Failed to load products"));
    } finally {
      dispatch(setLoading(false));
      dispatch(setRefreshing(false));
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <View className="flex-1">
        <Header className="justify-evenly">
          <View className="flex-row items-center justify-between px-3">
            <View className="self-start h-full px-3 py-1 bg-white rounded-full">
              <Image
                source={require("../../../assets/logo.png")}
                style={{ width: 140 }}
                className="self-start w-full h-8"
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

        <View className="px-5 mt-6 ">
          <FlatList
            data={CategoryList}
            keyExtractor={(item) => item.title}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ overflow: "visible" }}
            ItemSeparatorComponent={() => <View className="w-8" />}
            contentContainerStyle={{
              overflow: "visible",
            }}
            renderItem={({ item }) => {
              const isActive = activeCategory === item.title;

              const classCategoryActive = isActive
                ? "size-16 bg-white"
                : "size-12 bg-primary-main";

              const classTextCategoryActive = isActive
                ? "text-lg font-semibold"
                : "text-base";

              return (
                <Button
                  disabled={isLoading || isRefreshing || isLoadingMore}
                  className="!px-0 !py-0"
                  onPress={() => handleOnCategory(item.title as CategoryType)}
                >
                  <View className="items-center">
                    <View
                      className={`rounded-full border-primary-main border-2 transition-all duration-300 ease-in-out ${classCategoryActive} `}
                    >
                      <Image
                        source={item.img}
                        className="w-full h-full"
                        resizeMode="contain"
                      />
                    </View>
                    <Text
                      className={` text-primary-main ${classTextCategoryActive}`}
                    >
                      {item.title}
                    </Text>
                  </View>
                </Button>
              );
            }}
          />
        </View>

        <View className="flex-1 px-5 mt-6">
          <View className="flex-row items-center justify-center gap-3">
            <Text className="mb-3 text-2xl font-bold">Products</Text>
            <View className="flex-1 h-[2px] bg-primary-border" />
          </View>
          <View className="flex-1 ">
            {isLoading && products.length === 0 ? (
              <View className="items-center justify-center flex-1">
                <ActivityIndicator size="small" color={colors.primaryMain} />
                <Text className="mt-2 text-sm text-gray-500">
                  Loading products...
                </Text>
              </View>
            ) : (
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
                        navigation.getParent()?.navigate("ProductDetail", {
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
                                navigation
                                  .getParent()
                                  ?.navigate("MerchantProductProfile", {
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
                onMomentumScrollBegin={() => {
                  onEndReachedCalled.current = false;
                }}
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                onEndReached={() => {
                  if (!onEndReachedCalled.current) {
                    loadMore();
                    onEndReachedCalled.current = true;
                  }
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
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
