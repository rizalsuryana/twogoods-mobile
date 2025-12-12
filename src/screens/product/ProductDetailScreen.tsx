import { View, Text, Pressable, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { DetailProductProps } from "../../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../utils/color-theme";
import { Product } from "../../types/products";
import Loading from "../../components/Loading";
import { useAppDispatch } from "../../store/hooks";
import { setError, setLoading } from "../../store/slice/uiSlice";
import { getProductById } from "../../services/product.service";

export default function ProductDetailScreen({
  navigation,
  route,
}: DetailProductProps) {
  const productId = route.params?.productId;

  const dispatch = useAppDispatch();

  const [product, setProduct] = useState<Product | null>(null);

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
  }, [productId]);

  if (!product) {
    return <Loading />;
  }
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <Header className="px-3 py-3">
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
                className="w-full -ml-16 h-7"
                resizeMode="contain"
              />
            </View>
          </View>
          <View className="flex-row items-center px-5 mt-14"></View>
        </Header>
        <View className="flex-1">
          <Text>{product.description}</Text>
          <Text>{product.name}</Text>
          <Text>{product.id}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
