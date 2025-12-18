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

export default function MerchantProfileScreen() {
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

  const merchant = me.merchantProfile;

  const renderStatus = () => {
    if (!merchant) return null;
    let bg = "bg-amber-100",
      text = "text-amber-700",
      label = "Pending";

    if (merchant.isVerified === "ACCEPTED") {
      bg = "bg-emerald-100";
      text = "text-emerald-700";
      label = "Verified";
    } else if (merchant.isVerified === "REJECTED") {
      bg = "bg-rose-100";
      text = "text-rose-700";
      label = "Rejected";
    }

    return (
      <View className={`px-3 py-1 rounded-lg ${bg}`}>
        <Text
          className={`text-[10px] font-bold uppercase tracking-wider ${text}`}
        >
          {label}
        </Text>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-primary-bgmain">
      {/* TOP HEADER */}
      <View className="bg-white pt-14 pb-5 px-6 border-b border-slate-100 shadow-sm">
        <View className="flex-row justify-between items-end">
          <View>
            <Text className="text-[10px] font-bold text-indigo-500 tracking-[3px] uppercase mb-1">
              2Goods Merchant
            </Text>
            <Text className="text-2xl font-black text-slate-900 tracking-tight">
              My Profile
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.7}
            className="flex-row items-center bg-rose-600 px-4 py-2.5 rounded-2xl border border-rose-100"
          >
            <Ionicons name="log-out-outline" size={18} color="#ffff" />
            <Text className="ml-2 text-white font-bold text-xs uppercase tracking-wider">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24 }}
      >
        {/* MAIN USER CARD */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 items-center mb-6">
          <View className="w-24 h-24 rounded-[30px] bg-slate-100 border-4 border-slate-50 overflow-hidden shadow-inner">
            {me.profilePicture ? (
              <Image
                source={{ uri: `${me.profilePicture}?t=${Date.now()}` }}
                className="w-full h-full"
              />
            ) : (
              <View className="flex-1 items-center justify-center">
                <Ionicons name="person" size={40} color="#cbd5e1" />
              </View>
            )}
          </View>

          <Text className="mt-4 text-xl font-bold text-slate-900">
            {merchant?.fullName || me.fullName}
          </Text>
          <Text className="text-slate-400 font-medium">@{me.username}</Text>

          <View className="flex-row items-center mt-4 space-x-3">
            {renderStatus()}
            {merchant?.rating != null && (
              <View className="flex-row items-center bg-amber-50 px-3 py-1 rounded-lg">
                <Ionicons name="star" size={12} color="#f59e0b" />
                <Text className="ml-1.5 text-[10px] font-bold text-amber-700">
                  {merchant.rating.toFixed(1)}
                </Text>
                <Text>{merchant.reason}</Text>
              </View>
            )}
          </View>
        </View>

        {/* STORE INFO SECTION */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 mb-6">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-xs font-black text-slate-400 tracking-[2px]">
              STORE DETAILS
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("EditMerchantProfile", {
                  merchantId: merchant?.id,
                })
              }
            >
              <Text className="text-primary-main font-bold text-xs">
                Edit Store
              </Text>
            </TouchableOpacity>
          </View>

          {[
            {
              label: "LOCATION",
              val: merchant?.location || "Not set",
              icon: "location-outline",
            },
            {
              label: "EMAIL",
              val: merchant?.email || me.email,
              icon: "mail-outline",
            },
            {
              label: "NIK",
              val: merchant?.nik || "-",
              icon: "id-card-outline",
              mono: true,
            },
          ].map((item, idx) => (
            <View
              key={idx}
              className={`flex-row items-center mb-5 ${
                idx === 2 ? "mb-0" : ""
              }`}
            >
              <View className="w-10 h-10 bg-slate-50 rounded-xl items-center justify-center mr-4">
                <Ionicons name={item.icon as any} size={18} color="#64748b" />
              </View>
              <View>
                <Text className="text-[10px] font-bold text-slate-400 tracking-wide">
                  {item.label}
                </Text>
                <Text
                  className={`text-sm font-semibold text-slate-700 ${
                    item.mono ? "font-mono" : ""
                  }`}
                >
                  {item.val}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* ACCOUNT SETTINGS SECTION */}
        <Text className="text-xs font-black text-slate-400 tracking-[2px] mb-4 ml-2">
          ACCOUNT SETTINGS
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

        {/* VERIFICATION CARD */}
        {merchant?.isVerified !== "ACCEPTED" && (
          <View className="bg-slate-900 rounded-[32px] p-6 shadow-xl mb-10">
            <View className="flex-row items-center mb-4">
              <Ionicons name="shield-checkmark" size={24} color="#fbbf24" />
              <Text className="text-white font-bold text-base ml-3">
                Identity Verification
              </Text>
            </View>
            <Text className="text-slate-400 text-xs leading-5 mb-6">
              To start selling and build trust, please upload a clear photo of
              your National ID card (KTP).
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("UploadKtp")}
              className="bg-primary-main py-4 rounded-2xl items-center flex-row justify-center"
            >
              <Ionicons name="cloud-upload" size={18} color="white" />
              <Text className="text-white font-bold ml-2">
                {merchant?.isVerified === "REJECTED"
                  ? "Re-upload KTP"
                  : "Start Verification"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
