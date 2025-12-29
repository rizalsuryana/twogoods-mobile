import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, RouteProp } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateMePartial } from "../../store/slice/authSlice";
import { updateMerchantProfile } from "../../services/merchant.service";

type EditMerchantProfileProps = {
  route: RouteProp<{ params: { merchantId: number } }, "params">;
};

export default function EditMerchantProfileScreen({
  route,
}: EditMerchantProfileProps) {
  const navigation: any = useNavigation();
  const dispatch = useAppDispatch();
  const me = useAppSelector((state) => state.auth.me);

  const merchant = me?.merchantProfile;
  const merchantId = route.params.merchantId;

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      location: merchant?.location || "",
      nik: merchant?.nik || "",
    },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);

      const payload = {
        nik: String(data.nik),
        location: data.location.trim(),
      };

      const updated = await updateMerchantProfile(merchantId, payload);

      dispatch(
        updateMePartial({
          merchantProfile: {
            ...merchant,
            ...updated,
          },
        } as any)
      );

      Alert.alert("Success", "Merchant profile updated successfully", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert("Error", err?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-primary-bgmain">
        {/* HEADER */}
        <View className="px-6 pt-12 pb-4 flex-row items-center bg-white border-b border-slate-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="#1e293b" />
          </TouchableOpacity>
          <Text className="ml-4 text-xl font-bold text-slate-900">
            Edit Store Profile
          </Text>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 24 }}
          >
            {/* ILLUSTRATION/ICON SECTION */}
            <View className="items-center mb-8">
              <View className="w-20 h-20 bg-primary-main rounded-3xl items-center justify-center">
                <Ionicons name="storefront" size={40} color="#ffffff" />
              </View>
              <Text className="mt-4 text-center text-slate-500 text-sm px-6">
                Update your store location and identification details to
                maintain a trusted profile.
              </Text>
            </View>

            {/* FORM CARD */}
            <View className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              {/* LOCATION */}
              <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
                STORE LOCATION
              </Text>
              <Controller
                control={control}
                name="location"
                rules={{
                  required: "Location is required",
                  minLength: {
                    value: 3,
                    message: "Location must be at least 3 characters",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    className={`flex-row items-center bg-slate-50 rounded-2xl px-4 border ${
                      errors.location ? "border-red-400" : "border-slate-100"
                    }`}
                  >
                    <Ionicons
                      name="location-outline"
                      size={20}
                      color="#94a3b8"
                    />
                    <TextInput
                      value={value}
                      onBlur={onBlur}
                      placeholder="e.g. Jakarta, Indonesia"
                      placeholderTextColor="#94a3b8"
                      className="flex-1 py-4 px-3 text-[14px] text-slate-800 font-medium"
                      onChangeText={(text) => {
                        onChange(text);
                        clearErrors("location");
                      }}
                    />
                  </View>
                )}
              />
              {errors.location && (
                <Text className="text-[11px] text-red-500 mt-1 ml-1 font-medium">
                  {errors.location.message}
                </Text>
              )}

              <View className="h-6" />

              {/* NIK */}
              <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
                IDENTITY NUMBER (NIK)
              </Text>
              <Controller
                control={control}
                name="nik"
                rules={{
                  required: "NIK is required",
                  pattern: {
                    value: /^\d{16}$/,
                    message: "NIK must be exactly 16 digits",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    className={`flex-row items-center bg-slate-50 rounded-2xl px-4 border ${
                      errors.nik ? "border-red-400" : "border-slate-100"
                    }`}
                  >
                    <Ionicons
                      name="id-card-outline"
                      size={20}
                      color="#94a3b8"
                    />
                    <TextInput
                      value={value}
                      onBlur={onBlur}
                      placeholder="16-digit national ID"
                      placeholderTextColor="#94a3b8"
                      keyboardType="numeric"
                      maxLength={16}
                      className="flex-1 py-4 px-3 text-[14px] text-slate-800 font-mono"
                      onChangeText={(text) => {
                        const cleaned = text
                          .replace(/[^0-9]/g, "")
                          .slice(0, 16);
                        setValue("nik", cleaned, { shouldValidate: true });
                        clearErrors("nik");
                      }}
                    />
                  </View>
                )}
              />
              {errors.nik && (
                <Text className="text-[11px] text-red-500 mt-1 ml-1 font-medium">
                  {errors.nik.message}
                </Text>
              )}

              {/* SUBMIT BUTTON SECTION */}
              <View className="mt-10">
                <TouchableOpacity
                  onPress={handleSubmit(onSubmit)}
                  disabled={loading}
                  className={`py-4 rounded-xl flex-row items-center justify-center ${
                    loading ? "bg-slate-300" : "bg-primary-main"
                  }`}
                >
                  {loading ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <>
                      <Ionicons name="save-outline" size={20} color="white" />
                      <Text className="text-white font-bold text-base ml-2">
                        Save Changes
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  className="mt-4 py-4 rounded-xl bg-slate-400 flex-row items-center justify-center"
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={20}
                    color="white"
                  />
                  <Text className="text-center text-white font-bold tracking-widest ml-2">
                    CANCEL
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}
