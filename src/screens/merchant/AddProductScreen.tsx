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

  // Access control: Only verified merchants can access this page
  if (user?.merchantStatus !== "ACCEPTED") {
    return (
      <View className="flex-1 items-center justify-center bg-primary-bgmain px-6">
        <Text className="text-xl font-bold text-gray-800 mb-3">
          Merchant Verification Required
        </Text>
        <Text className="text-center text-gray-600 mb-6">
          Your merchant account is not verified yet. Please complete
          verification to add products.
        </Text>

        <TouchableOpacity
          className="bg-primary-main"
          onPress={() =>
            navigation.navigate("MerchantTabs", { screen: "Profile" })
          }
          style={{
            // backgroundColor: "#6C63FF",
            paddingVertical: 14,
            paddingHorizontal: 30,
            borderRadius: 40,
            shadowColor: "#6C63FF",
            shadowOpacity: 0.3,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
          }}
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
        screen: "Products",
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
    <ScrollView className="p-5 bg-primary-bgmain">
      <Text className="text-3xl font-extrabold mb-6 text-primary-main">
        Add Product
      </Text>

      <Text className="font-semibold text-gray-700 mb-1">Name</Text>
      <TextInput
        className="bg-white p-3 rounded-2xl mb-5 shadow-md"
        value={name}
        onChangeText={setName}
        placeholder="Enter product name"
      />

      <Text className="font-semibold text-gray-700 mb-1">Description</Text>
      <TextInput
        className="bg-white p-3 rounded-2xl mb-5 shadow-md"
        value={description}
        onChangeText={setDescription}
        placeholder="Describe your product"
        multiline
      />

      <Text className="font-semibold text-gray-700 mb-2">
        Categories (min 2)
      </Text>
      <View className="flex-row flex-wrap gap-2 mb-5">
        {CATEGORY_LIST.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => toggleCategory(cat)}
            className={`px-4 py-2 rounded-full border shadow-sm ${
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

      <Text className="font-semibold text-gray-700 mb-2">Condition</Text>
      <View className="flex-row gap-3 mb-5">
        {["NEW", "USED"].map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setCondition(c as any)}
            className={`px-5 py-2 rounded-full border shadow-sm ${
              condition === c
                ? "bg-primary-main border-primary-main"
                : "bg-gray-100 border-gray-300"
            }`}
          >
            <Text
              className={`${condition === c ? "text-white" : "text-gray-700"}`}
            >
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className="font-semibold text-gray-700 mb-1">Price</Text>
      <TextInput
        className="bg-white p-3 rounded-2xl mb-3 shadow-md"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholder="Enter price"
      />

      <Text className="font-semibold text-gray-700 mb-1">Color</Text>
      <TextInput
        className="bg-white p-3 rounded-2xl mb-5 shadow-md"
        value={color}
        onChangeText={setColor}
        placeholder="Enter product color"
      />

      <TouchableOpacity
        onPress={handleSuggestPrice}
        disabled={!canSuggestPrice || loadingPrice}
        activeOpacity={0.8}
        className="mb-6"
        style={{
          opacity: !canSuggestPrice || loadingPrice ? 0.6 : 1,
        }}
      >
        <View
          style={{
            paddingVertical: 14,
            paddingHorizontal: 20,
            borderRadius: 50,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#6C63FF",
            shadowColor: "#6C63FF",
            shadowOpacity: 0.3,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.2)",
          }}
        >
          {loadingPrice ? (
            <>
              <ActivityIndicator color="white" />
              <Text className="text-white font-bold text-base ml-2">
                Loading price...
              </Text>
            </>
          ) : (
            <>
              <Text className="text-white font-bold text-base mr-2">
                Suggest Price
              </Text>
              <View
                style={{
                  backgroundColor: "rgba(255,255,255,0.25)",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 20,
                  shadowColor: "#fff",
                  shadowOpacity: 0.4,
                  shadowRadius: 6,
                }}
              >
                <Text className="text-white font-semibold text-xs">AI</Text>
              </View>
            </>
          )}
        </View>
      </TouchableOpacity>

      <Text className="font-semibold text-gray-700 mb-2">Images</Text>
      <TouchableOpacity
        onPress={pickImages}
        className="bg-primary-main p-4 rounded-2xl mb-4 shadow-md"
      >
        <Text className="text-white text-center font-semibold">
          Pick Images
        </Text>
      </TouchableOpacity>

      <View className="flex-row flex-wrap gap-3 mb-8">
        {images.map((img, i) => (
          <Image
            key={i}
            source={{ uri: img.uri }}
            className="w-24 h-24 rounded-xl shadow-md"
          />
        ))}
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-green-600 p-4 rounded-2xl shadow-md mb-10"
      >
        <Text className="text-white text-center font-bold text-lg">
          {loading ? "Saving..." : "Create Product"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
