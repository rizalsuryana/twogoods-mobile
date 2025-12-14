import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { getMerchantOrders } from "../../services/merchantOrder.service";
import { TransactionResponse } from "../../types/transaction";
import Button from "../../components/Button";
import { clearApiToken } from "../../services/api";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MerchantStackParamList } from "../../types/navigation";

type Props = NativeStackScreenProps<
  MerchantStackParamList,
  "MerchantDashboard"
>;

export default function MerchantDashboardScreen({ navigation }: Props) {
  const [orders, setOrders] = useState<TransactionResponse[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getMerchantOrders();
    setOrders(data);
  };

  const pending = orders.filter((o) => o.status === "PENDING");
  const processing = orders.filter((o) =>
    ["PAID", "SHIPPED"].includes(o.status)
  );
  const completed = orders.filter((o) => o.status === "COMPLETED");
  const recent = orders.slice(0, 3);

  const handleLogout = async () => {
    await clearApiToken();
    navigation.replace("Login");
  };

  return (
    <ScrollView className="flex-1 bg-white p-5">
      <Text className="text-2xl font-bold mb-4">Dashboard Merchant</Text>

      <View className="flex-row justify-between mb-6">
        <View className="items-center">
          <Text className="text-3xl font-bold">{pending.length}</Text>
          <Text>Pesanan Masuk</Text>
        </View>

        <View className="items-center">
          <Text className="text-3xl font-bold">{processing.length}</Text>
          <Text>Dalam Proses</Text>
        </View>

        <View className="items-center">
          <Text className="text-3xl font-bold">{completed.length}</Text>
          <Text>Selesai</Text>
        </View>
      </View>

      <Text className="text-xl font-bold mb-3">Pesanan Terbaru</Text>

      {recent.map((item) => (
        <View
          key={item.id}
          className="p-4 mb-3 border border-gray-300 rounded-lg"
        >
          <Text className="font-bold text-lg">
            {item.items[0]?.productName}
          </Text>
          <Text>Rp{item.totalPrice.toLocaleString("id-ID")}</Text>
          <Text>Status: {item.status}</Text>
          <Text>Tanggal: {item.createdAt}</Text>
        </View>
      ))}

      <View className="mt-6">
        <Text className="text-xl font-bold mb-3">Aksi Cepat</Text>

        <View className="gap-3">
          <Button
            label="Edit Profile"
            onPress={() => navigation.navigate("EditMerchantProfile")}
            className={""}
          />

          <Button
            label="Upload KTP"
            onPress={() => navigation.navigate("UploadKTP")}
            className={""}
          />

          <Button
            label="Logout"
            onPress={handleLogout}
            className="bg-red-500"
          />
        </View>
      </View>
    </ScrollView>
  );
}
