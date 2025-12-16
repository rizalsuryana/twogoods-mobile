import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Modal,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMerchantOrders } from "../../services/merchantOrder.service";
import { TransactionResponse } from "../../types/transaction";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

// Status utama + status request tambahan
const ORDER_STATUS = [
  "ALL",
  "PENDING",
  "PAID",
  "PACKING",
  "SHIPPED",
  "DELIVERING",
  "COMPLETED",
  "CANCELED",
  "RETURNED",
  "WAITING_CANCEL",
  "WAITING_RETURN",
];

// Badge warna untuk status utama
const getStatusBadge = (status: string) => {
  if (status === "COMPLETED") return "bg-green-100 text-green-700";
  if (status === "PENDING") return "bg-gray-100 text-gray-700";
  if (status === "CANCELED" || status === "RETURNED")
    return "bg-red-100 text-red-700";
  return "bg-yellow-100 text-yellow-700";
};

// Icon untuk dropdown
const getStatusIcon = (status: string) => {
  switch (status) {
    case "PENDING":
      return "time-outline";
    case "PAID":
      return "card-outline";
    case "PACKING":
      return "cube-outline";
    case "SHIPPED":
      return "boat-outline";
    case "DELIVERING":
      return "bicycle-outline";
    case "COMPLETED":
      return "checkmark-done-outline";
    case "CANCELED":
      return "close-circle-outline";
    case "RETURNED":
      return "return-down-back-outline";
    case "WAITING_CANCEL":
      return "alert-circle-outline";
    case "WAITING_RETURN":
      return "refresh-circle-outline";
    default:
      return "list-outline";
  }
};

// bg status
const getRequestBackground = (order: TransactionResponse) => {
  if (order.customerCancelRequest) return "bg-red-50";
  if (order.customerReturnRequest) return "bg-yellow-50";
  return "bg-white";
};

export default function OrderListScreen() {
  const navigation: any = useNavigation();

  const [orders, setOrders] = useState<TransactionResponse[]>([]);
  const [filtered, setFiltered] = useState<TransactionResponse[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const loadOrders = async () => {
    try {
      const data = await getMerchantOrders();
      setOrders(data);
      applyFilter(selectedStatus, data);
    } catch (err) {
      console.log("Error loading orders:", err);
    }
  };

  // Logika filter lengkap termasuk cancel/return request
  const applyFilter = (status: string, source = orders) => {
    if (status === "ALL") {
      setFiltered(source);
      return;
    }

    if (status === "WAITING_CANCEL") {
      setFiltered(source.filter((o) => o.customerCancelRequest === true));
      return;
    }

    if (status === "WAITING_RETURN") {
      setFiltered(source.filter((o) => o.customerReturnRequest === true));
      return;
    }

    setFiltered(source.filter((o) => o.status === status));
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  // Load ulang saat kembali ke screen
  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  // Filter ulang saat status berubah
  useEffect(() => {
    applyFilter(selectedStatus, orders);
  }, [selectedStatus]);

  // Filter ulang saat data orders berubah
  useEffect(() => {
    applyFilter(selectedStatus, orders);
  }, [orders]);

  return (
    <View className="flex-1 bg-primary-bgmain px-4 pt-5">
      {/* Header */}
      <Text className="text-3xl font-bold text-primary-main pt-10 mb-4">
        Orders
      </Text>

      {/* Dropdown Filter */}
      <TouchableOpacity
        onPress={() => setDropdownVisible(true)}
        className="flex-row items-center justify-between bg-white border border-gray-300 rounded-xl px-4 py-3 mb-4 shadow-sm"
      >
        <Text className="text-primary-main font-semibold">
          {selectedStatus}
        </Text>
        <Ionicons name="chevron-down-outline" size={20} color="#6B7280" />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal visible={dropdownVisible} transparent animationType="fade">
        <TouchableOpacity
          className="flex-1 bg-black/40 justify-center px-8"
          activeOpacity={1}
          onPress={() => setDropdownVisible(false)}
        >
          <View className="bg-white rounded-2xl p-4 shadow-lg">
            {ORDER_STATUS.map((status) => {
              const active = selectedStatus === status;
              return (
                <TouchableOpacity
                  key={status}
                  onPress={() => {
                    setSelectedStatus(status);
                    setDropdownVisible(false);
                  }}
                  className={`flex-row items-center px-3 py-3 rounded-lg mb-1 ${
                    active ? "bg-primary-main" : "bg-gray-100"
                  }`}
                >
                  <Ionicons
                    name={getStatusIcon(status)}
                    size={18}
                    color={active ? "white" : "#6B7280"}
                    style={{ marginRight: 10 }}
                  />
                  <Text
                    className={`text-sm font-semibold ${
                      active ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {status}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Order List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("OrderDetail", { id: item.id })}
            className={`${getRequestBackground(
              item
            )} rounded-2xl p-5 mb-3 shadow-sm`}
          >
            {/* Row utama */}
            <View className="flex-row justify-between items-start">
              
              {/* LEFT: Image + Info */}
              <View className="flex-row flex-1">
                <Image
                  source={{
                    uri: item.items[0]?.productImage
                      ? item.items[0].productImage
                      : "https://via.placeholder.com/80",
                  }}
                  className="w-14 h-14 rounded-lg bg-gray-200 mr-3"
                />

                <View className="flex-1">
                  <Text
                    className="text-lg font-bold text-primary-main"
                    numberOfLines={1}
                  >
                    {item.items[0]?.productName}
                  </Text>

                  <Text className="text-primary-main font-semibold mt-1">
                    Rp{item.totalPrice.toLocaleString("id-ID")}
                  </Text>

                  <Text className="text-secondary-textsecondary text-xs mt-1">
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
                className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                  item.status
                )}`}
              >
                {item.status}
              </Text>
            </View>

            {/* Badge tambahan untuk cancel/return request */}
            {item.customerCancelRequest && (
              <View className="flex-row items-center mt-2 bg-red-50 px-3 py-1 rounded-lg border border-red-200">
                <Ionicons name="alert-circle-outline" size={14} color="#b91c1c" />
                <Text className="text-red-700 text-xs font-semibold ml-2">
                  Waiting Cancel Confirmation
                </Text>
              </View>
            )}

            {item.customerReturnRequest && (
              <View className="flex-row items-center mt-2 bg-yellow-50 px-3 py-1 rounded-lg border border-yellow-300">
                <Ionicons name="refresh-circle-outline" size={14} color="#b45309" />
                <Text className="text-yellow-700 text-xs font-bold ml-2">
                  Waiting Return Confirmation
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
