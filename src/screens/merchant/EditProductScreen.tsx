import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useNavigation } from "@react-navigation/native";

type EditProductRoute = { params: { id: number } };
type EditProductScreenProps = {
  route: RouteProp<EditProductRoute, "params">;
};
import {
  getProductById,
  updateProduct,
  uploadProductImages,
} from "../../services/product.service";
import { EditProductForm } from "../../types/products";

export default function EditProductScreen({ route }: EditProductScreenProps) {
  const { id } = route.params;
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { control, handleSubmit, setValue, watch } = useForm<EditProductForm>({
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

  type EditImage = {
    uri: string;
    fileName?: string | null;
    type?: string;
    existing?: boolean;
  };

  const images = watch("images");

  // Load product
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
          product.images.map((img) => ({
            uri: img.imageUrl,
            existing: true,
          }))
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const pickImageHandler = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (result.canceled) return;

    const selected = result.assets.map((a) => ({
      uri: a.uri,
      fileName: a.fileName,
      type: a.mimeType,
    }));

    setValue("images", [...images, ...selected]);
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

      alert("Product updated");
      navigation.goBack();
    } catch (err) {
      alert("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain">
      <ScrollView className="p-5">
        <Text className="text-3xl font-black text-primary-main mb-6">
          Edit Product
        </Text>

        {/* Toggle Availability */}
        <Controller
          control={control}
          name="isAvailable"
          render={({ field: { value, onChange } }) => (
            <TouchableOpacity
              onPress={() => onChange(!value)}
              className={`p-4 rounded-2xl mb-5 ${
                value ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <Text
                className={`font-bold text-center ${
                  value ? "text-green-700" : "text-red-700"
                }`}
              >
                {value ? "AVAILABLE" : "SOLD OUT"}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* Name */}
        <Controller
          control={control}
          name="name"
          render={({ field: { value, onChange } }) => (
            <TextInput
              className="bg-white p-4 rounded-2xl mb-4"
              value={value}
              onChangeText={onChange}
              placeholder="Product name"
            />
          )}
        />

        {/* Description */}
        <Controller
          control={control}
          name="description"
          render={({ field: { value, onChange } }) => (
            <TextInput
              className="bg-white p-4 rounded-2xl mb-4"
              value={value}
              onChangeText={onChange}
              placeholder="Description"
              multiline
              style={{ minHeight: 100 }}
            />
          )}
        />

        {/* Price */}
        <Controller
          control={control}
          name="price"
          render={({ field: { value, onChange } }) => (
            <TextInput
              className="bg-white p-4 rounded-2xl mb-4"
              value={value}
              onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ""))}
              placeholder="Price"
              keyboardType="numeric"
            />
          )}
        />

        {/* Images */}
        <TouchableOpacity
          onPress={pickImageHandler}
          className="border-2 border-dashed border-slate-300 rounded-[24px] py-10 items-center justify-center bg-white mb-4"
        >
          <Ionicons name="camera-outline" size={32} color="#94A3B8" />
          <Text className="text-slate-400 font-bold mt-2">Add Images</Text>
        </TouchableOpacity>

        <View className="flex-row flex-wrap gap-3 mb-10">
          {images.map((img, i) => (
            <View key={i} className="relative">
              <Image
                source={{ uri: img.uri }}
                className="w-24 h-24 rounded-2xl bg-slate-200"
              />
              <TouchableOpacity
                onPress={() =>
                  setValue(
                    "images",
                    images.filter((_, idx) => idx !== i)
                  )
                }
                className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full items-center justify-center"
              >
                <Text className="text-white text-[10px] font-bold">✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Save */}
        <TouchableOpacity
          onPress={handleSubmit(onSubmitHandler)}
          className="bg-primary-main p-5 rounded-[24px] mb-14"
        >
          {saving ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Text className="text-white text-center font-black text-lg">
              SAVE CHANGES
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
