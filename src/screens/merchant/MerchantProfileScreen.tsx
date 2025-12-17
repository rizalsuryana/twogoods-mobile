import React, { useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Image,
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

  // Refresh profile setiap screen dibuka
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
    await clearApiToken();
    dispatch(setLogout());
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
  };

  if (!me) {
    return (
      <View className="flex-1 bg-primary-bgmain items-center justify-center">
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text className="mt-3 text-slate-500 font-medium">
          Loading profile...
        </Text>
      </View>
    );
  }

  const merchant = me.merchantProfile;

  // STATUS BADGE
  const renderStatus = () => {
    if (!merchant) return null;

    let bg = "bg-yellow-100";
    let text = "text-yellow-800";
    let label = "Pending Verification";

    if (merchant.isVerified === "ACCEPTED") {
      bg = "bg-green-100";
      text = "text-green-800";
      label = "Verified Merchant";
    } else if (merchant.isVerified === "REJECTED") {
      bg = "bg-red-100";
      text = "text-red-800";
      label = "Verification Rejected";
    } else if (merchant.isVerified === "NEW") {
      bg = "bg-yellow-100";
      text = "text-yellow-800";
      label = "Awaiting Verification";
    }

    return (
      <View className={`px-3 py-1 rounded-full ${bg}`}>
        <Text className={`text-[11px] font-semibold ${text}`}>{label}</Text>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-primary-bgmain">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
      >
        {/* HEADER */}
        <View className="flex-row justify-between items-center mb-6 mt-2">
          <Text className="text-2xl font-black text-primary-main">
            Merchant Profile
          </Text>
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-500 rounded-xl px-3.5 py-2 flex-row items-center"
          >
            <Ionicons name="log-out-outline" size={18} color="white" />
            <Text className="text-white text-xs font-semibold ml-1">
              Logout
            </Text>
          </TouchableOpacity>
        </View>

        {/* PROFILE CARD */}
        <View className="bg-white rounded-3xl p-4 flex-row items-center shadow-sm border border-slate-100 mb-5">
          <View className="w-16 h-16 rounded-full bg-slate-200 items-center justify-center overflow-hidden mr-4">
            {me.profilePicture || merchant?.profilePicture ? (
              <Image
                source={{ uri: me.profilePicture ?? merchant?.profilePicture! }}
                className="w-full h-full"
              />
            ) : (
              <Ionicons
                name="person-circle-outline"
                size={52}
                color="#9CA3AF"
              />
            )}
          </View>

          <View className="flex-1">
            <Text
              className="text-base font-bold text-slate-900"
              numberOfLines={1}
            >
              {merchant?.fullName ?? me.fullName}
            </Text>
            <Text className="text-[12px] text-slate-500" numberOfLines={1}>
              @{me.username} · {me.email}
            </Text>

            <View className="flex-row items-center mt-2 space-x-2">
              {renderStatus()}

              {merchant?.rating != null && (
                <View className="flex-row items-center ml-2">
                  <Ionicons name="star" size={13} color="#FBBF24" />
                  <Text className="ml-1 text-[11px] text-slate-600">
                    {merchant.rating.toFixed(1)} ({merchant.totalReviews ?? 0})
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* STORE DETAILS */}
        <View className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 mb-5">
          <Text className="text-xs font-semibold text-slate-400 mb-3">
            STORE DETAILS
          </Text>

          <View className="mb-3">
            <Text className="text-[11px] text-slate-400 mb-1">Full Name</Text>
            <Text className="text-sm font-semibold text-slate-800">
              {merchant?.fullName ?? me.fullName}
            </Text>
          </View>

          <View className="mb-3">
            <Text className="text-[11px] text-slate-400 mb-1">Location</Text>
            <Text className="text-sm font-semibold text-slate-800">
              {merchant?.location ?? "-"}
            </Text>
          </View>

          <View className="mb-3">
            <Text className="text-[11px] text-slate-400 mb-1">Email</Text>
            <Text className="text-sm font-semibold text-slate-800">
              {merchant?.email ?? me.email}
            </Text>
          </View>

          <View className="mb-3">
            <Text className="text-[11px] text-slate-400 mb-1">NIK</Text>
            <Text className="text-sm font-mono text-slate-800">
              {merchant?.nik ?? "-"}
            </Text>
          </View>

          {/* BUTTONS */}
          <View className="mt-2 flex-row">
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("EditMerchantProfile", {
                  merchantId: merchant?.id,
                })
              }
              className="flex-1 bg-primary-main py-3 rounded-2xl items-center mr-2"
            >
              <Text className="text-white text-xs font-semibold">
                Edit Store Profile
              </Text>
            </TouchableOpacity>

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
              className="flex-1 bg-slate-900 py-3 rounded-2xl items-center ml-2"
            >
              <Text className="text-white text-xs font-semibold">
                Edit Account
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("ChangePassword", { userId: me.id })
            }
            className="mt-3 bg-yellow-500 py-3 rounded-2xl items-center"
          >
            <Text className="text-white text-xs font-semibold">
              Change Password
            </Text>
          </TouchableOpacity>
        </View>

        {/* VERIFICATION SECTION */}
        {merchant?.isVerified !== "ACCEPTED" && (
          <View className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 mb-5">
            <Text className="text-xs font-semibold text-slate-400 mb-3">
              VERIFICATION
            </Text>

            <View className="mb-3">
              <Text className="text-[11px] text-slate-400 mb-1">KTP Photo</Text>

              {merchant?.ktpPhoto ? (
                <Image
                  source={{ uri: merchant.ktpPhoto }}
                  className="w-full h-40 rounded-2xl bg-slate-200"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-full h-32 rounded-2xl border border-dashed border-slate-300 bg-slate-50 items-center justify-center">
                  <Ionicons name="id-card-outline" size={28} color="#9CA3AF" />
                  <Text className="text-[11px] text-slate-500 mt-1">
                    No KTP uploaded yet
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("UploadKtp")}
              className="mt-3 bg-slate-900 py-3 rounded-2xl items-center flex-row justify-center"
            >
              <Ionicons name="cloud-upload-outline" size={16} color="#E5E7EB" />
              <Text className="text-white text-xs font-semibold ml-2">
                {merchant?.isVerified === "REJECTED"
                  ? "Re-upload KTP"
                  : "Upload KTP"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
