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
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../../store/hooks";

import {
  createProduct,
  uploadProductImages,
  suggestPrice,
} from "../../services/product.service";

import { Category } from "../../types/products";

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

export default function AddProductScreen() {
  const navigation: any = useNavigation();
  const { user } = useAppSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [condition, setCondition] = useState<"NEW" | "USED">("NEW");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingPrice, setLoadingPrice] = useState(false);

  const canSuggestPrice =
    name.trim().length > 0 &&
    description.trim().length > 0 &&
    categories.length >= 2 &&
    condition !== null;

  if (user?.merchantStatus !== "ACCEPTED") {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 px-6">
        <Text className="text-2xl font-extrabold text-primary-main mb-3">
          Merchant Verification Required
        </Text>
        <Text className="text-center text-gray-600 mb-8 text-base">
          Your merchant account is not verified yet. Please complete
          verification to add products.
        </Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("MerchantTabs", { screen: "MerchantProfile" })
          }
          className="bg-primary-main px-10 py-4 rounded-3xl shadow-xl shadow-primary-main/30"
        >
          <Text className="text-white font-bold text-base">Go to Profile</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const toggleCategory = (cat: Category) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const pickImages = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (!result.canceled) {
      const selected = result.assets.map((a) => ({
        uri: a.uri,
        fileName: a.fileName,
        type: a.mimeType,
      }));
      setImages([...images, ...selected]);
    }
  };

  const handleSuggestPrice = async () => {
    if (!canSuggestPrice || loadingPrice) return;

    setLoadingPrice(true);

    try {
      const ai = await suggestPrice({
        name,
        description,
        categories,
        condition,
      });

      setPrice(String(ai.recommendedPrice));
    } catch (err) {
      alert("Failed to get AI price");
    } finally {
      setLoadingPrice(false);
    }
  };

  const handleSubmit = async () => {
    if (categories.length < 2) {
      alert("Minimal pilih 2 kategori");
      return;
    }

    setLoading(true);

    try {
      const product = await createProduct({
        name,
        description,
        categories,
        condition,
        price: Number(price),
        color: color || "Default",
      });

      if (images.length > 0) {
        await uploadProductImages(product.id, images);
      }

      alert("Product created");

      navigation.navigate("MerchantTabs", {
        screen: "ProductList",
        params: { refresh: true },
      });
    } catch (err) {
      console.log(err);
      alert("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="p-5 bg-white">
      <Text className="text-4xl font-extrabold mb-8 text-gray-900 border-b pb-2 border-gray-100">
        New Listing
      </Text>

      {/* INPUT FIELDS */}
      <View className="space-y-6">
        <View>
          <Text className="font-bold text-gray-700 mb-2 text-base tracking-wider">Product Name</Text>
          <TextInput
            className="bg-gray-50 p-4 rounded-xl shadow-inner border border-gray-200 focus:border-primary-500 text-gray-800 text-base"
            value={name}
            onChangeText={setName}
            placeholder="E.g., Premium Leather Jacket"
            placeholderTextColor="#A1A1AA"
          />
        </View>

        <View>
          <Text className="font-bold text-gray-700 mb-2 text-base tracking-wider">Description</Text>
          <TextInput
            className="bg-gray-50 p-4 rounded-xl shadow-inner border border-gray-200 focus:border-primary-500 h-32 text-gray-800 text-base"
            value={description}
            onChangeText={setDescription}
            placeholder="A detailed description helps buyers..."
            placeholderTextColor="#A1A1AA"
            multiline
            textAlignVertical="top"
          />
        </View>
        
        {/* FIELD BARU: COLOR/VARIANT - Dipindahkan ke sini */}
        <View>
          <Text className="font-bold text-gray-700 mb-2 text-base tracking-wider">Color/Variant</Text>
          <TextInput
            className="bg-gray-50 p-4 rounded-xl shadow-inner border border-gray-200 focus:border-primary-500 text-gray-800 text-base"
            value={color}
            onChangeText={setColor}
            placeholder="Black, Navy Blue, etc."
            placeholderTextColor="#A1A1AA"
          />
        </View>
      </View>

      {/* CATEGORIES - GAYA CHIP CARD DENGAN SHADOW */}
      <View className="mt-6">
        <Text className="font-bold text-gray-700 mb-3 text-base tracking-wider">
          Categories (Select min 2)
        </Text>
        <View className="flex-row flex-wrap gap-3">
          {CATEGORY_LIST.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => toggleCategory(cat)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 border ${
                categories.includes(cat)
                  ? "bg-primary-main border-primary-main shadow-lg shadow-primary-main/30" 
                  : "bg-white border-gray-200 shadow-md shadow-gray-100/50"
              }`}
            >
              <Text
                className={`font-semibold text-sm ${
                  categories.includes(cat) ? "text-white" : "text-gray-700"
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* CONDITION */}
      <View className="mt-6">
        <Text className="font-bold text-gray-700 mb-3 text-base tracking-wider">Condition</Text>
        <View className="flex-row gap-3">
          {["NEW", "USED"].map((c) => (
            <TouchableOpacity
              key={c}
              onPress={() => setCondition(c as any)}
              className={`flex-1 items-center px-5 py-3 rounded-xl border transition-colors duration-300 ${
                condition === c
                  ? "bg-primary-main border-primary-main shadow-lg shadow-primary-main/40" 
                  : "bg-white border-gray-300"
              }`}
            >
              <Text
                className={`font-bold text-base ${condition === c ? "text-white" : "text-gray-700"}`}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* PRICE */}
      <View className="mt-6">
        <Text className="font-bold text-gray-700 mb-2 text-base tracking-wider">Price (IDR)</Text>
        <TextInput
          className="bg-gray-50 p-4 rounded-xl shadow-inner border border-gray-200 focus:border-primary-500 text-gray-800 text-base"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          placeholder="250000"
          placeholderTextColor="#A1A1AA"
        />
      </View>

      {/* SUGGEST PRICE BUTTON (AI) */}
      <TouchableOpacity
        onPress={handleSuggestPrice}
        disabled={!canSuggestPrice || loadingPrice}
        activeOpacity={0.8}
        className={`mt-6 mb-8 ${
          !canSuggestPrice || loadingPrice ? "opacity-50" : "opacity-100"
        }`}
      >
        <View
          className="p-4 rounded-full flex-row justify-center items-center bg-primary-main shadow-2xl shadow-primary-main/50"
        >
          {loadingPrice ? (
            <>
              <ActivityIndicator color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Calculating Best Price...
              </Text>
            </>
          ) : (
            <>
              <Text className="text-white font-bold text-lg mr-3">
                AI Price Recommendation
              </Text>
              <View
                className="bg-white/30 px-3 py-1 rounded-2xl"
              >
                <Text className="text-white font-extrabold text-xs">AI POWERED</Text>
              </View>
            </>
          )}
        </View>
      </TouchableOpacity>

      {/* IMAGE UPLOAD */}
      <View className="mt-4">
        <Text className="font-bold text-gray-700 mb-3 text-base tracking-wider">Product Images</Text>
        <TouchableOpacity
          onPress={pickImages}
          className="bg-gray-100 border-2 border-dashed border-gray-300 p-8 rounded-xl mb-4"
        >
          <Text className="text-primary-main text-center font-bold text-base">
            + Upload High-Quality Photos
          </Text>
        </TouchableOpacity>
      </View>
      
      <View className="flex-row flex-wrap gap-3 mb-12">
        {images.map((img, i) => (
          <Image
            key={i}
            source={{ uri: img.uri }}
            className="w-24 h-24 rounded-lg shadow-lg shadow-gray-300/50 object-cover"
          />
        ))}
      </View>

      {/* SUBMIT BUTTON */}
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-green-600 p-5 rounded-3xl shadow-2xl shadow-green-500/50 mb-10"
      >
        <Text className="text-white text-center font-extrabold text-xl">
          {loading ? "Listing Product..." : "Create Product Listing"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}