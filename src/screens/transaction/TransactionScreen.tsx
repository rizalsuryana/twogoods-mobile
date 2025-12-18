import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { getCustomerTransactions } from "../../services/transaction.service";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const ACTIVE_STATUSES = ["PENDING", "PAID", "PACKING", "SHIPPED", "DELIVERING"];

const statusColors: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  PENDING: { bg: "bg-amber-50", text: "text-amber-600", label: "Pending" },
  PAID: { bg: "bg-blue-50", text: "text-blue-600", label: "Paid" },
  PACKING: { bg: "bg-sky-50", text: "text-sky-600", label: "Packing" },
  SHIPPED: { bg: "bg-indigo-50", text: "text-indigo-600", label: "Shipped" },
  DELIVERING: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    label: "Delivering",
  },
};

export default function TransactionScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);

  const loadOrders = async () => {
    try {
      const data = await getCustomerTransactions();
      const filtered = data.filter((t: any) =>
        ACTIVE_STATUSES.includes(t.status)
      );
      setOrders(filtered);
    } catch (err) {
      console.error("HISTORY LOAD ERROR:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const renderItem = ({ item }: any) => {
    const firstItem = item.items?.[0];
    const statusInfo = statusColors[item.status] || statusColors.PENDING;
    const otherItemsCount = (item.items?.length || 1) - 1;

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("CustomerOrderDetail", {
            transactionId: item.id,
          })
        }
        className="bg-white p-4 rounded-[24px] mb-4 flex-row border border-slate-100 shadow-sm mx-1"
        style={{ elevation: 2 }}
      >
        {/* Thumbnail Image */}
        <View className="w-20 h-20 rounded-2xl bg-slate-50 overflow-hidden mr-4 border border-slate-50">
          {firstItem?.productImage ? (
            <Image
              source={{ uri: firstItem.productImage }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="bag-handle-outline" size={28} color="#cbd5e1" />
            </View>
          )}
        </View>

        {/* Info Content */}
        <View className="flex-1 justify-between">
          <View>
            <View className="flex-row justify-between items-start mb-1">
              <Text
                className="text-sm font-black text-slate-800 flex-1 mr-2"
                numberOfLines={1}
              >
                {firstItem?.productName || "Untitled Order"}
              </Text>
              <View className={`${statusInfo.bg} px-2 py-1 rounded-lg`}>
                <Text
                  className={`${statusInfo.text} text-[10px] font-black uppercase tracking-tighter`}
                >
                  {statusInfo.label}
                </Text>
              </View>
            </View>

            <Text className="text-[10px] font-medium text-slate-400">
              {otherItemsCount > 0 ? `+${otherItemsCount} other items • ` : ""}
              {new Date(item.createdAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </Text>
          </View>

          <View className="flex-row justify-between items-end mt-2">
            <View>
              <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
                Total Amount
              </Text>
              <Text className="text-base font-black text-indigo-600">
                Rp {item.totalPrice?.toLocaleString("id-ID")}
              </Text>
            </View>
            <View className="bg-slate-50 p-1 rounded-full">
              <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header Section */}
      <View className="px-6 pt-2 pb-4">
        <Text className="text-2xl font-black text-slate-800">
          Active Orders
        </Text>
        <Text className="text-slate-400 text-xs font-medium">
          Track your ongoing transactions
        </Text>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text className="mt-4 text-slate-400 font-bold tracking-widest">
            Loading...
          </Text>
        </View>
      ) : orders.length === 0 ? (
        <View className="flex-1 justify-center items-center px-10">
          <View className="bg-white p-8 rounded-full shadow-sm mb-6">
            <Ionicons name="rocket-outline" size={60} color="#e2e8f0" />
          </View>
          <Text className="text-lg font-black text-slate-800">
            All caught up!
          </Text>
          <Text className="mt-2 text-slate-400 text-center leading-5 font-medium">
            You don't have any active orders right now. Let's find something
            special for you!
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            className="mt-8 bg-indigo-600 px-8 py-3 rounded-2xl"
          >
            <Text className="text-white font-black">Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#4F46E5"]}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}
