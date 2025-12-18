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
      <View className="flex-1 bg-primary-bgmain items-center justify-center">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary-bgmain">
      {/* HEADER */}
      <View className="bg-gradient-to-r from-indigo-500 to-purple-500 pt-16 pb-10 px-6 rounded-b-[40px] shadow-lg">
        <View className="items-center">
          <View className="w-28 h-28 rounded-full bg-white/20 border-4 border-white overflow-hidden shadow-xl">
            {me.profilePicture ? (
              <Image
                source={{ uri: `${me.profilePicture}?t=${Date.now()}` }}
                className="w-full h-full"
              />
            ) : (
              <View className="flex-1 items-center justify-center">
                <Ionicons name="person" size={50} color="#fff" />
              </View>
            )}
          </View>

          <Text className="mt-4 text-2xl font-extrabold text-white">
            {me.fullName}
          </Text>
          <Text className="text-white/80 font-medium">@{me.username}</Text>

          <View className="mt-3 bg-white/20 px-4 py-1 rounded-full">
            <Text className="text-white text-xs font-bold tracking-wider">
              CUSTOMER ACCOUNT
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24 }}
      >
        {/* QUICK ACTIONS — ONLY MY ORDERS */}
        <View className="flex-row justify-between mb-6">
          <TouchableOpacity
            onPress={() => navigation.navigate("CustomerOrders")}
            className="w-full bg-white rounded-2xl p-4 items-center shadow-sm border border-slate-100"
          >
            <Ionicons name="bag-handle-outline" size={24} color="#4f46e5" />
            <Text className="mt-2 text-xs font-bold text-slate-700 text-center">
              My Orders
            </Text>
          </TouchableOpacity>
        </View>

        {/* ACCOUNT DETAILS */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-6">
          <Text className="text-xs font-black text-slate-400 tracking-[2px] mb-6">
            ACCOUNT DETAILS
          </Text>

          {[
            { label: "EMAIL", val: me.email, icon: "mail-outline" },
            { label: "USERNAME", val: me.username, icon: "person-outline" },
          ].map((item, idx) => (
            <View
              key={idx}
              className={`flex-row items-center mb-5 ${
                idx === 1 ? "mb-0" : ""
              }`}
            >
              <View className="w-10 h-10 bg-slate-50 rounded-xl items-center justify-center mr-4">
                <Ionicons name={item.icon as any} size={18} color="#64748b" />
              </View>
              <View>
                <Text className="text-[10px] font-bold text-slate-400 tracking-wide">
                  {item.label}
                </Text>
                <Text className="text-sm font-semibold text-slate-700">
                  {item.val}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* SETTINGS */}
        <Text className="text-xs font-black text-slate-400 tracking-[2px] mb-4 ml-2">
          SETTINGS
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
          className="bg-rose-600 py-4 rounded-2xl items-center flex-row justify-center mb-10"
        >
          <Ionicons name="log-out-outline" size={18} color="white" />
          <Text className="text-white font-bold ml-2">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
