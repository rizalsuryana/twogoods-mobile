import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../../store/hooks";
import { getMerchantProducts } from "../../services/merchantProduct.service";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProductListScreen() {
  const navigation: any = useNavigation();
  const { user } = useAppSelector((state) => state.auth);
  const merchantId = Number(user?.userId ?? 0);

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (merchantId) {
      loadProducts();
    }
  }, [merchantId]);

  const loadProducts = async () => {
    try {
      const data = await getMerchantProducts(merchantId);
      setProducts(data);
    } catch (err) {
      console.log("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain px-5 pt-5">
      {/* Header */}
      <View className="flex-row mt-2 justify-between items-center mb-6">
        <Text className="text-2xl font-bold text-primary-main">
          Your Products
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("AddProduct")}
          className="bg-primary-main px-4 py-2 rounded-xl flex-row items-center"
        >
          <Ionicons name="add-circle-outline" size={20} color="white" />
          <Text className="text-white ml-1 font-semibold">Add</Text>
        </TouchableOpacity>
      </View>

      {/* Loading */}
      {loading && (
        <View className="gap-4">
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              className="bg-white rounded-xl p-4 h-24 animate-pulse"
            />
          ))}
        </View>
      )}

      {/* Empty */}
      {!loading && products.length === 0 && (
        <View className="items-center mt-20">
          <Ionicons name="cube-outline" size={50} color="#6C63FF" />
          <Text className="text-secondary-textsecondary text-lg mt-3">
            No products yet
          </Text>
        </View>
      )}

      {/* Product List */}
      {!loading && (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("EditProduct", { id: item.id })
              }
              className="bg-white rounded-xl p-4 flex-row items-start shadow-sm mb-4"
            >
              {/* Product Image */}
              <Image
                source={{
                  uri:
                    item.images?.[0]?.imageUrl ??
                    "https://via.placeholder.com/150?text=No+Image",
                }}
                className="w-16 h-16 rounded-lg bg-gray-200"
              />

              {/* Product Info */}
              <View className="flex-1 ml-4">
                <Text
                  className="text-base font-bold text-primary-main"
                  numberOfLines={1}
                >
                  {item.name}
                </Text>

                <Text className="text-primary-main font-semibold mt-1">
                  Rp{Number(item.price).toLocaleString("id-ID")}
                </Text>

                <Text className="text-secondary-textsecondary text-[11px] mt-1">
                  Condition: {item.condition}
                </Text>
              </View>

              {/* Status Badge */}
              <View className="items-start">
                <Text
                  className={`px-3 py-1 rounded-full text-[10px] font-semibold ${
                    item.available
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {item.available ? "Available" : "Unavailable"}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}
