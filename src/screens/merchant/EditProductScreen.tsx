import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useNavigation } from "@react-navigation/native";
import {
  getProductById,
  updateProduct,
  uploadProductImages,
} from "../../services/product.service";
import { EditProductForm } from "../../types/products";

type EditProductRoute = { params: { id: number } };
type EditProductScreenProps = {
  route: RouteProp<EditProductRoute, "params">;
};

type EditImage = {
  uri: string;
  fileName?: string | null;
  type?: string;
  existing?: boolean;
};

export default function EditProductScreen({ route }: EditProductScreenProps) {
  const { id } = route.params;
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EditProductForm>({
    defaultValues: {
      name: "",
      description: "",
      color: "",
      price: "",
      condition: "NEW",
      categories: [],
      images: [],
      isAvailable: true,
    },
  });

  const images = watch("images");

  useEffect(() => {
    (async () => {
      try {
        const product = await getProductById(id);
        setValue("name", product.name);
        setValue("description", product.description);
        setValue("color", product.color);
        setValue("price", String(product.price));
        setValue("condition", product.condition);
        setValue("categories", product.categories);
        setValue("isAvailable", product.isAvailable);
        setValue(
          "images",
          product.images.map((img: any) => ({
            uri: img.imageUrl,
            existing: true,
          }))
        );
      } catch (err) {
        Alert.alert("Error", "Failed to load product data");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const pickImageHandler = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (result.canceled) return;

    const selected = result.assets.map((a) => ({
      uri: a.uri,
      fileName: a.fileName || `image_${Date.now()}.jpg`,
      type: a.mimeType || "image/jpeg",
      existing: false,
    }));

    setValue("images", [...images, ...selected]);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, idx) => idx !== index);
    setValue("images", newImages);
  };

  const onSubmitHandler = async (data: EditProductForm) => {
    setSaving(true);
    try {
      await updateProduct(id, {
        name: data.name,
        description: data.description,
        price: Number(data.price),
        categories: data.categories,
        color: data.color,
        isAvailable: data.isAvailable,
        condition: data.condition,
      });

      const newImages = data.images.filter((img: EditImage) => !img.existing);
      if (newImages.length > 0) {
        await uploadProductImages(id, newImages);
      }

      Alert.alert("Success", "Product updated successfully", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert("Error", "Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      {/* HEADER */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-50">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900">Edit Product</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-slate-50"
      >
        <View className="p-6">
          {/* AVAILABILITY STATUS */}
          <Controller
            control={control}
            name="isAvailable"
            render={({ field: { value, onChange } }) => (
              <TouchableOpacity
                onPress={() => onChange(!value)}
                activeOpacity={0.7}
                className={`flex-row items-center justify-between p-4 rounded-3xl mb-6 shadow-sm ${
                  value ? "bg-emerald-500" : "bg-slate-400"
                }`}
              >
                <View className="flex-row items-center">
                  <Ionicons
                    name={value ? "checkmark-circle" : "pause-circle"}
                    size={24}
                    color="white"
                  />
                  <Text className="text-white font-bold ml-3">
                    {value ? "PRODUCT IS DISPLAYED" : "PRODUCT IS SOLD OUT"}
                  </Text>
                </View>
                <View className="bg-white/20 px-3 py-1 rounded-full">
                  <Text className="text-white text-[10px] font-black tracking-widest">
                    {value ? "ON" : "OFF"}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />

          {/* FORM CARD */}
          <View className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100">
            {/* NAME */}
            <Text className="text-[10px] font-bold text-slate-400 mb-2 ml-1 tracking-widest">
              PRODUCT NAME
            </Text>
            <Controller
              control={control}
              name="name"
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <View className="bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-5">
                  <TextInput
                    className="py-4 text-slate-800 font-medium"
                    value={value}
                    onChangeText={onChange}
                    placeholder="e.g. Vintage Leather Jacket"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              )}
            />

            {/* PRICE */}
            <Text className="text-[10px] font-bold text-slate-400 mb-2 ml-1 tracking-widest">
              PRICE (RP)
            </Text>
            <Controller
              control={control}
              name="price"
              render={({ field: { value, onChange } }) => (
                <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-5">
                  <Text className="text-slate-400 font-bold mr-2">Rp</Text>
                  <TextInput
                    className="flex-1 py-4 text-slate-800 font-bold"
                    value={value}
                    onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ""))}
                    placeholder="0"
                    keyboardType="numeric"
                  />
                </View>
              )}
            />

            {/* DESCRIPTION */}
            <Text className="text-[10px] font-bold text-slate-400 mb-2 ml-1 tracking-widest">
              DESCRIPTION
            </Text>
            <Controller
              control={control}
              name="description"
              render={({ field: { value, onChange } }) => (
                <View className="bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-5">
                  <TextInput
                    className="py-4 text-slate-800"
                    value={value}
                    onChangeText={onChange}
                    placeholder="Tell about your product..."
                    multiline
                    textAlignVertical="top"
                    style={{ minHeight: 120 }}
                  />
                </View>
              )}
            />

            {/* IMAGES SECTION */}
            <Text className="text-[10px] font-bold text-slate-400 mb-3 ml-1 tracking-widest uppercase">
              Product Images
            </Text>

            <View className="flex-row flex-wrap gap-3 mb-6">
              {/* Image List */}
              {images.map((img, i) => (
                <View key={i} className="relative">
                  <Image
                    source={{ uri: img.uri }}
                    className="w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200"
                  />
                  <TouchableOpacity
                    onPress={() => removeImage(i)}
                    className="absolute -top-1 -right-1 bg-white shadow-sm border border-slate-100 w-6 h-6 rounded-full items-center justify-center"
                  >
                    <Ionicons name="close" size={14} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              ))}

              {/* Picker Button */}
              <TouchableOpacity
                onPress={pickImageHandler}
                activeOpacity={0.6}
                className="w-20 h-20 border-2 border-dashed border-slate-200 rounded-2xl items-center justify-center bg-slate-50"
              >
                <Ionicons name="add" size={24} color="#94a3b8" />
              </TouchableOpacity>
            </View>

            {/* SAVE BUTTON */}
            <TouchableOpacity
              onPress={handleSubmit(onSubmitHandler)}
              disabled={saving}
              activeOpacity={0.8}
              className={`py-4 rounded-2xl flex-row items-center justify-center shadow-lg ${
                saving ? "bg-slate-300" : "bg-primary-main shadow-indigo-200"
              }`}
            >
              {saving ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <>
                  <Ionicons name="save-outline" size={20} color="white" />
                  <Text className="text-white text-center font-bold text-base ml-2">
                    Save Changes
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="mt-4 py-4 items-center bg-slate-400  rounded-2xl"
            >
              <Text className="text-white font-bold text-xs uppercase tracking-widest">
                Discard Changes
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
