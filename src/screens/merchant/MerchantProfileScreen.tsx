import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { useAppDispatch } from "../../store/hooks";
import { clearApiToken } from "../../services/api";
import { setLogout } from "../../store/slice/authSlice";

export default function MerchantProfileScreen() {
  const navigation: any = useNavigation();
  const dispatch = useAppDispatch();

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
    <View className="flex-1 items-center justify-center bg-primary-bgmain px-5">
      <Text className="text-primary-main text-2xl font-bold mb-6">
        Merchant Profile
      </Text>

      <View className="w-full px-10">
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 rounded-xl p-4 items-center shadow-sm"
        >
          <Ionicons name="log-out-outline" size={26} color="white" />
          <Text className="text-white mt-1 text-sm font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
