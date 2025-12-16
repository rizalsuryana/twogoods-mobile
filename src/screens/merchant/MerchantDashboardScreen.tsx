import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  RefreshControl,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMerchantOrders } from "../../services/merchantOrder.service";
import { TransactionResponse } from "../../types/transaction";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useAppDispatch } from "../../store/hooks";
import { clearApiToken } from "../../services/api";
import { setLogout } from "../../store/slice/authSlice";

export default function MerchantDashboardScreen() {
  const navigation: any = useNavigation();
  const dispatch = useAppDispatch();

  const [orders, setOrders] = useState<TransactionResponse[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = async () => {
    try {
      const data = await getMerchantOrders();
      setOrders(data);
    } catch (err) {
      console.log("Error loading orders:", err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Sort orders by newest first
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Grouping sesuai enum backend
  const pending = sortedOrders.filter((o) => o.status === "PENDING");

  const inProgress = sortedOrders.filter((o) =>
    ["PAID", "PACKING", "SHIPPED", "DELIVERING"].includes(o.status)
  );

  const completed = sortedOrders.filter((o) => o.status === "COMPLETED");

  const canceled = sortedOrders.filter((o) =>
    ["CANCELED", "RETURNED"].includes(o.status)
  );

  // Recent orders (2 terbaru)
  const recent = sortedOrders.slice(0, 3);

  // Background card untuk request
  const getRequestBackground = (order: TransactionResponse) => {
    if (order.customerCancelRequest) return "bg-red-50";
    if (order.customerReturnRequest) return "bg-yellow-50";
    return "bg-white";
  };

  // Badge premium untuk request
  const getRequestBadge = (order: TransactionResponse) => {
    if (order.customerCancelRequest) {
      return (
        <View className="flex-row items-center mt-2 bg-red-50 px-3 py-1 rounded-lg border border-red-200">
          <Ionicons name="alert-circle-outline" size={14} color="#b91c1c" />
          <Text className="text-red-700 text-xs font-semibold ml-2">
            Waiting Cancel Confirmation
          </Text>
        </View>
      );
    }

    if (order.customerReturnRequest) {
      return (
        <View className="flex-row items-center mt-2 bg-yellow-50 px-3 py-1 rounded-lg border border-yellow-200">
          <Ionicons name="refresh-circle-outline" size={14} color="#b45309" />
          <Text className="text-yellow-700 text-xs font-semibold ml-2">
            Waiting Return Confirmation
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <ScrollView
      className="flex-1 bg-primary-bgmain px-5 pt-5"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View className="flex-row mt-10 items-center mb-6">
        <Ionicons name="storefront-outline" size={28} color="#6C63FF" />
        <Text className="text-3xl font-bold text-primary-main ml-2">
          Dashboard
        </Text>
      </View>

      {/* Status Summary */}
      <View className="flex-row flex-wrap justify-between mb-6">
        {/* Pending */}
        <View className="w-[48%] bg-white rounded-2xl p-4 mb-3 items-center shadow-sm">
          <View className="flex-row items-center gap-1">
            <Ionicons name="time-outline" size={20} color="#6C63FF" />
            <Text className="text-secondary-textsecondary text-[10px]">
              Pending
            </Text>
          </View>
          <Text className="text-3xl font-bold text-primary-main mt-2">
            {pending.length}
          </Text>
        </View>

        {/* In Progress */}
        <View className="w-[48%] bg-white rounded-2xl p-4 mb-3 items-center shadow-sm">
          <View className="flex-row items-center gap-1">
            <Ionicons name="cube-outline" size={20} color="#FACC15" />
            <Text className="text-secondary-textsecondary text-[10px]">
              In Progress
            </Text>
          </View>
          <Text className="text-3xl font-bold text-yellow-500 mt-2">
            {inProgress.length}
          </Text>
        </View>

        {/* Completed */}
        <View className="w-[48%] bg-white rounded-2xl p-4 mb-3 items-center shadow-sm">
          <View className="flex-row items-center gap-1">
            <Ionicons name="checkmark-done-outline" size={20} color="#22C55E" />
            <Text className="text-secondary-textsecondary text-[10px]">
              Completed
            </Text>
          </View>
          <Text className="text-3xl font-bold text-green-600 mt-2">
            {completed.length}
          </Text>
        </View>

        {/* Canceled */}
        <View className="w-[48%] bg-white rounded-2xl p-4 mb-3 items-center shadow-sm">
          <View className="flex-row items-center gap-1">
            <Ionicons name="close-circle-outline" size={20} color="#EF4444" />
            <Text className="text-secondary-textsecondary text-[10px]">
              Canceled
            </Text>
          </View>
          <Text className="text-3xl font-bold text-red-500 mt-2">
            {canceled.length}
          </Text>
        </View>
      </View>

      {/* Recent Orders */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-xl font-bold text-primary-main">
          Recent Orders
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("Order")}>
          <Text className="text-primary-main font-semibold">See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={recent}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("OrderDetail", { id: item.id })}
            className={`${getRequestBackground(
              item
            )} rounded-2xl p-4 mb-3 shadow-sm`}
          >
            {/* Row utama */}
            <View className="flex-row justify-between items-start">
              {/* LEFT: Image + Info */}
              <View className="flex-row flex-1">
                {/* Thumbnail */}
                <Image
                  source={{
                    uri: item.items[0]?.productImage
                      ? item.items[0].productImage
                      : "https://via.placeholder.com/80",
                  }}
                  className="w-14 h-14 rounded-lg bg-gray-200 mr-3"
                />

                {/* Info produk */}
                <View className="flex-1">
                  <Text
                    className="text-base font-bold text-primary-main"
                    numberOfLines={1}
                  >
                    {item.items[0]?.productName}
                  </Text>

                  <Text className="text-primary-main font-semibold mt-1">
                    Rp {item.totalPrice.toLocaleString("id-ID")}
                  </Text>

                  <Text className="text-secondary-textsecondary text-[11px] mt-1">
                    {new Date(item.createdAt).toLocaleString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
              </View>

              {/* RIGHT: Status Badge */}
              <Text
                className={`px-3 py-1 rounded-full text-[10px] font-semibold ${
                  item.status === "COMPLETED"
                    ? "bg-green-100 text-green-700"
                    : item.status === "PENDING"
                    ? "bg-gray-100 text-gray-700"
                    : item.status === "CANCELED" || item.status === "RETURNED"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {item.status}
              </Text>
            </View>

            {/* Request Badge */}
            {getRequestBadge(item)}
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}
