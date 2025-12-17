import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, RouteProp } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateMePartial } from "../../store/slice/authSlice";
import { updateMerchantProfile } from "../../services/merchant.service";
import Button from "../../components/Button";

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
        })
      );

      Alert.alert("Success", "Merchant profile updated");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-primary-bgmain">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* HEADER */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text className="text-xl font-bold ml-3 text-primary-main">
            Edit Store Profile
          </Text>
        </View>

        {/* FORM CARD */}
        <View className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
          {/* LOCATION */}
          <Text className="text-[12px] font-semibold text-slate-500 mb-1">
            Location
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
                className={`bg-slate-100 rounded-xl px-3 border ${
                  errors.location ? "border-red-400" : "border-transparent"
                }`}
              >
                <TextInput
                  value={value}
                  onBlur={onBlur}
                  placeholder="Enter store location"
                  placeholderTextColor="#9CA3AF"
                  className="py-3 text-[14px] text-slate-800"
                  onChangeText={(text) => {
                    onChange(text);
                    clearErrors("location");
                  }}
                />
              </View>
            )}
          />
          {errors.location && (
            <Text className="text-[11px] text-red-500 mt-1">
              {errors.location.message}
            </Text>
          )}

          {/* NIK */}
          <Text className="text-[12px] font-semibold text-slate-500 mt-4 mb-1">
            NIK
          </Text>
          <Controller
            control={control}
            name="nik"
            rules={{
              required: "NIK is required",
              minLength: {
                value: 16,
                message: "NIK must be exactly 16 digits",
              },
              maxLength: {
                value: 16,
                message: "NIK must be exactly 16 digits",
              },
              pattern: {
                value: /^\d{16}$/,
                message: "NIK must contain only numbers",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View
                className={`bg-slate-100 rounded-xl px-3 border ${
                  errors.nik ? "border-red-400" : "border-transparent"
                }`}
              >
                <TextInput
                  value={value}
                  onBlur={onBlur}
                  placeholder="Enter 16-digit NIK"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  maxLength={16}
                  className="py-3 text-[14px] text-slate-800"
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, "").slice(0, 16);
                    setValue("nik", cleaned, { shouldValidate: true });
                    clearErrors("nik");
                  }}
                />
              </View>
            )}
          />
          {errors.nik && (
            <Text className="text-[11px] text-red-500 mt-1">
              {errors.nik.message}
            </Text>
          )}

          {/* SUBMIT BUTTON */}
          <Button
            label="Save Changes"
            loading={loading}
            onPress={handleSubmit(onSubmit)}
            fullWidth
            className="mt-6 bg-primary-main"
          />
        </View>
      </ScrollView>
    </View>
  );
}
