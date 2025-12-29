import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateMePartial } from "../../store/slice/authSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../../services/api";
import { useNavigation } from "@react-navigation/native";

export default function UploadKtpScreen() {
  const dispatch = useAppDispatch();
  const me = useAppSelector((state) => state.auth.me);

  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 2],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (!image) {
      Alert.alert("Error", "Please select a KTP photo first");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", {
        uri: image,
        name: "ktp.jpg",
        type: "image/jpeg",
      } as any);

      const res = await api.post("/merchant/upload-ktp", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const updated = res.data;

      if (!me?.merchantProfile) {
        Alert.alert("Error", "Merchant profile not loaded");
        return;
      }

      dispatch(
        updateMePartial({
          merchantProfile: {
            ...me.merchantProfile,
            ktpPhoto: updated.ktpPhoto,
            isVerified: "PENDING",
            rejectReason: null,
          },
        })
      );

      Alert.alert("Success", "KTP uploaded successfully", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      console.log("UPLOAD ERROR:", err?.response?.data);

      const backendError =
        err?.response?.data?.errors?.[0] ||
        err?.response?.data?.message ||
        "Failed to upload KTP";

      Alert.alert("Error", backendError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain p-5">
      <Text className="text-2xl font-black text-primary-main mb-6">
        Upload KTP
      </Text>

      {/* IMAGE PICKER */}
      <TouchableOpacity
        onPress={pickImage}
        className="bg-white rounded-3xl p-4 border border-gray-200 items-center shadow-sm"
      >
        {image ? (
          <Image
            source={{ uri: image }}
            className="w-full h-64 rounded-2xl"
            resizeMode="cover"
          />
        ) : (
          <View className="items-center py-10">
            <Ionicons name="id-card-outline" size={60} color="#94A3B8" />
            <Text className="text-gray-500 mt-3 font-medium">
              Tap to select your KTP photo
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* RETAKE BUTTON */}
      {image && (
        <TouchableOpacity
          onPress={pickImage}
          className="mt-4 py-3 rounded-2xl bg-slate-200 items-center"
        >
          <Text className="text-slate-600 font-semibold">Retake Photo</Text>
        </TouchableOpacity>
      )}

      {/* UPLOAD BUTTON */}
      <TouchableOpacity
        onPress={handleUpload}
        disabled={loading}
        className={`py-4 rounded-2xl mt-6 items-center ${
          loading ? "bg-slate-400" : "bg-primary-main"
        }`}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold tracking-wide">Upload KTP</Text>
        )}
      </TouchableOpacity>

      {/* INFO BOX */}
      <View className="mt-6 bg-amber-50 border border-amber-200 p-4 rounded-2xl flex-row">
        <Ionicons name="information-circle" size={20} color="#d97706" />
        <Text className="ml-3 text-amber-700 text-xs font-medium flex-1">
          Make sure your KTP photo is clear, readable, and not blurry. Your
          verification will be processed after upload.
        </Text>
      </View>
    </SafeAreaView>
  );
}
