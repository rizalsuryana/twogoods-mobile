import React, { useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useNavigation,
  CommonActions,
  useFocusEffect,
} from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearApiToken } from "../../services/api";
import { setLogout, setMe } from "../../store/slice/authSlice";
import { getMe } from "../../services/user.service";

export default function CustomerProfileScreen() {
  const navigation: any = useNavigation();
  const dispatch = useAppDispatch();
  const me = useAppSelector((state) => state.auth.me);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        try {
          const data = await getMe();
          dispatch(setMe(data));
        } catch (err) {
          console.error(err);
        }
      };
      load();
    }, [dispatch])
  );

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to exit?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await clearApiToken();
          dispatch(setLogout());
          navigation.dispatch(
            CommonActions.reset({ index: 0, routes: [{ name: "Login" }] })
          );
        },
      },
    ]);
  };

  if (!me) {
    return (
      <View className="flex-1 bg-slate-50 items-center justify-center">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50">
      <View className="bg-primary-main pt-16 pb-12 px-6 rounded-b-[48px] shadow-xl">
        <View className="items-center">
          <View className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/50 overflow-hidden shadow-2xl">
            {me.profilePicture ? (
              <Image
                source={{ uri: `${me.profilePicture}?t=${Date.now()}` }}
                className="w-full h-full"
              />
            ) : (
              <View className="flex-1 items-center justify-center bg-indigo-500">
                <Ionicons name="person" size={50} color="#fff" />
              </View>
            )}
          </View>

          <Text className="mt-4 text-2xl font-black text-white text-center">
            {me.fullName}
          </Text>
          <Text className="text-indigo-100 font-medium opacity-80">
            @{me.username}
          </Text>

          <View className="mt-4 bg-white/20 px-4 py-1.5 rounded-full border border-white/30">
            <Text className="text-white text-[10px] font-black tracking-[2px]">
              CUSTOMER ACCOUNT
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        className="-mt-6"
      >
        {/* QUICK ACTIONS - FLOATING CARD */}
        <View className="px-6">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate("CustomerOrders")}
            className="bg-white rounded-[28px] p-5 flex-row items-center justify-between shadow-sm border border-slate-100"
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-indigo-50 rounded-2xl items-center justify-center mr-4">
                <Ionicons name="bag-handle" size={24} color="#4f46e5" />
              </View>
              <View>
                <Text className="text-base font-black text-slate-800">
                  My Orders
                </Text>
                <Text className="text-xs text-slate-400 font-medium">
                  Check transaction history
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#cbd5e1" />
          </TouchableOpacity>
        </View>

        <View className="px-6 mt-8">
          {/* ACCOUNT DETAILS SECTION */}
          <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-6">
            <Text className="text-[10px] font-black text-slate-400 tracking-[2px] mb-6 uppercase">
              Account Details
            </Text>

            {[
              {
                label: "FULL NAME",
                val: me.fullName,
                icon: "person-circle-outline",
              },
              { label: "EMAIL ADDRESS", val: me.email, icon: "mail-outline" },
              { label: "USERNAME", val: me.username, icon: "at-outline" },
            ].map((item, idx) => (
              <View
                key={idx}
                className={`flex-row items-center ${idx !== 2 ? "mb-6" : ""}`}
              >
                <View className="w-10 h-10 bg-slate-50 rounded-xl items-center justify-center mr-4">
                  <Ionicons name={item.icon as any} size={18} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-0.5">
                    {item.label}
                  </Text>
                  <Text
                    className="text-sm font-bold text-slate-700"
                    numberOfLines={1}
                  >
                    {item.val || "-"}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* CUSTOMER INFO SECTION */}
          <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-6">
            <Text className="text-[10px] font-black text-slate-400 tracking-[2px] mb-6 uppercase">
              Shipping Information
            </Text>

            {[
              {
                label: "PHONE NUMBER",
                val: me.customerProfile?.phoneNumber,
                icon: "call-outline",
              },
              {
                label: "DEFAULT LOCATION",
                val: me.customerProfile?.location,
                icon: "location-outline",
              },
            ].map((item, idx) => (
              <View
                key={idx}
                className={`flex-row items-center ${idx !== 1 ? "mb-6" : ""}`}
              >
                <View className="w-10 h-10 bg-slate-50 rounded-xl items-center justify-center mr-4">
                  <Ionicons name={item.icon as any} size={18} color="#64748b" />
                </View>
                <View className="flex-1">
                  <Text className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-0.5">
                    {item.label}
                  </Text>
                  <Text className="text-sm font-bold text-slate-700">
                    {item.val || "Not set yet"}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* SETTINGS SECTION */}
          <Text className="text-[10px] font-black text-slate-400 tracking-[2px] mb-4 ml-2 uppercase">
            Settings
          </Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("EditUserProfile", {
                userId: me.id,
                initialData: {
                  fullName: me.fullName,
                  username: me.username,
                  email: me.email,
                  profilePicture: me.profilePicture,
                },
              })
            }
            className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-slate-100"
          >
            <View className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center mr-4">
              <Ionicons name="person-outline" size={20} color="#4f46e5" />
            </View>
            <Text className="flex-1 font-bold text-slate-700">
              Personal Information
            </Text>
            <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("EditCustomerProfile", {
                customerId: me.id,
                initialData: {
                  phoneNumber: me.customerProfile?.phoneNumber,
                  location: me.customerProfile?.location,
                },
              })
            }
            className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-slate-100"
          >
            <View className="w-10 h-10 bg-emerald-50 rounded-xl items-center justify-center mr-4">
              <Ionicons name="map-outline" size={20} color="#10b981" />
            </View>
            <Text className="flex-1 font-bold text-slate-700">
              Shipping Address
            </Text>
            <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("ChangePassword", { userId: me.id })
            }
            className="bg-white rounded-2xl p-4 mb-8 flex-row items-center border border-slate-100"
          >
            <View className="w-10 h-10 bg-amber-50 rounded-xl items-center justify-center mr-4">
              <Ionicons name="lock-closed-outline" size={20} color="#d97706" />
            </View>
            <Text className="flex-1 font-bold text-slate-700">
              Security & Password
            </Text>
            <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
          </TouchableOpacity>

          {/* LOGOUT */}
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-rose-600 py-4 rounded-2xl items-center flex-row justify-center border border-rose-100"
          >
            <Ionicons name="log-out" size={18} color="#fff" />
            <Text className="text-white font-black ml-2 uppercase tracking-widest text-xs">
              Logout Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
