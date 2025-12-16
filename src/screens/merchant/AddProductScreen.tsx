import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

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
const CATEGORY_LIST: Category[] = [
  "Baby",
  "Child",
  "Unisex",
  "Men",
  "Women",
  "Shirt",
  "Pants",
  "Accessory",
];

const CATEGORY_GROUP_1: Category[] = [
  "Baby",
  "Child",
  "Unisex",
  "Men",
  "Women",
];

const CATEGORY_GROUP_2: Category[] = ["Shirt", "Pants", "Accessory"];

// components

export default function AddProductScreen() {
  const navigation: any = useNavigation();
  const { user } = useAppSelector((state) => state.auth);
  // submited triggerd error
  const [submitted, setSubmitted] = useState(false);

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

  // ai field to sugest
  const canSuggestPrice =
    watchAll.name.trim().length > 2 &&
    watchAll.description.trim().length > 3 &&
    categories.length >= 2 &&
    watchAll.condition !== null;

  // cek is merchant is verif / acc blom
  if (user?.merchantStatus !== "ACCEPTED") {
    return (
      <View className="flex-1 items-center justify-center bg-primary-bgmain px-6">
        <Text className="text-xl font-bold text-gray-800 mb-3">
          Merchant Verification Required
        </Text>
        <Text className="text-center text-gray-600 mb-6">
          Your merchant account is not verified yet.
        </Text>
        <TouchableOpacity
          className="bg-primary-main"
          onPress={() =>
            navigation.navigate("MerchantTabs", { screen: "Profile" })
          }
          style={{
            paddingVertical: 14,
            paddingHorizontal: 30,
            borderRadius: 40,
          }}
        >
          <Text className="text-white font-bold text-base">Go to Profile</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // category toggleHandler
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

  //TODO: kalau mau ucup bisa tambah camera
  // pick image product handler
  const pickImageHandler = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (result.canceled) return;

    const selected = result.assets;

    // VALIDASI: maksimal 4 gambar
    if (images.length + selected.length > 4) {
      alert("Maximum 4 images allowed");
      return;
    }

    // VALIDASI: format & size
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

  // ai sugest price
  const sugestPricehHanler = async () => {
    if (!canSuggestPrice) return;
    setValue("price", "Loading...");
    try {
      const ai = await suggestPrice({
        name: watchAll.name,
        description: watchAll.description,
        categories,
        condition: watchAll.condition,
      });
      setValue("price", String(ai.recommendedPrice));
    } catch {
      alert("Failed to get AI price, please try again");
      setValue("price", "");
    }
  };

  // Submit handler
  const onSubmitHandler = async (data: any) => {
    const group1Selected = data.categories.some((c) =>
      CATEGORY_GROUP_1.includes(c)
    );
    const group2Selected = data.categories.some((c) =>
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

    // image valid
    if (data.images.length === 0) {
      alert("Please upload at least 1 image");
      return;
    }

    if (data.images.length > 4) {
      alert("Maximum 4 images allowed");
      return;
    }

    // cateroies valid

    if (data.categories.length < 2) {
      alert("Please pick atleast 2 categories");
      return;
    }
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
      console.log(err);
      alert("Failed to create product");
    }
  };

  // valid
  const categoryGroup1Error = !categories.some((c) =>
    CATEGORY_GROUP_1.includes(c)
  );
  const categoryGroup2Error = !categories.some((c) =>
    CATEGORY_GROUP_2.includes(c)
  );

  return (
    <SafeAreaView>
      <ScrollView className="p-4 bg-primary-bgmain">
        <Text className="text-3xl font-extrabold mb-6 text-primary-main">
          Add New Product
        </Text>
        {/* Name */}
        <Controller
          control={control}
          name="name"
          rules={{
            required: "Product name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters",
            },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              {/* Label */}
              <Text
                className={`font-semibold mb-1 ${
                  error ? "text-red-600" : "text-gray-700"
                }`}
              >
                Product Name{" "}
                <Text className={error ? "text-gray-700" : "text-red-600"}>
                  *
                </Text>
              </Text>

              {/* Input */}
              <TextInput
                className={`bg-white p-3 rounded-xl shadow-md border ${
                  error ? "border-red-500" : "border-transparent"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Enter your product name"
              />

              {/* Error message */}
              {error && (
                <Text className="text-red-600 text-sm mb-4">
                  {error.message}
                </Text>
              )}
            </>
          )}
        />
        {/* deskripsi */}
        <Controller
          control={control}
          name="description"
          rules={{
            required: "Description is required",
            minLength: {
              value: 10,
              message: "Minimum 10 characters",
            },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              {/* Label */}
              <Text
                className={`font-semibold mt-5 mb-1 ${
                  error ? "text-red-600" : "text-gray-700"
                }`}
              >
                Description{" "}
                <Text className={error ? "text-gray-700" : "text-red-600"}>
                  *
                </Text>
              </Text>

              {/* Input */}
              <TextInput
                className={`bg-white p-3 rounded-xl shadow-md border ${
                  error ? "border-red-500" : "border-transparent"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Describe your product"
                multiline
                style={{ minHeight: 100, textAlignVertical: "top" }}
              />

              {/* Error message */}
              {error && (
                <Text className="text-red-600 text-sm mb-4">
                  {error.message}
                </Text>
              )}
            </>
          )}
        />
        {/* Color */}
        <Controller
          control={control}
          name="color"
          rules={{
            required: "Color is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters",
            },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              <Text
                className={`font-semibold mt-5 mb-1 ${
                  error ? "text-red-600" : "text-gray-700"
                }`}
              >
                Color{" "}
                <Text className={error ? "text-gray-700" : "text-red-600"}>
                  *
                </Text>
              </Text>

              <TextInput
                className={`bg-white p-3 rounded-xl shadow-md border ${
                  error ? "border-red-500" : "border-transparent"
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Enter product color"
              />

              {error && (
                <Text className="text-red-600 text-sm mb-4">
                  {error.message}
                </Text>
              )}
            </>
          )}
        />
        {/* Categories */}
        {/* GROUP 1 */}
        <Text
          className={`font-semibold mt-5 mb-2 ${
            submitted && categoryGroup1Error ? "text-red-600" : "text-gray-700"
          }`}
        >
          Gender / Age{" "}
          <Text
            className={
              submitted && categoryGroup1Error
                ? "text-gray-600"
                : "text-red-700"
            }
          >
            *
          </Text>
        </Text>
        {submitted && categoryGroup1Error && (
          <Text className="text-red-600 text-xs mb-2">
            Please pick at least 1 option
          </Text>
        )}

        <View className="flex-row flex-wrap gap-2 mb-4">
          {CATEGORY_GROUP_1.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => toggleCategory(cat)}
              className={`px-4 py-2 rounded-xl border shadow-sm ${
                categories.includes(cat)
                  ? "bg-primary-main border-primary-main"
                  : "bg-gray-100 border-gray-300"
              }`}
            >
              <Text
                className={`${
                  categories.includes(cat) ? "text-white" : "text-gray-700"
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* GROUP 2 */}
        <Text
          className={`font-semibold mb-2 ${
            submitted && categoryGroup2Error ? "text-red-600" : "text-gray-700"
          }`}
        >
          Item Type{" "}
          <Text
            className={
              submitted && categoryGroup2Error
                ? "text-gray-600"
                : "text-red-700"
            }
          >
            *
          </Text>
        </Text>
        {submitted && categoryGroup2Error && (
          <Text className="text-red-600 text-xs mb-2">
            Please pick at least 1 option
          </Text>
        )}

        <View className="flex-row flex-wrap gap-2 mb-4">
          {CATEGORY_GROUP_2.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => toggleCategory(cat)}
              className={`px-4 py-2 rounded-xl border shadow-sm ${
                categories.includes(cat)
                  ? "bg-primary-main border-primary-main"
                  : "bg-gray-100 border-gray-300"
              }`}
            >
              <Text
                className={`${
                  categories.includes(cat) ? "text-white" : "text-gray-700"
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
          rules={{ required: "Condition is required" }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              <Text
                className={`font-semibold mt-5 mb-2 ${
                  error ? "text-red-600" : "text-gray-700"
                }`}
              >
                Condition{" "}
                <Text className={error ? "text-gray-600" : "text-red-700"}>
                  *
                </Text>
              </Text>

              <View className="flex-row gap-3 mb-1">
                {["NEW", "USED"].map((c) => (
                  <TouchableOpacity
                    key={c}
                    onPress={() => onChange(c)}
                    className={`px-5 py-2 rounded-xl border shadow-sm ${
                      value === c
                        ? "bg-primary-main border-primary-main"
                        : "bg-gray-100 border-gray-300"
                    }`}
                  >
                    <Text
                      className={`${
                        value === c ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {error && (
                <Text className="text-red-600 text-sm mb-4">
                  {error.message}
                </Text>
              )}
            </>
          )}
        />
        {/* Price */}
        <Controller
          control={control}
          name="price"
          rules={{
            required: "Price is required",
            validate: (v) => {
              if (!/^[0-9]+$/.test(v)) return "Price must be a valid number";
              if (Number(v) <= 0) return "Price must be greater than 0";
              return true;
            },
          }}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              <Text
                className={`font-semibold mt-5 mb-1 ${
                  error ? "text-red-600" : "text-gray-700"
                }`}
              >
                Price{" "}
                <Text className={error ? "text-red-600" : "text-gray-700"}>
                  *
                </Text>
              </Text>

              <TextInput
                className={`bg-white p-3 rounded-xl shadow-md border ${
                  error ? "border-red-500" : "border-transparent"
                }`}
                value={value}
                onChangeText={(text) => {
                  // hanya allow angka
                  const numeric = text.replace(/[^0-9]/g, "");
                  onChange(numeric);
                }}
                keyboardType="numeric"
                placeholder="Enter price"
              />

              {error && (
                <Text className="text-red-600 text-sm mb-4">
                  {error.message}
                </Text>
              )}
            </>
          )}
        />

        {/* AI recommend */}
        <TouchableOpacity
          onPress={sugestPricehHanler}
          disabled={!canSuggestPrice}
          className={`mb-6 ${!canSuggestPrice ? "opacity-50" : "opacity-100"}`}
        >
          <View className="flex-row  mt-4 items-center justify-center bg-primary-main py-3 px-5 rounded-full shadow-md">
            <Text className="text-white font-bold text-base mr-2">
              Suggest Price
            </Text>

            <View className="bg-white/20 px-3 py-1 rounded-xl">
              <Text className="text-white font-semibold text-xs">
                AI POWERED
              </Text>
            </View>
          </View>
        </TouchableOpacity>
        {/* Image picker */}
        <Text className="font-semibold mb-2">Images *</Text>
        <TouchableOpacity
          onPress={pickImageHandler}
          className="border-2 border-dashed border-primary-main rounded-xl py-8 mb-4 flex items-center justify-center bg-white/40"
        >
          <Text className="text-primary-main font-semibold text-base">
            + Add Images
          </Text>
          <Text className="text-gray-500 text-xs mt-1">
            Max 4 images • JPG/PNG/WEBP • 2MB
          </Text>
        </TouchableOpacity>
        <View className="flex-row flex-wrap gap-3 mb-8">
          {images.map((img, i) => (
            <View key={i} className="relative">
              <Image
                source={{ uri: img.uri }}
                className="w-24 h-24 rounded-xl shadow-md"
              />

              {/* Remove button */}
              <TouchableOpacity
                onPress={() =>
                  setValue(
                    "images",
                    images.filter((_, idx) => idx !== i)
                  )
                }
                className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full flex items-center justify-center shadow"
              >
                <Text className="text-white text-xs font-bold">×</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
        {/* Submit */}
        <TouchableOpacity
          onPress={handleSubmit((data) => {
            setSubmitted(true);
            onSubmitHandler(data);
          })}
          disabled={isSubmitting}
          className={`bg-primary-main p-4 rounded-full shadow-md mb-10 ${
            isSubmitting ? "opacity-50" : "opacity-100"
          }`}
        >
          <Text className="text-white text-center font-bold text-lg">
            {isSubmitting ? "Saving..." : "Add Product"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
