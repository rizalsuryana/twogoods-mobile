import {
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
  FlatList,
  ViewToken,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { DetailProductProps } from "../../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Dimensions } from "react-native";
import { colors } from "../../utils/color-theme";
import { Product } from "../../types/products";
import Loading from "../../components/Loading";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setError, setLoading } from "../../store/slice/uiSlice";
import { getProductById } from "../../services/product.service";
import Button from "../../components/Button";
import { MerchantProfile } from "../../types/users";
import { getInitialsName } from "../../utils/helper";
// import { productSeeder } from "../../seeder/Product";

const productSeeder: Product[] = [
  {
    id: 11,
    merchantId: 10,
    name: "Kaos Polos Hitam",
    description: "Kaos polos berkualitas, bahan katun premium.",
    price: 75000,
    categories: ["Adult", "Male", "Shirt"],
    color: "Black",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 12,
    merchantId: 11,
    name: "Celana Jeans Biru",
    description: "Celana jeans nyaman untuk dipakai sehari-hari.",
    price: 120000,
    categories: ["Adult", "Male", "Pants"],
    color: "Blue",
    condition: "USED",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 13,
    merchantId: 12,
    name: "Aksesoris Kalung",
    description: "Kalung modis cocok untuk semua usia.",
    price: 50000,
    categories: ["Adult", "Female", "Accessory"],
    color: "Silver",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 14,
    merchantId: 12,
    name: "Aksesoris Kalung",
    description: "Kalung modis cocok untuk semua usia.",
    price: 50000,
    categories: ["Adult", "Female", "Accessory"],
    color: "Silver",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 15,
    merchantId: 12,
    name: "Aksesoris Kalung",
    description: "Kalung modis cocok untuk semua usia.",
    price: 50000,
    categories: ["Adult", "Female", "Accessory"],
    color: "Silver",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 16,
    merchantId: 12,
    name: "Aksesoris Kalung",
    description: "Kalung modis cocok untuk semua usia.",
    price: 50000,
    categories: ["Adult", "Female", "Accessory"],
    color: "Silver",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
  {
    id: 17,
    merchantId: 12,
    name: "Aksesoris Kalung",
    description: "Kalung modis cocok untuk semua usia.",
    price: 50000,
    categories: ["Adult", "Female", "Accessory"],
    color: "Silver",
    condition: "NEW",
    images: [
      "https://picsum.photos/id/1004/800/600",
      "https://picsum.photos/id/1005/800/600",
      "https://picsum.photos/id/1011/800/600",
      "https://picsum.photos/id/1012/800/600",
      "https://picsum.photos/id/1013/800/600",
    ],
    available: true,
  },
];

type ViewableItemsChangedParams = {
  viewableItems: ViewToken[];
  changed: ViewToken[];
};

export default function ProductDetailScreen({
  navigation,
  route,
}: DetailProductProps) {
  const productId = route.params?.productId;

  const { width } = Dimensions.get("window");

  const dispatch = useAppDispatch();
  const merchants = useAppSelector((state) => state.merchant.listMerchant);

  const [product, setProduct] = useState<Product | null>(null);
  const [indexImageShow, setIndexImageShow] = useState(0);
  const [bageCart, setBageCart] = useState<number>(99);

  type MerchantInfo = Omit<MerchantProfile, "products">;

  const [merchant, setMerchant] = useState<MerchantInfo | null>(null);

  const viewConfigRef = useRef({
    viewAreaCoveragePercentThreshold: 90,
  });

  const onViewRef = useRef(({ viewableItems }: ViewableItemsChangedParams) => {
    if (viewableItems.length > 0) {
      setIndexImageShow(viewableItems[0].index ?? 0);
    }
  });

  const fetchProduct = async (id: number) => {
    try {
      dispatch(setLoading(true));

      const res = await getProductById(id);

      setProduct(res);
    } catch (error: any) {
      console.log("error : ", error);
      dispatch(setError("Failed to load product"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchProduct(productId!);

    setMerchant(merchant!);
  }, [productId]);

  useEffect(() => {
    if (!product || merchants!.length === 0) return;
    const foundMerchant =
      merchants!.find((m) => m.id === product.merchantId) ?? null;

    setMerchant(foundMerchant);
  }, [product, merchants]);

  const handleToCheckout = async () => {
    console.log("ini masuk");
  };
  const handleAddToCart = async () => {
    console.log("ini masuk");
  };

  const handleOnCart = () => navigation.navigate("Cart");

  if (!product) {
    return <Loading />;
  }

  const images =
    product.images.length > 0
      ? product.images.map((url) => ({ uri: url }))
      : [require("../../../assets/placeholder.jpg")];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <Header className="px-3 py-3" height="h-16">
        <View className="flex-row items-center w-full ">
          <Pressable onPress={() => navigation.goBack()}>
            <View className="px-3 py-[1px] bg-white rounded-lg">
              <Ionicons
                name="arrow-back-circle-sharp"
                color={colors.primaryMain}
                size={30}
              />
            </View>
          </Pressable>
          <View className="items-center flex-1">
            <Image
              source={require("../../../assets/logo.png")}
              style={{ width: 140 }}
              className="w-full h-7"
              resizeMode="contain"
            />
          </View>
          <View className="mr-5">
            <Button
              className=" !px-0 !py-0"
              icon={{
                lib: Ionicons,
                name: "cart-outline",
              }}
              sizeIcon={28}
              onPress={handleOnCart}
            />
            <View className="absolute items-center justify-center px-1 bg-red-500 rounded-full -right-3 -top-1">
              <Text className="text-sm font-semibold text-white">
                {bageCart}
              </Text>
            </View>
          </View>
        </View>
      </Header>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingBottom: 100,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <FlatList
            data={images}
            keyExtractor={(item, index) => {
              if (item.uri) return item.uri + index;
              return String(item) + index;
            }}
            horizontal
            pagingEnabled
            renderItem={({ item }) => (
              <Image
                source={item}
                className=""
                style={{
                  width: width,
                  height: 300,
                }}
                resizeMode="cover"
              />
            )}
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
            initialNumToRender={1}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
          />
          <View className="absolute bottom-0 left-0 right-0 flex-row items-center justify-center w-full h-8 ">
            {images.map((_, index) => {
              return (
                <View
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    indexImageShow === index ? "bg-white" : "bg-gray-500"
                  }`}
                  style={{ marginHorizontal: 3 }}
                />
              );
            })}
          </View>
        </View>
        <View className="flex-1 flex-grow pb-2 bg-primary-bgmain">
          <View className="px-5 pt-5 pb-3 bg-white">
            <Text className="text-3xl font-bold text-primary-main">
              Rp{product.price.toLocaleString("id-ID")}
            </Text>
            <Text className="mt-3 text-lg text-primary-textprimary">
              {product.name}
            </Text>
          </View>
          <View className="px-5 py-4 mt-2 bg-white">
            <Text className="text-2xl font-bold text-primary-textprimary">
              Product Details
            </Text>
            <View className="flex-row justify-between px-4 py-3 border-b border-gray-200">
              <Text className="text-base font-normal text-gray-700">
                Condition
              </Text>
              <Text className="text-base font-semibold text-primary-textprimary">
                {product.condition === "NEW" ? "New" : "Used"}
              </Text>
            </View>
            <View className="flex-row justify-between px-4 py-3 border-b border-gray-200">
              <Text className="text-base font-normal text-gray-700">
                Categories
              </Text>
              <Text className="text-base font-semibold text-primary-textprimary">
                {product.categories.join(", ")}
              </Text>
            </View>
            <View className="flex-row justify-between px-4 py-3 border-b border-gray-200">
              <Text className="text-base font-normal text-gray-700">Color</Text>
              <Text className="text-base font-semibold text-primary-textprimary">
                {product.color}
              </Text>
            </View>
            <View className="flex-row justify-between px-4 py-3 border-b border-gray-200">
              <Text className="text-base font-normal text-gray-700">
                Availability
              </Text>
              <Text className="text-base font-semibold text-primary-textprimary">
                {product.available ? "In Stock" : "Out of Stock"}
              </Text>
            </View>
            <View className=" mt-7">
              <Text className="text-2xl font-bold text-primary-textprimary">
                Product Descriptions
              </Text>
              <View className="px-4 mt-2 pb-7">
                <Text className="text-base font-normal text-primary-textprimary">
                  {product.description}
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            onPress={() =>
              navigation.navigate("MerchantProductProfile", {
                merchantId: product.merchantId,
              })
            }
          >
            <View className="justify-center gap-3 px-5 py-4 mt-2 bg-white ">
              <View className="flex-row items-center flex-1 gap-5 ">
                {merchant?.profilePicture !== null ? (
                  <Image
                    className="w-20 h-20 rounded-full"
                    source={{ uri: merchant?.profilePicture }}
                  />
                ) : (
                  <View className="items-center justify-center w-20 h-20 rounded-full bg-primary-main">
                    <Text className="text-white font-bold !text-3xl">
                      {getInitialsName(merchant.fullName)}
                    </Text>
                  </View>
                )}

                <View className="justify-center ">
                  <View className="gap-1">
                    <View className="flex-row items-center gap-1">
                      <Ionicons
                        name="storefront"
                        color={colors.primaryText}
                        size={21}
                      />
                      <Text className="text-2xl font-bold text-primary-textprimary">
                        {merchant?.fullName}
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="location" color={"red"} size={20} />
                      <Text className="text-sm font-semibold text-primary-textprimary">
                        {merchant?.location}
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="star" color={"#FFD700"} size={20} />
                      <Text className="text-sm font-semibold text-primary-textprimary">
                        {merchant?.rating.toFixed(1)} ({merchant?.totalReviews}{" "}
                        review)
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </Pressable>
        </View>
      </ScrollView>
      <View
        className="absolute bottom-0 left-0 right-0 flex-row items-center w-full h-24 gap-5 bg-white border-t justify-evenly border-t-gray-300 px-7"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 12,
        }}
      >
        <Button
          className="w-48 bg-white border-2 border-primary-main"
          onPress={handleToCheckout}
          label="Buy now"
          labelColor="text-primary-main"
          leftIcon={{
            lib: FontAwesome5,
            name: "money-bill-wave",
            color: `${colors.primaryMain}`,
          }}
          sizeIcon={22}
        />
        <Button
          className="w-48 bg-primary-main"
          onPress={handleAddToCart}
          label="Add to Cart"
          leftIcon={{
            lib: MaterialCommunityIcons,
            name: "cart-plus",
          }}
          sizeIcon={22}
        />
      </View>
    </SafeAreaView>
  );
}
