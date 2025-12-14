import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import MerchantDashboardScreen from "../screens/merchant/MerchantDashboardScreen";

import React from "react";
import MerchantProfileScreen from "../screens/merchant/MerchantProfileScreen";
import OrderListScreen from "../screens/merchant/OrderListScreen";
import ProductListScreen from "../screens/merchant/ProductListScreen";

const Tab = createBottomTabNavigator();

export default function MerchantTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#6C63FF",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarStyle: {
          backgroundColor: "white",
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 0,
          elevation: 10,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: any = "home-outline";

          if (route.name === "MerchantDashboard") iconName = "home-outline";
          if (route.name === "ProductList") iconName = "cube-outline";
          if (route.name === "OrderList") iconName = "receipt-outline";
          if (route.name === "MerchantProfile") iconName = "person-outline";

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="MerchantDashboard"
        component={MerchantDashboardScreen}
      />
      <Tab.Screen name="ProductList" component={ProductListScreen} />
      <Tab.Screen name="OrderList" component={OrderListScreen} />
      <Tab.Screen name="MerchantProfile" component={MerchantProfileScreen} />
    </Tab.Navigator>
  );
}
