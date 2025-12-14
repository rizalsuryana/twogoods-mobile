import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMerchantOrders } from "../../services/merchantOrder.service";
import { TransactionResponse } from "../../types/transaction";
import { clearApiToken } from "../../services/api";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { setLogout } from "../../store/slice/authSlice";
import { useAppDispatch } from "../../store/hooks";

export default function MerchantDashboardScreen() {
  // const navigation = useNavigation();
  const navigation: any = useNavigation();

  const dispatch = useAppDispatch();
  const [orders, setOrders] = useState<TransactionResponse[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getMerchantOrders();
      setOrders(data);
    } catch (err) {
      console.log("Error loading orders:", err);
    }
  };

  const pending = orders.filter((o) => o.status === "PENDING");
  const processing = orders.filter((o) =>
    ["PAID", "SHIPPED"].includes(o.status)
  );
  const completed = orders.filter((o) => o.status === "COMPLETED");
  const recent = orders.slice(0, 5);

  const handleLogout = async () => {
    await clearApiToken();
    dispatch(setLogout());

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
  };

  return (
    <ScrollView className="flex-1 bg-primary-bgmain px-5 pt-5">
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <Ionicons name="storefront-outline" size={28} color="#6C63FF" />
        <Text className="text-3xl font-bold text-primary-main ml-2">
          Dashboard
        </Text>
      </View>

      {/* Status Summary */}
      <View className="flex-row justify-between mb-6">
        {/* Pending */}
        <View className="flex-1 mx-1 bg-white rounded-2xl p-5 items-center shadow-sm">
          <Ionicons name="time-outline" size={26} color="#6C63FF" />
          <Text className="text-secondary-textsecondary text-xs mt-1">
            Incoming
          </Text>
          <Text className="text-3xl font-bold text-primary-main mt-1">
            {pending.length}
          </Text>
        </View>

        {/* Processing */}
        <View className="flex-1 mx-1 bg-white rounded-2xl p-5 items-center shadow-sm">
          <Ionicons name="cube-outline" size={26} color="#FACC15" />
          <Text className="text-secondary-textsecondary text-xs mt-1">
            In Progress
          </Text>
          <Text className="text-3xl font-bold text-yellow-500 mt-1">
            {processing.length}
          </Text>
        </View>

        {/* Completed */}
        <View className="flex-1 mx-1 bg-white rounded-2xl p-5 items-center shadow-sm">
          <Ionicons name="checkmark-done-outline" size={26} color="#22C55E" />
          <Text className="text-secondary-textsecondary text-xs mt-1">
            Completed
          </Text>
          <Text className="text-3xl font-bold text-green-600 mt-1">
            {completed.length}
          </Text>
        </View>
      </View>

      {/* Recent Orders */}
      <Text className="text-xl font-bold text-primary-main mb-3">
        Recent Orders
      </Text>

      {recent.map((item) => (
        <TouchableOpacity
          key={item.id}
          onPress={() => navigation.navigate("OrderDetail", { id: item.id })}
          className="bg-white rounded-2xl p-5 mb-3 shadow-sm"
        >
          <View className="flex-row justify-between">
            <Text className="text-lg font-bold text-primary-main">
              {item.items[0]?.productName}
            </Text>

            <Text
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                item.status === "COMPLETED"
                  ? "bg-green-100 text-green-700"
                  : item.status === "PENDING"
                  ? "bg-gray-100 text-gray-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {item.status}
            </Text>
          </View>

          <Text className="text-primary-main font-semibold mt-1">
            Rp{item.totalPrice.toLocaleString("id-ID")}
          </Text>

          <Text className="text-secondary-textsecondary text-xs mt-1">
            {new Date(item.createdAt).toLocaleString("id-ID")}
          </Text>
        </TouchableOpacity>
      ))}

      {/* Quick Actions */}
      <View className="mt-6 mb-10">
        <Text className="text-xl font-bold text-primary-main mb-3">
          Quick Actions
        </Text>

        <View className="flex-row justify-between">
          <TouchableOpacity
            onPress={() => navigation.navigate("ProductList")}
            className="flex-1 bg-white rounded-xl p-4 items-center mx-1 shadow-sm"
          >
            <Ionicons name="cube-outline" size={26} color="#6C63FF" />
            <Text className="text-primary-main mt-1 text-sm font-semibold">
              Products
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")}
            className="flex-1 bg-white rounded-xl p-4 items-center mx-1 shadow-sm"
          >
            <Ionicons name="person-outline" size={26} color="#6C63FF" />
            <Text className="text-primary-main mt-1 text-sm font-semibold">
              Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleLogout}
            className="flex-1 bg-red-500 rounded-xl p-4 items-center mx-1 shadow-sm"
          >
            <Ionicons name="log-out-outline" size={26} color="white" />
            <Text className="text-white mt-1 text-sm font-semibold">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
