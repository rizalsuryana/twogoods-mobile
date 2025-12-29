import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { getCustomerTransactions } from "../../services/transaction.service";
import { SafeAreaView } from "react-native-safe-area-context";

const statusStyles: Record<
  string,
  { bg: string; text: string; label: string; icon: any }
> = {
  PENDING: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    label: "Pending",
    icon: "time-outline",
  },
  PAID: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    label: "Paid",
    icon: "cash-outline",
  },
  PACKING: {
    bg: "bg-sky-50",
    text: "text-sky-600",
    label: "Packing",
    icon: "cube-outline",
  },
  SHIPPED: {
    bg: "bg-indigo-50",
    text: "text-indigo-600",
    label: "Shipped",
    icon: "airplane-outline",
  },
  DELIVERING: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    label: "Delivering",
    icon: "bicycle-outline",
  },
  COMPLETED: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    label: "Completed",
    icon: "checkmark-circle-outline",
  },
  CANCELED: {
    bg: "bg-rose-50",
    text: "text-rose-600",
    label: "Canceled",
    icon: "close-circle-outline",
  },
  RETURNED: {
    bg: "bg-slate-50",
    text: "text-slate-600",
    label: "Returned",
    icon: "refresh-outline",
  },
};

export default function CustomerOrdersScreen() {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const load = async () => {
        try {
          setLoading(true);
          const data = await getCustomerTransactions();
          if (isActive) setOrders(Array.isArray(data) ? data : []);
        } catch (err) {
          console.error("LOAD ERROR:", err);
        } finally {
          if (isActive) setLoading(false);
        }
      };
      load();
      return () => {
        isActive = false;
      };
    }, [])
  );

  const renderItem = ({ item }: { item: any }) => {
    const statusStyle = statusStyles[item.status] || statusStyles.PENDING;
    const firstItem = item.items?.[0];
    const otherItemsCount = (item.items?.length || 1) - 1;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("CustomerOrderDetail", { transactionId: item.id })
        }
        className="bg-white rounded-3xl p-4 mb-4 border border-slate-100 mx-1 shadow-sm"
        style={{ elevation: 2 }}
      >
        {/* Card Header */}
        <View className="flex-row justify-between items-center mb-4 pb-3 border-b border-slate-50">
          <View className="flex-row items-center">
            <View className="bg-slate-100 p-1.5 rounded-lg mr-2">
              <Ionicons name="receipt" size={12} color="#64748b" />
            </View>
            <Text className="text-[10px] font-bold text-slate-400 tracking-widest">
              {String(item.orderId || item.id)
                .toUpperCase()
                .substring(0, 10)}
            </Text>
          </View>
          <View className={`px-3 py-1 rounded-full ${statusStyle.bg}`}>
            <Text
              className={`text-[10px] font-black uppercase ${statusStyle.text}`}
            >
              {statusStyle.label}
            </Text>
          </View>
        </View>

        {/* Card Body */}
        <View className="flex-row">
          <View className="w-20 h-20 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100">
            {firstItem?.productImage ? (
              <Image
                source={{ uri: firstItem.productImage }}
                className="w-full h-full"
              />
            ) : (
              <View className="flex-1 items-center justify-center">
                <Ionicons name="image-outline" size={24} color="#cbd5e1" />
              </View>
            )}
          </View>

          <View className="flex-1 ml-4 justify-between">
            <View>
              <Text
                className="text-sm font-bold text-slate-800"
                numberOfLines={1}
              >
                {firstItem?.productName || "Untitled Product"}
              </Text>
              <Text className="text-[11px] text-slate-400 mt-1">
                {otherItemsCount > 0
                  ? `+${otherItemsCount} other items`
                  : "1 Item"}
              </Text>
            </View>

            <View className="flex-row justify-between items-end">
              <View>
                <Text className="text-[10px] text-slate-400 mb-0.5">
                  Total Amount
                </Text>
                <Text className="text-base font-black text-indigo-600">
                  ${item.totalPrice?.toLocaleString() || "0"}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center bg-white justify-between">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-white rounded-xl items-center justify-center border border-slate-100"
        >
          <Ionicons name="arrow-back" size={22} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-black text-slate-800">My Orders</Text>
        <View className="w-10" />
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : orders.length === 0 ? (
        <View className="flex-1 items-center justify-center px-10">
          <View className="bg-white p-8 rounded-full mb-6 shadow-sm">
            <Ionicons name="bag-remove-outline" size={64} color="#e2e8f0" />
          </View>
          <Text className="text-xl font-bold text-slate-800">
            No orders yet
          </Text>
          <Text className="text-slate-400 text-center mt-2 leading-5">
            Looks like you haven't made any transactions yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
