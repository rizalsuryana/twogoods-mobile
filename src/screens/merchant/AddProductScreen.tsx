import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../../store/hooks";
import { useForm, Controller } from "react-hook-form";
import {
  createProduct,
  uploadProductImages,
  suggestPrice,
} from "../../services/product.service";
import { Category } from "../../types/products";
import { SafeAreaView } from "react-native-safe-area-context";

const CATEGORY_GROUP_1: Category[] = [
  "Baby",
  "Child",
  "Unisex",
  "Men",
  "Women",
];

const CATEGORY_GROUP_2: Category[] = ["Shirt", "Pants", "Accessory"];

export default function AddProductScreen() {
  const navigation: any = useNavigation();
  const me = useAppSelector((state) => state.auth.me);
  const [submitted, setSubmitted] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      color: "",
      price: "",
      condition: "NEW",
      categories: [] as Category[],
      images: [] as any[],
    },
  });

  const watchAll = watch();
  const categories = watch("categories");
  const images = watch("images");

  const canSuggestPrice =
    watchAll.name.trim().length > 2 &&
    watchAll.description.trim().length > 3 &&
    categories.length >= 2 &&
    watchAll.condition !== null;

  if (me?.merchantProfile?.isVerified !== "ACCEPTED") {
    return (
      <View className="items-center justify-center flex-1 px-8 bg-primary-bgmain">
        <View className="bg-white p-8 rounded-[40px] items-center shadow-sm border border-slate-100">
          <Ionicons name="lock-closed" size={48} color="#6366F1" />
          <Text className="mt-4 mb-2 text-xl font-bold text-gray-800">
            Verification Required
          </Text>
          <Text className="mb-8 text-center text-gray-500">
            Your merchant account is not verified yet.
          </Text>
          <TouchableOpacity
            className="bg-primary-main w-full py-4 rounded-[30px]"
            onPress={() =>
              navigation.navigate("MerchantTabs", { screen: "Profile" })
            }
          >
            <Text className="font-bold text-center text-white">
              Go to Profile
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const toggleCategory = (cat: Category) => {
    const current = getValues("categories") || [];
    if (current.includes(cat)) {
      setValue(
        "categories",
        current.filter((c) => c !== cat),
        { shouldValidate: true }
      );
    } else {
      setValue("categories", [...current, cat], { shouldValidate: true });
    }
  };

  const pickImageHandler = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (result.canceled) return;
    const selected = result.assets;

    if (images.length + selected.length > 2) {
      alert("Maximum 4 images allowed");
      return;
    }

    for (let img of selected) {
      const ext = img.fileName?.split(".").pop()?.toLowerCase();
      const allowed = ["jpg", "jpeg", "png", "webp"];
      if (!allowed.includes(ext || "")) {
        alert("Only JPG, JPEG, PNG, or WEBP formats are allowed");
        return;
      }
      if (img.fileSize && img.fileSize > 2 * 1024 * 1024) {
        alert("Each image must be under 2MB");
        return;
      }
    }

    const mapped = selected.map((a) => ({
      uri: a.uri,
      fileName: a.fileName,
      type: a.mimeType,
      fileSize: a.fileSize,
    }));
    setValue("images", [...images, ...mapped], { shouldValidate: true });
  };

  const sugestPricehHanler = async () => {
    if (!canSuggestPrice) return;

    setAiLoading(true);
    setValue("price", "Loading...");

    try {
      const ai = await suggestPrice({
        name: watchAll.name,
        description: watchAll.description,
        categories,
        condition: watchAll.condition,
      });

      setValue("price", String(ai.recommendedPrice));
    } catch (err) {
      alert("Failed to get AI price, please try again");
      setValue("price", "");
    } finally {
      setAiLoading(false);
    }
  };

  const onSubmitHandler = async (data: any) => {
    const group1Selected = data.categories.some((c: any) =>
      CATEGORY_GROUP_1.includes(c)
    );
    const group2Selected = data.categories.some((c: any) =>
      CATEGORY_GROUP_2.includes(c)
    );

    if (!group1Selected) {
      alert("Please select at least 1 category from Gender/Age");
      return;
    }
    if (!group2Selected) {
      alert("Please select at least 1 category from Item Type");
      return;
    }
    if (data.images.length === 0) {
      alert("Please upload at least 1 image");
      return;
    }
    if (data.images.length > 2) {
      alert("Maximum 4 images allowed");
      return;
    }
    if (data.categories.length < 2) {
      alert("Please pick atleast 2 categories");
      return;
    }

    setSaving(true);
    try {
      const product = await createProduct({
        name: data.name,
        description: data.description,
        categories: data.categories,
        condition: data.condition,
        price: Number(data.price),
        color: data.color || "Default",
      });
      if (data.images.length > 0) {
        await uploadProductImages(product.id, data.images);
      }
      alert("Product created");
      navigation.navigate("MerchantTabs", {
        screen: "Products",
        params: { refresh: true },
      });
    } catch (err) {
      alert("Failed to create product");
    } finally {
      setSaving(false);
    }
  };

  const categoryGroup1Error = !categories.some((c) =>
    CATEGORY_GROUP_1.includes(c)
  );
  const categoryGroup2Error = !categories.some((c) =>
    CATEGORY_GROUP_2.includes(c)
  );

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain">
      <ScrollView showsVerticalScrollIndicator={false} className="p-5">
        <Text className="mb-6 text-3xl font-black tracking-tight text-primary-main">
          Add New Product
        </Text>

        {/* Name Input */}
        <Controller
          control={control}
          name="name"
          rules={{
            required: "Product name is required",
            minLength: { value: 3, message: "Minimum 3 characters" },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <View className="mb-5">
              <Text
                className={`font-bold mb-2 ${
                  error ? "text-red-600" : "text-slate-700"
                }`}
              >
                Product Name <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                className={`bg-white p-4 rounded-2xl shadow-sm border ${
                  error ? "border-red-500" : "border-slate-100"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Enter your product name"
              />
              {error && (
                <Text className="mt-1 ml-1 text-xs text-red-600">
                  {error.message}
                </Text>
              )}
            </View>
          )}
        />

        {/* Description Input */}
        <Controller
          control={control}
          name="description"
          rules={{
            required: "Description is required",
            minLength: { value: 10, message: "Minimum 10 characters" },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <View className="mb-5">
              <Text
                className={`font-bold mb-2 ${
                  error ? "text-red-600" : "text-slate-700"
                }`}
              >
                Description <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                className={`bg-white p-4 rounded-2xl shadow-sm border ${
                  error ? "border-red-500" : "border-slate-100"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Describe your product details..."
                multiline
                style={{ minHeight: 100, textAlignVertical: "top" }}
              />
              {error && (
                <Text className="mt-1 ml-1 text-xs text-red-600">
                  {error.message}
                </Text>
              )}
            </View>
          )}
        />

        {/* Color Input */}
        <Controller
          control={control}
          name="color"
          rules={{ required: "Color is required" }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <View className="mb-5">
              <Text
                className={`font-bold mb-2 ${
                  error ? "text-red-600" : "text-slate-700"
                }`}
              >
                Color <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                className={`bg-white p-4 rounded-2xl shadow-sm border ${
                  error ? "border-red-500" : "border-slate-100"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Enter product color"
              />
            </View>
          )}
        />

        {/* Group 1 Categories */}
        <Text
          className={`font-bold mt-2 mb-3 ${
            submitted && categoryGroup1Error ? "text-red-600" : "text-slate-700"
          }`}
        >
          Gender / Age <Text className="text-red-600">*</Text>
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-4">
          {CATEGORY_GROUP_1.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => toggleCategory(cat)}
              className={`px-4 py-2.5 rounded-xl border ${
                categories.includes(cat)
                  ? "bg-primary-main border-primary-main"
                  : "bg-white border-slate-200"
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  categories.includes(cat) ? "text-white" : "text-slate-500"
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Group 2 Categories */}
        <Text
          className={`font-bold mb-3 ${
            submitted && categoryGroup2Error ? "text-red-600" : "text-slate-700"
          }`}
        >
          Item Type <Text className="text-red-600">*</Text>
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-6">
          {CATEGORY_GROUP_2.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => toggleCategory(cat)}
              className={`px-4 py-2.5 rounded-xl border ${
                categories.includes(cat)
                  ? "bg-primary-main border-primary-main"
                  : "bg-white border-slate-200"
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  categories.includes(cat) ? "text-white" : "text-slate-500"
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Condition */}
        <Controller
          control={control}
          name="condition"
          render={({ field: { value, onChange } }) => (
            <View className="mb-6">
              <Text className="mb-3 font-bold text-slate-700">
                Condition <Text className="text-red-600">*</Text>
              </Text>
              <View className="flex-row gap-3">
                {["NEW", "USED"].map((c) => (
                  <TouchableOpacity
                    key={c}
                    onPress={() => onChange(c)}
                    className={`flex-1 py-3 rounded-2xl border ${
                      value === c
                        ? "bg-primary-main border-primary-main"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <Text
                      className={`text-center font-bold ${
                        value === c ? "text-white" : "text-slate-500"
                      }`}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        />

        {/* Price */}
        <Controller
          control={control}
          name="price"
          rules={{ required: "Price is required" }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <View className="mb-2">
              <Text
                className={`font-bold mb-2 ${
                  error ? "text-red-600" : "text-slate-700"
                }`}
              >
                Price (Rp) <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                className={`bg-white p-4 rounded-2xl shadow-sm border ${
                  error ? "border-red-500" : "border-slate-100"
                }`}
                value={value}
                onChangeText={(text) => onChange(text.replace(/[^0-9]/g, ""))}
                keyboardType="numeric"
                placeholder="Enter price"
              />
            </View>
          )}
        />

        {/* AI Suggestion Button */}
        <TouchableOpacity
          onPress={sugestPricehHanler}
          disabled={!canSuggestPrice || aiLoading}
          className={`mt-4 mb-8 rounded-2xl overflow-hidden ${
            !canSuggestPrice || aiLoading ? "opacity-40" : ""
          }`}
        >
          <View className="flex-row items-center justify-center px-6 py-4 bg-slate-900">
            {aiLoading ? (
              <ActivityIndicator size="small" color="#A5B4FC" />
            ) : (
              <>
                <Ionicons name="sparkles" size={18} color="#A5B4FC" />
                <Text className="ml-2 font-bold text-white">
                  Suggest Price with AI
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* Image Picker */}
        <Text className="mb-3 font-bold text-slate-700">
          Product Images <Text className="text-red-600">*</Text>
        </Text>
        <TouchableOpacity
          onPress={pickImageHandler}
          className="border-2 border-dashed border-slate-300 rounded-[24px] py-10 items-center justify-center bg-white mb-4"
        >
          <Ionicons name="camera-outline" size={32} color="#94A3B8" />
          <Text className="mt-2 font-bold text-slate-400">Add Images</Text>
          <Text className="text-slate-400 text-[10px] mt-1">
            Max 2 • 2MB • JPG/PNG/WEBP
          </Text>
        </TouchableOpacity>

        <View className="flex-row flex-wrap gap-3 mb-10">
          {images.map((img, i) => (
            <View key={i} className="relative shadow-sm">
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
                className="absolute items-center justify-center w-6 h-6 bg-red-500 border-2 border-white rounded-full -top-2 -right-2"
              >
                <Text className="text-white text-[10px] font-bold">✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit((data) => {
            setSubmitted(true);
            onSubmitHandler(data);
          })}
          disabled={isSubmitting}
          className="bg-primary-main p-5 rounded-[24px] shadow-lg shadow-primary-main/30 mb-14"
        >
          {saving ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Text className="text-lg font-black text-center text-white">
              ADD PRODUCT
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
