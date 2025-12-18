import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  getCustomerOrderDetail,
  requestCancelOrder,
  confirmOrderReceived,
} from "../../services/transaction.service";

const statusStyles: Record<
  string,
  { bg: string; text: string; label: string; icon: any }
> = {
  PENDING: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    label: "Pending",
    icon: "time",
  },
  PAID: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    label: "Paid",
    icon: "card",
  },
  PACKING: {
    bg: "bg-sky-50",
    text: "text-sky-600",
    label: "Packing",
    icon: "cube",
  },
  SHIPPED: {
    bg: "bg-indigo-50",
    text: "text-indigo-600",
    label: "Shipped",
    icon: "airplane",
  },
  DELIVERING: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    label: "Delivering",
    icon: "bicycle",
  },
  COMPLETED: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    label: "Completed",
    icon: "checkmark-circle",
  },
  CANCELED: {
    bg: "bg-rose-50",
    text: "text-rose-600",
    label: "Canceled",
    icon: "close-circle",
  },
};

export default function CustomerOrderDetailScreen({ route, navigation }: any) {
  const { transactionId } = route.params;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const formatIDR = (amount: number) => {
    return `Rp ${amount?.toLocaleString("id-ID")}`;
  };

  const loadDetail = async () => {
    try {
      setLoading(true);
      const data = await getCustomerOrderDetail(transactionId);
      setOrder(data);
    } catch (err) {
      console.error("Error loading detail:", err);
      Alert.alert("Error", "Failed to load order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [transactionId]);

  const handleCancelRequest = () => {
    Alert.alert("Cancel Order", "Are you sure you want to cancel this order?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes, Cancel",
        style: "destructive",
        onPress: async () => {
          setActionLoading(true);
          try {
            await requestCancelOrder(transactionId);
            loadDetail();
          } catch (e) {
            Alert.alert("Failed", "Could not request cancellation");
          } finally {
            setActionLoading(false);
          }
        },
      },
    ]);
  };

  const handleConfirmReceived = async () => {
    setActionLoading(true);
    try {
      await confirmOrderReceived(transactionId);
      loadDetail();
    } catch (e) {
      Alert.alert("Error", "Failed to confirm receipt");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  if (!order) return null;

  const currentStatus = statusStyles[order.status] || statusStyles.PENDING;

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* HEADER */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-100 bg-white">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-slate-50 rounded-2xl items-center justify-center border border-slate-100"
        >
          <Ionicons name="chevron-back" size={20} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-black text-slate-800">Order Details</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-slate-50"
      >
        <View className="p-5">
          {/* STATUS BANNER */}
          <View
            className={`p-6 rounded-[32px] mb-5 flex-row items-center justify-between shadow-sm ${currentStatus.bg}`}
          >
            <View className="flex-1">
              <Text
                className={`text-[10px] font-black uppercase tracking-[2px] mb-1 ${currentStatus.text}`}
              >
                Current Status
              </Text>
              <Text className={`text-2xl font-black ${currentStatus.text}`}>
                {currentStatus.label}
              </Text>
            </View>
            <View className="bg-white/40 p-3 rounded-2xl">
              <Ionicons
                name={currentStatus.icon}
                size={28}
                color={
                  currentStatus.text.replace("text-", "") === "text-amber-600"
                    ? "#d97706"
                    : "#4f46e5"
                }
                className={currentStatus.text}
              />
            </View>
          </View>

          {/* ORDER INFO CARD */}
          <View className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mb-5">
            <View className="flex-row justify-between mb-5">
              <View>
                <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Order ID
                </Text>
                <Text className="text-sm font-black text-slate-900 tracking-tight">
                  #{String(order.orderId || order.id).toUpperCase()}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Date
                </Text>
                <Text className="text-xs font-bold text-slate-700">
                  {new Date(order.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </Text>
              </View>
            </View>

            {/* MERCHANT INFO */}
            <View className="pt-4 border-t border-slate-50 flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-indigo-50 items-center justify-center mr-3 border border-indigo-100">
                <Ionicons name="storefront" size={20} color="#4f46e5" />
              </View>
              <View>
                <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  Sold by
                </Text>
                <Text className="text-sm font-black text-slate-800">
                  {order.merchant?.storeName || "Official Store"}
                </Text>
              </View>
            </View>
          </View>

          {/* ITEMS LIST */}
          <View className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mb-5">
            <Text className="text-[10px] font-bold text-slate-400 tracking-[1px] uppercase mb-4">
              Items Purchased
            </Text>
            {order.items.map((item: any, index: number) => (
              <View
                key={index}
                className={`flex-row py-4 ${
                  index !== 0 ? "border-t border-slate-50" : ""
                }`}
              >
                <View className="shadow-sm">
                  <Image
                    source={{ uri: item.productImage }}
                    className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100"
                    resizeMode="cover"
                  />
                </View>
                <View className="flex-1 ml-4 justify-between py-1">
                  <View>
                    <Text
                      className="text-sm font-bold text-slate-800 leading-5"
                      numberOfLines={2}
                    >
                      {item.productName}
                    </Text>
                    <Text className="text-xs font-medium text-slate-400 mt-1">
                      {item.quantity} x {formatIDR(item.price)}
                    </Text>
                  </View>
                  <Text className="text-sm font-black text-slate-900">
                    {formatIDR(item.price * item.quantity)}
                  </Text>
                </View>
              </View>
            ))}

            {/* PAYMENT SUMMARY */}
            <View className="mt-4 pt-4 border-t border-slate-100 space-y-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-slate-500 font-medium">Subtotal</Text>
                <Text className="text-slate-800 font-bold">
                  {formatIDR(order.totalPrice)}
                </Text>
              </View>
              <View className="flex-row justify-between items-center pt-2">
                <Text className="text-slate-800 font-black text-base">
                  Total Bill
                </Text>
                <Text className="text-xl font-black text-indigo-600">
                  {formatIDR(order.totalPrice)}
                </Text>
              </View>
            </View>
          </View>

          {/* SHIPPING ADDRESS */}
          <View className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mb-5">
            <View className="flex-row items-center mb-4">
              <View className="w-8 h-8 rounded-full bg-emerald-50 items-center justify-center mr-3">
                <Ionicons name="location" size={16} color="#10b981" />
              </View>
              <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-[1px]">
                Shipping Address
              </Text>
            </View>
            <Text className="text-sm font-black text-slate-800 mb-1">
              {order.customer?.fullName}
            </Text>
            <Text className="text-xs text-slate-500 leading-5 font-medium">
              {order.customer?.location || "No address provided"}
            </Text>
          </View>

          {/* ALERT FOR REQUESTS */}
          {order.customerCancelRequest && (
            <View className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex-row items-center mb-8">
              <Ionicons name="alert-circle" size={24} color="#e11d48" />
              <View className="ml-3 flex-1">
                <Text className="text-rose-700 font-black text-xs">
                  Cancellation Processing
                </Text>
                <Text className="text-rose-600 text-[10px] font-medium mt-0.5">
                  We are reviewing your request.
                </Text>
              </View>
            </View>
          )}

          {/* ACTION BUTTONS */}
          <View className="mb-12">
            {actionLoading ? (
              <ActivityIndicator color="#4f46e5" className="py-4" />
            ) : (
              <>
                {(order.status === "SHIPPED" ||
                  order.status === "DELIVERING") && (
                  <TouchableOpacity
                    onPress={handleConfirmReceived}
                    className="bg-indigo-600 py-5 rounded-[20px] shadow-lg shadow-indigo-200 flex-row justify-center items-center mb-4"
                  >
                    <Ionicons
                      name="checkmark-done-circle"
                      size={22}
                      color="white"
                    />
                    <Text className="text-white font-black ml-2 text-base">
                      Confirm Received
                    </Text>
                  </TouchableOpacity>
                )}

                {(order.status === "PENDING" || order.status === "PAID") &&
                  !order.customerCancelRequest && (
                    <TouchableOpacity
                      onPress={handleCancelRequest}
                      className="bg-white border-2 border-rose-50 py-5 rounded-[20px]"
                    >
                      <Text className="text-rose-500 text-center font-black">
                        Cancel This Order
                      </Text>
                    </TouchableOpacity>
                  )}
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
