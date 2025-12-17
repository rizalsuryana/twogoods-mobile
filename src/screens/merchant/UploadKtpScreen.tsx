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
      quality: 0.7,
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
        headers: {
          "Content-Type": "multipart/form-data",
        },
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
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (err: any) {
      console.log("UPLOAD ERROR:", err?.response?.data);
      Alert.alert(
        "Error",
        err?.response?.data?.message || "Failed to upload KTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain p-5">
      <Text className="text-2xl font-bold text-primary-main mb-4">
        Upload KTP
      </Text>

      <TouchableOpacity
        onPress={pickImage}
        className="bg-white rounded-2xl p-4 border border-gray-200 items-center"
      >
        {image ? (
          <Image
            source={{ uri: image }}
            className="w-full h-64 rounded-xl"
            resizeMode="cover"
          />
        ) : (
          <View className="items-center py-10">
            <Ionicons name="image-outline" size={60} color="#94A3B8" />
            <Text className="text-gray-500 mt-3">Tap to select KTP photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleUpload}
        disabled={loading}
        className="bg-primary-main py-4 rounded-2xl mt-6 items-center"
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold">Upload KTP</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}
