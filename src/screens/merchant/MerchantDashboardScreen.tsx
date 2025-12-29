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
import { SafeAreaView } from "react-native-safe-area-context";

// Helper untuk warna status (disamakan dengan Order List)
const getStatusBadge = (status: string) => {
  switch (status) {
    case "COMPLETED":
      return {
        bg: "bg-emerald-50",
        text: "text-emerald-700",
        border: "border-emerald-100",
      };
    case "PENDING":
      return {
        bg: "bg-slate-50",
        text: "text-slate-600",
        border: "border-slate-100",
      };
    case "CANCELED":
    case "RETURNED":
      return {
        bg: "bg-rose-50",
        text: "text-rose-700",
        border: "border-rose-100",
      };
    default:
      return {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-100",
      };
  }
};

export default function MerchantDashboardScreen() {
  const navigation: any = useNavigation();
  const [orders, setOrders] = useState<TransactionResponse[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = async () => {
    try {
      const res = await getMerchantOrders({
        page: 0,
        size: 50,
        search: "",
        status: "",
      });
      setOrders(res.data);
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

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const pending = sortedOrders.filter((o) => o.status === "PENDING");
  const inProgress = sortedOrders.filter((o) =>
    ["PAID", "PACKING", "SHIPPED", "DELIVERING"].includes(o.status)
  );
  const completed = sortedOrders.filter((o) => o.status === "COMPLETED");
  const canceled = sortedOrders.filter((o) =>
    ["CANCELED", "RETURNED"].includes(o.status)
  );

  const recent = sortedOrders.slice(0, 3);

  const StatCard = ({ title, count, icon, color, bgColor }: any) => (
    <View
      className={`w-[48%] ${bgColor} rounded-[24px] p-5 mb-4 border border-black/5 shadow-sm`}
    >
      <View className="p-2 w-10 h-10 rounded-xl bg-white/60 items-center justify-center mb-2">
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text className="text-gray-500 text-[11px] font-bold uppercase tracking-wider">
        {title}
      </Text>
      <Text className="text-3xl font-black mt-1" style={{ color: color }}>
        {count}
      </Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain">
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="px-5 pt-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-black text-primary-main tracking-tight">
            Dashboard
          </Text>
          <Text className="text-gray-400 font-medium text-xs">
            Merchant Panel
          </Text>
        </View>

        {/* Grid Statistik */}
        <View className="flex-row flex-wrap justify-between mb-2">
          <StatCard
            title="Pending"
            count={pending.length}
            icon="time"
            color="#6366F1"
            bgColor="bg-indigo-50"
          />
          <StatCard
            title="Processing"
            count={inProgress.length}
            icon="cube"
            color="#F59E0B"
            bgColor="bg-amber-50"
          />
          <StatCard
            title="Completed"
            count={completed.length}
            icon="checkmark-done"
            color="#10B981"
            bgColor="bg-emerald-50"
          />
          <StatCard
            title="Canceled"
            count={canceled.length}
            icon="close-circle"
            color="#EF4444"
            bgColor="bg-rose-50"
          />
        </View>

        {/* Label Recent Activity */}
        <View className="flex-row justify-between items-center mb-5 mt-4">
          <View>
            <Text className="text-xl font-bold text-primary-main">
              Recent Activity
            </Text>
            <Text className="text-gray-400 text-xs">
              Your latest transactions
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate("Order")}
            className="bg-indigo-50 px-4 py-2 rounded-full"
          >
            <Text className="text-primary-main font-bold text-xs">See All</Text>
          </TouchableOpacity>
        </View>

        {/* List Pesanan Terbaru - Item disamakan dengan Order List */}
        <View className="mb-10">
          {recent.map((item) => {
            const badge = getStatusBadge(item.status);
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() =>
                  navigation.navigate("OrderDetail", { id: item.id })
                }
                className="bg-white rounded-[24px] p-4 mb-4 border border-slate-50 shadow-sm shadow-slate-200/40"
              >
                <View className="flex-row items-center">
                  <Image
                    source={{
                      uri:
                        item.items[0]?.productImage ||
                        "https://via.placeholder.com/150",
                    }}
                    className="w-16 h-16 rounded-[18px] bg-slate-100"
                  />

                  <View className="flex-1 ml-4">
                    <View className="flex-row justify-between items-start mb-1">
                      {/* Nama Produk */}
                      <Text
                        className="text-base font-bold text-slate-800 flex-1 mr-2"
                        numberOfLines={1}
                      >
                        {item.items[0]?.productName || "Multiple Items"}
                      </Text>
                      {/* Status Badge */}
                      <View
                        className={`${badge.bg} ${badge.border} border px-2 py-0.5 rounded-lg`}
                      >
                        <Text
                          className={`text-[9px] font-black uppercase ${badge.text}`}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>

                    {/* Harga */}
                    <Text className="text-primary-main font-black text-lg">
                      Rp{item.totalPrice.toLocaleString("id-ID")}
                    </Text>

                    {/* Waktu */}
                    <View className="flex-row items-center mt-1">
                      <Ionicons name="time-outline" size={12} color="#94A3B8" />
                      <Text className="text-slate-400 text-[10px] ml-1 font-medium">
                        {new Date(item.createdAt).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Indikator Request (Alert) */}
                {(item.customerCancelRequest || item.customerReturnRequest) && (
                  <View className="mt-3 flex-row items-center p-3 bg-rose-50 border border-rose-100 rounded-[14px]">
                    <Ionicons name="alert-circle" size={14} color="#E11D48" />
                    <Text className="text-rose-600 text-[10px] font-bold ml-2 uppercase">
                      Action Required:{" "}
                      {item.customerCancelRequest ? "Cancel" : "Return"}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
