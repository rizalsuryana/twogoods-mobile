import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
} from "react-native";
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

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-primary-bgmain">
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-primary-bgmain px-5 pt-5">
      {/* Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
        <Ionicons name="arrow-back" size={26} color="#6C63FF" />
      </TouchableOpacity>

      <Text className="text-3xl font-bold text-primary-main mb-4">
        Order Detail
      </Text>

      {/* ================= CUSTOMER INFO ================= */}
      <View className="bg-white p-5 rounded-2xl shadow-sm mb-4 flex-row items-center">
        <View className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden mr-4">
          {order.customer.profilePicture ? (
            <Image
              source={{ uri: order.customer.profilePicture }}
              className="w-full h-full"
            />
          ) : (
            <Ionicons
              name="person-circle-outline"
              size={50}
              color="#94A3B8"
              style={{ alignSelf: "center", marginTop: 5 }}
            />
          )}
        </View>

        <View className="flex-1">
          <Text className="text-lg font-bold text-primary-main">
            {order.customer.fullName}
          </Text>
          <Text className="text-gray-500 text-xs">{order.customer.email}</Text>
        </View>
      </View>

      {/* ================= PRODUCT INFO ================= */}
      <View className="bg-white p-5 rounded-2xl shadow-sm mb-4">
        <Text className="text-xl font-bold text-primary-main">
          {order.items[0]?.productName}
        </Text>

        {/* Product Image */}
        {order.items[0]?.productImage && (
          <Image
            source={{ uri: order.items[0].productImage }}
            className="w-full h-48 rounded-xl mt-3"
            resizeMode="cover"
          />
        )}

        <Text className="text-primary-main font-semibold mt-3">
          Rp {order.totalPrice.toLocaleString("id-ID")}
        </Text>

        <Text className="text-secondary-textsecondary text-xs mt-1">
          {new Date(order.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Text>

        {/* Status */}
        <View className="mt-3">
          <Text className="text-sm font-semibold text-primary-main">
            Status:
          </Text>
          <Text className="text-base font-bold mt-1">{order.status}</Text>
        </View>

        {/* Cancel Request Badge */}
        {order.customerCancelRequest && (
          <View className="mt-3 bg-red-50 border border-red-200 px-3 py-2 rounded-lg flex-row items-center">
            <Ionicons name="alert-circle-outline" size={16} color="#b91c1c" />
            <Text className="text-red-700 ml-2 font-semibold text-xs">
              Waiting Cancel Confirmation
            </Text>
          </View>
        )}

        {/* Return Request Badge */}
        {order.customerReturnRequest && (
          <View className="mt-3 bg-yellow-50 border border-yellow-200 px-3 py-2 rounded-lg flex-row items-center">
            <Ionicons name="refresh-circle-outline" size={16} color="#b45309" />
            <Text className="text-yellow-700 ml-2 font-semibold text-xs">
              Waiting Return Confirmation
            </Text>
          </View>
        )}
      </View>

      {/* ================= ACTION BUTTONS ================= */}
      <View className="mb-10">
        {actionLoading && (
          <ActivityIndicator size="large" color="#6C63FF" className="mb-4" />
        )}

        {/* Cancel Request */}
        {order.customerCancelRequest && (
          <View>
            <TouchableOpacity
              onPress={() => handleAction(merchantConfirmCancel)}
              className="bg-red-600 py-3 rounded-xl mb-3"
            >
              <Text className="text-white text-center font-bold">
                Approve Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleAction(merchantRejectCancel)}
              className="bg-gray-300 py-3 rounded-xl"
            >
              <Text className="text-primary-main text-center font-bold">
                Reject Cancel
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Return Request */}
        {order.customerReturnRequest && (
          <View>
            <TouchableOpacity
              onPress={() => handleAction(merchantConfirmReturn)}
              className="bg-yellow-600 py-3 rounded-xl mb-3"
            >
              <Text className="text-white text-center font-bold">
                Approve Return
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleAction(merchantRejectReturn)}
              className="bg-gray-300 py-3 rounded-xl"
            >
              <Text className="text-primary-main text-center font-bold">
                Reject Return
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Update Status */}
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
              className="bg-primary-main py-3 rounded-xl"
            >
              <Text className="text-white text-center font-bold">
                Set {nextStatus[order.status as OrderStatus]}
              </Text>
            </TouchableOpacity>
          )}
      </View>
    </ScrollView>
  );
}
