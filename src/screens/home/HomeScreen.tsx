import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import InputBasic from "../../components/InputBasic";
import Button from "../../components/Button";
import { CategoryList, CategoryType } from "../../types/utils.type";
import { HomeProps, MainProps } from "../../types/navigation";
import { StatusBar } from "expo-status-bar";
import { Product } from "../../types/products";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  clearError,
  setError,
  setLoading,
  setLoadingMore,
  setRefreshing,
} from "../../store/slice/uiSlice";
import { getProducts } from "../../services/product.service";
import { isLoading } from "expo-font";
import { RootState } from "../../store/store";
import { getInitialsName, truncate } from "../../utils/helper";
import { getMerchants } from "../../services/user.service";
import { setMerchants } from "../../store/slice/merchantSlice";
import Header from "../../components/Header";

export default function HomeScreen({ navigation }: HomeProps) {
  const [bageCart, setBageCart] = useState<number>(99);
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const merchants = useAppSelector((state) => state.merchant.listMerchant);

  const fetchProducts = async (
    pageNum: number = 0,
    isRefresh: boolean = false
  ) => {
    try {
      if (!isRefreshing && !isRefresh && pageNum === 0) {
        dispatch(setLoading(true));
      }

      if (isRefresh) {
        dispatch(setRefreshing(true));
        dispatch(clearError());
      }

      const res = await getProducts({
        page: pageNum,
        pageSize: 10,
      });

      if (isRefresh) {
        setProducts(res.data);
      } else {
        setProducts((prev) =>
          pageNum === 0 ? res.data : [...prev, ...res.data]
        );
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

  const loadMore = async () => {
    if (!hasMore || isLoadingMore || isLoading) return;

    try {
      dispatch(setLoadingMore(true));
      await fetchProducts(page);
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
      setPage(1);
      setHasMore(true);
      await fetchProducts(0, true);
    } finally {
      dispatch(setRefreshing(false));
    }
  };

  useEffect(() => {
    fetchProducts(0);
    const loadMerchants = async () => {
      const usersMerchant = await getMerchants(0, 50);
      dispatch(setMerchants(usersMerchant));
    };

    loadMerchants();
  }, []);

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

  return (
    <SafeAreaView className="flex-1">
      <View className="flex-1">
        <Header>
          <View className="flex-row items-center justify-between px-3">
            <View className="self-start h-full px-3 py-1 rounded-full bg-white/70">
              <Image
                source={require("../../../assets/logo-2goods-new-color.png")}
                style={{ width: 140 }}
                className="self-start w-full h-8"
                resizeMode="contain"
              />
            </View>
            <View className="mr-5">
              <Button
                className=" !px-0 !py-0"
                icon="cart-outline"
                sizeIcon={28}
                onPress={handleOnCart}
              />
              <View className="absolute items-center justify-center px-1 bg-red-500 rounded-full -right-3 -top-1">
                <Text className="text-sm font-semibold text-white">
                  {bageCart}
                </Text>
              </View>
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
              return (
                <View className="items-center">
                  <View className="rounded-full size-12 bg-primary-main">
                    <Image
                      source={item.img}
                      className="w-full h-full"
                      resizeMode="contain"
                    />
                  </View>
                  <Text className="text-base text-primary-main">
                    {item.title}
                  </Text>
                </View>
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
                  (m) => m.id === item.merchantId && m.role === "MERCHANT"
                );

                const merchantName = merchant?.fullName;
                const merchantLogo = merchant?.profilePicture;

                return (
                  <View
                    className="bg-white h-72 w-52 rounded-xl"
                    style={{
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 3,
                      shadowOffset: { width: 0, height: 1 },
                      elevation: 1,
                    }}
                  >
                    <View className="px-1 pt-1 rounded-t-xl">
                      <Image
                        source={
                          item.images && item.images.length > 0
                            ? { uri: item.images[0] }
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
                      <View className="flex-row items-center gap-1">
                        <Button
                          className=" self-start items-center !px-0 !py-0"
                          onPress={() =>
                            navigation
                              .getParent()
                              ?.navigate("MerchantProfile", {
                                merchantId: item.merchantId,
                              })
                          }
                          labelColor="text-secondary-textsecondary text-sm"
                          label={merchantName ?? "Anonymous Store"}
                        >
                          {merchantLogo !== null ? (
                            <Image
                              className="rounded-full w-7 h-7"
                              source={{ uri: merchantLogo }}
                            />
                          ) : (
                            <View className="items-center justify-center rounded-full w-7 h-7 bg-primary-main">
                              <Text className="text-primary-bgmain !text-xs">
                                {getInitialsName(merchantName!)}
                              </Text>
                            </View>
                          )}
                        </Button>
                      </View>
                    </View>
                  </View>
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
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
