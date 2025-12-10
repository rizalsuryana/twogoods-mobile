import { View, Text, FlatList, Image, ActivityIndicator } from "react-native";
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
import { truncate } from "../../utils/helper";
import Button from "../../components/Button";
import Header from "../../components/Header";

export default function MerchantProductScreen({
  route,
  navigation,
}: MercProfileProps) {
  const merchantId = route.params?.merchantId;

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dispatch = useAppDispatch();
  const { isLoading, isLoadingMore, error, isRefreshing } = useAppSelector(
    (state: RootState) => state.ui
  );

  const fetcMerchantProducts = async (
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

      const res = await getProductsByMerchantId(merchantId!, {
        page: pageNum,
        pageSize: 10,
        sortDir: "desc",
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
      console.log("error : ", error);
      dispatch(setError("Failed to load product"));
    } finally {
      dispatch(setLoading(false));
      dispatch(setRefreshing(false));
    }
  };

  const loadMore = async () => {
    if (!hasMore || isLoadingMore || isLoading) return;

    try {
      dispatch(setLoadingMore(true));
      await fetcMerchantProducts(page);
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
      await fetcMerchantProducts(0, true);
    } finally {
      dispatch(setRefreshing(false));
    }
  };

  useEffect(() => {
    fetcMerchantProducts(0);
  }, [merchantId]);

  return (
    <SafeAreaView className="flex-1">
      <Header>
        <Text>Ini Header</Text>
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
                    <View className="flex-row items-center gap-1"></View>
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
    </SafeAreaView>
  );
}
