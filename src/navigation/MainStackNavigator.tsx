import { View, Text } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainStackParamList } from "../types/navigation";
import MainTabNavigator from "./MainTabNavigator";
import ProductsScreen from "../screens/product/ProductsScreen";
import ProductDetailScreen from "../screens/product/ProductDetailScreen";
import CartScreen from "../screens/cart/CartScreen";
import CheckoutScreen from "../screens/cart/CheckoutScreen";
import MerchantProductScreen from "../screens/product/MerchantProductScreen";
import SearchScreen from "../screens/etc/SearchScreen";

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen
        name="MerchantProductProfile"
        component={MerchantProductScreen}
      />
      <Stack.Screen
        options={{ animation: "none" }}
        name="SearchProducts"
        component={SearchScreen}
      />
    </Stack.Navigator>
  );
}
