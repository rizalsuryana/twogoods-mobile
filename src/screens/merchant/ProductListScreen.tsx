import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
  TextInput,
  Modal,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../../store/hooks";
import { getMerchantProducts } from "../../services/merchantProduct.service";
import { SafeAreaView } from "react-native-safe-area-context";

const CATEGORIES = [
  "ALL",
  "Baby",
  "Child",
  "Unisex",
  "Men",
  "Women",
  "Shirt",
  "Pants",
  "Accessory",
];

const AVAILABILITY_OPTIONS = [
  { label: "ALL STATUS", value: "ALL" },
  { label: "AVAILABLE", value: "true" },
  { label: "SOLD OUT", value: "false" },
];

export default function ProductListScreen() {
  const navigation: any = useNavigation();
  const me = useAppSelector((state) => state.auth.me);
  const merchantId = me?.merchantProfile?.id ?? 0;

  const [products, setProducts] = useState<any[]>([]);
  const [paging, setPaging] = useState<any>(null);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedAvailability, setSelectedAvailability] = useState("ALL");

  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [availabilityModalVisible, setAvailabilityModalVisible] =
    useState(false);

  const [refreshing, setRefreshing] = useState(false);

  const loadProducts = async () => {
    try {
      const res = await getMerchantProducts({
        merchantId,
        page,
        size: 8,
        search,
        category: selectedCategory === "ALL" ? "" : selectedCategory,
        // filter dari be
        available: selectedAvailability === "ALL" ? "" : selectedAvailability,
      });

      setProducts(res.data);
      setPaging(res.paging);
    } catch (err) {
      console.log("Error loading products:", err);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  useEffect(() => {
    if (merchantId) loadProducts();
  }, [merchantId, page, selectedCategory, selectedAvailability]);

  useEffect(() => {
    const delay = setTimeout(() => {
      setPage(0);
      loadProducts();
    }, 400);
    return () => clearTimeout(delay);
  }, [search]);

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain px-5 pt-5">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <View>
          <Text className="text-3xl font-bold text-primary-main tracking-tight">
            Products
          </Text>
          <Text className="text-gray-500 text-xs mt-1">
            Manage your inventory
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate("AddProduct")}
          className="bg-primary-main p-3 rounded-2xl shadow-sm shadow-primary-main/40"
        >
          <Ionicons name="add-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="flex-row items-center bg-white border border-gray-100 rounded-2xl px-4 py-3.5 mb-4 shadow-sm shadow-gray-200/50">
        <Ionicons
          name="search-outline"
          size={18}
          color="#94A3B8"
          className="mr-2"
        />
        <TextInput
          placeholder="Search products..."
          value={search}
          onChangeText={setSearch}
          className="flex-1 text-primary-main font-medium"
          placeholderTextColor="#94A3B8"
        />
      </View>

      {/* Double Filter Row */}
      <View className="flex-row mb-4 justify-between">
        <TouchableOpacity
          onPress={() => setCategoryModalVisible(true)}
          className="flex-1 flex-row items-center justify-between bg-white border border-gray-100 rounded-2xl px-4 py-3 mr-2 shadow-sm shadow-gray-200/50"
        >
          <Text
            className="text-primary-main font-bold text-[12px]"
            numberOfLines={1}
          >
            {selectedCategory}
          </Text>
          <Ionicons name="chevron-down-outline" size={14} color="#6B7280" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setAvailabilityModalVisible(true)}
          className="flex-1 flex-row items-center justify-between bg-white border border-gray-100 rounded-2xl px-4 py-3 ml-2 shadow-sm shadow-gray-200/50"
        >
          <Text
            className="text-primary-main font-bold text-[12px]"
            numberOfLines={1}
          >
            {selectedAvailability === "ALL"
              ? "ALL STATUS"
              : selectedAvailability === "true"
              ? "AVAILABLE"
              : "SOLD OUT"}
          </Text>
          <Ionicons name="filter-outline" size={14} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Modal Category */}
      <Modal visible={categoryModalVisible} transparent animationType="fade">
        <TouchableOpacity
          className="flex-1 bg-black/40 justify-center px-8"
          activeOpacity={1}
          onPress={() => setCategoryModalVisible(false)}
        >
          <View className="bg-white rounded-3xl p-5 shadow-xl">
            <Text className="text-lg font-bold text-primary-main mb-4 px-2">
              Filter Category
            </Text>
            <ScrollView style={{ maxHeight: 300 }}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => {
                    setSelectedCategory(cat);
                    setCategoryModalVisible(false);
                    setPage(0);
                  }}
                  className={`flex-row items-center px-4 py-3.5 rounded-xl mb-1.5 ${
                    selectedCategory === cat ? "bg-primary-main" : "bg-gray-50"
                  }`}
                >
                  <Text
                    className={`text-sm font-bold ${
                      selectedCategory === cat ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Modal Availability */}
      <Modal
        visible={availabilityModalVisible}
        transparent
        animationType="fade"
      >
        <TouchableOpacity
          className="flex-1 bg-black/40 justify-center px-8"
          activeOpacity={1}
          onPress={() => setAvailabilityModalVisible(false)}
        >
          <View className="bg-white rounded-3xl p-5 shadow-xl">
            <Text className="text-lg font-bold text-primary-main mb-4 px-2">
              Filter Stock
            </Text>
            {AVAILABILITY_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => {
                  setSelectedAvailability(opt.value);
                  setAvailabilityModalVisible(false);
                  setPage(0);
                }}
                className={`flex-row items-center px-4 py-3.5 rounded-xl mb-1.5 ${
                  selectedAvailability === opt.value
                    ? "bg-primary-main"
                    : "bg-gray-50"
                }`}
              >
                <Text
                  className={`text-sm font-bold ${
                    selectedAvailability === opt.value
                      ? "text-white"
                      : "text-gray-700"
                  }`}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Product List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("EditProduct", { id: item.id })}
            className="bg-white rounded-[24px] p-4 flex-row items-start shadow-sm shadow-gray-200/50 mb-4 border border-gray-50"
          >
            <Image
              source={{
                uri:
                  item.images?.[0]?.imageUrl ??
                  "https://via.placeholder.com/150?text=No+Image",
              }}
              className="w-20 h-20 rounded-2xl bg-gray-100 mr-4"
            />
            <View className="flex-1">
              <View className="flex-row justify-between items-start mb-1">
                <Text
                  className="text-base font-bold text-primary-main flex-1 mr-2"
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <View
                  className={`px-2 py-0.5 rounded-md ${
                    item.available ? "bg-green-100" : "bg-red-100"
                  }`}
                >
                  <Text
                    className={`text-[9px] font-bold uppercase ${
                      item.available ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {item.available ? "AVAILABLE" : "SOLD OUT"}
                  </Text>
                </View>
              </View>
              <Text className="text-gray-400 text-[11px] font-medium">
                {item.categories?.join(", ")}
              </Text>
              <Text className="text-primary-main font-black text-lg mt-1">
                Rp{Number(item.price).toLocaleString("id-ID")}
              </Text>
              <View className="flex-row items-center mt-2">
                <View className="bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                  <Text className="text-gray-500 text-[10px] font-bold uppercase">
                    {item.condition}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Pagination */}
      {paging && (
        <View className="py-4">
          <View className="flex-row justify-between items-center bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
            <TouchableOpacity
              disabled={!paging.hasPrevious}
              onPress={() => setPage(page - 1)}
              className={`w-10 h-10 items-center justify-center rounded-xl ${
                paging.hasPrevious ? "bg-primary-main" : "bg-gray-100"
              }`}
            >
              <Ionicons
                name="chevron-back"
                size={20}
                color={paging.hasPrevious ? "white" : "#94A3B8"}
              />
            </TouchableOpacity>
            <Text className="text-primary-main font-bold text-sm">
              Page {paging.page + 1}{" "}
              <Text className="text-gray-400 font-medium">
                / {paging.totalPages}
              </Text>
            </Text>
            <TouchableOpacity
              disabled={!paging.hasNext}
              onPress={() => setPage(page + 1)}
              className={`w-10 h-10 items-center justify-center rounded-xl ${
                paging.hasNext ? "bg-primary-main" : "bg-gray-100"
              }`}
            >
              <Ionicons
                name="chevron-forward"
                size={20}
                color={paging.hasNext ? "white" : "#94A3B8"}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
