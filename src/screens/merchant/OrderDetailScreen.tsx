import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  getOrderDetail,
  merchantConfirmCancel,
  merchantRejectCancel,
  merchantConfirmReturn,
  merchantRejectReturn,
  updateOrderStatus,
} from "../../services/merchantOrderDetail.service";
import { OrderStatus } from "../../types/transaction";

export default function OrderDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadDetail = async () => {
    try {
      const data = await getOrderDetail(id);
      setOrder(data);
    } catch (err) {
      console.log("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, []);

  const handleAction = async (fn: any) => {
    setActionLoading(true);
    try {
      await fn(id);
      await loadDetail();
    } catch (err) {
      console.log(err);
    } finally {
      setActionLoading(false);
    }
  };

  const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
    PAID: "PACKING",
    PACKING: "SHIPPED",
    SHIPPED: "DELIVERING",
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "PAID":
        return { bg: "bg-emerald-100", text: "text-emerald-700" };
      case "PACKING":
        return { bg: "bg-blue-100", text: "text-blue-700" };
      case "SHIPPED":
        return { bg: "bg-indigo-100", text: "text-indigo-700" };
      case "COMPLETED":
        return { bg: "bg-green-100", text: "text-green-700" };
      default:
        return { bg: "bg-slate-100", text: "text-slate-700" };
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-primary-bgmain">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  const statusStyle = getStatusStyle(order.status);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* HEADER */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-100">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-slate-50 rounded-full items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900">Order Detail</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-slate-50"
      >
        <View className="p-5">
          {/* ORDER ID & DATE */}
          <View className="flex-row justify-between items-center mb-5">
            <View>
              <Text className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                Order ID
              </Text>
              <Text className="text-sm font-bold text-slate-900">
                #ORD-{id.toString().padStart(6, "0")}
              </Text>
            </View>
            <View className={`px-4 py-1.5 rounded-full ${statusStyle.bg}`}>
              <Text className={`text-[11px] font-bold ${statusStyle.text}`}>
                {order.status}
              </Text>
            </View>
          </View>

          {/* CUSTOMER CARD */}
          <View className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 mb-5">
            <Text className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4">
              Customer Information
            </Text>
            <View className="flex-row items-center mb-5">
              <View className="w-14 h-14 rounded-2xl bg-indigo-50 items-center justify-center overflow-hidden mr-4">
                {order.customer.profilePicture ? (
                  <Image
                    source={{ uri: order.customer.profilePicture }}
                    className="w-full h-full"
                  />
                ) : (
                  <Ionicons name="person" size={28} color="#4f46e5" />
                )}
              </View>
              <View>
                <Text className="text-base font-bold text-slate-900">
                  {order.customer.fullName}
                </Text>
                <Text className="text-xs text-slate-500">
                  {order.customer.email}
                </Text>
              </View>
            </View>

            <View className="flex-row border-t border-slate-50 pt-4">
              <View className="flex-1">
                <View className="flex-row items-center mb-1">
                  <Ionicons name="call-outline" size={14} color="#64748b" />
                  <Text className="text-[11px] font-bold text-slate-400 ml-1">
                    PHONE
                  </Text>
                </View>
                <Text className="text-xs font-semibold text-slate-700">
                  {order.customer.phoneNumber || "-"}
                </Text>
              </View>
              <View className="flex-1 ml-2">
                <View className="flex-row items-center mb-1">
                  <Ionicons name="location-outline" size={14} color="#64748b" />
                  <Text className="text-[11px] font-bold text-slate-400 ml-1">
                    LOCATION
                  </Text>
                </View>
                <Text
                  className="text-xs font-semibold text-slate-700"
                  numberOfLines={2}
                >
                  {order.customer.location || "-"}
                </Text>
              </View>
            </View>
          </View>

          {/* PRODUCT CARD */}
          <View className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 mb-5">
            <Text className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4">
              Product Details
            </Text>

            <View className="flex-row">
              {order.items[0]?.productImage && (
                <Image
                  source={{ uri: order.items[0].productImage }}
                  className="w-20 h-20 rounded-2xl mr-4"
                  resizeMode="cover"
                />
              )}
              <View className="flex-1 justify-center">
                <Text
                  className="text-base font-bold text-slate-900 mb-1"
                  numberOfLines={2}
                >
                  {order.items[0]?.productName}
                </Text>
                <Text className="text-primary-main font-black text-lg">
                  Rp {order.totalPrice.toLocaleString("id-ID")}
                </Text>
              </View>
            </View>

            <View className="mt-4 pt-4 border-t border-slate-50 flex-row justify-between">
              <Text className="text-slate-500 text-xs">Order Date</Text>
              <Text className="text-slate-900 font-semibold text-xs">
                {new Date(order.createdAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Text>
            </View>
          </View>

          {/* REQUEST ALERTS */}
          {order.customerCancelRequest && (
            <View className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex-row items-center mb-5">
              <View className="bg-rose-500 p-2 rounded-full">
                <Ionicons name="alert-circle" size={18} color="white" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-rose-700 font-bold text-sm">
                  Cancel Requested
                </Text>
                <Text className="text-rose-600 text-[11px]">
                  Customer wants to cancel this order
                </Text>
              </View>
            </View>
          )}

          {order.customerReturnRequest && (
            <View className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex-row items-center mb-5">
              <View className="bg-amber-500 p-2 rounded-full">
                <Ionicons name="refresh" size={18} color="white" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-amber-700 font-bold text-sm">
                  Return Requested
                </Text>
                <Text className="text-amber-600 text-[11px]">
                  Customer wants to return this order
                </Text>
              </View>
            </View>
          )}

          {/* ACTION BUTTONS */}
          <View className="mt-2 mb-10">
            {actionLoading ? (
              <ActivityIndicator color="#4f46e5" className="py-4" />
            ) : (
              <>
                {/* Cancel Approval */}
                {order.customerCancelRequest && (
                  <View className="space-y-3">
                    <TouchableOpacity
                      onPress={() => handleAction(merchantConfirmCancel)}
                      className="bg-rose-600 py-4 rounded-2xl shadow-sm shadow-rose-200"
                    >
                      <Text className="text-white text-center font-bold">
                        Approve Cancellation
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleAction(merchantRejectCancel)}
                      className="bg-white border border-slate-200 py-4 rounded-2xl mt-3"
                    >
                      <Text className="text-slate-600 text-center font-bold">
                        Reject Request
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Return Approval */}
                {order.customerReturnRequest && (
                  <View className="space-y-3">
                    <TouchableOpacity
                      onPress={() => handleAction(merchantConfirmReturn)}
                      className="bg-amber-500 py-4 rounded-2xl shadow-sm shadow-amber-200"
                    >
                      <Text className="text-white text-center font-bold">
                        Approve Return
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleAction(merchantRejectReturn)}
                      className="bg-white border border-slate-200 py-4 rounded-2xl mt-3"
                    >
                      <Text className="text-slate-600 text-center font-bold">
                        Reject Request
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Normal Status Update */}
                {!order.customerCancelRequest &&
                  !order.customerReturnRequest &&
                  nextStatus[order.status as OrderStatus] && (
                    <TouchableOpacity
                      onPress={() =>
                        handleAction(() =>
                          updateOrderStatus(
                            id,
                            nextStatus[order.status as OrderStatus]!
                          )
                        )
                      }
                      className="bg-indigo-600 py-4 rounded-2xl shadow-md shadow-indigo-200 flex-row justify-center items-center"
                    >
                      <Ionicons name="flash-outline" size={18} color="white" />
                      <Text className="text-white text-center font-bold ml-2">
                        Set Status to {nextStatus[order.status as OrderStatus]}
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
