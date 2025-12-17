import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MainTabParamList } from "../types/navigation";
import HomeScreen from "../screens/home/HomeScreen";
import { Ionicons } from "@expo/vector-icons";
import ProfileScreen from "../screens/customer/ProfileScreen";
import ProductsScreen from "../screens/product/ProductsScreen";
import BlankScreen from "../screens/BlankScreen";
import AiRecomScreen from "../screens/home/AiRecomScreen";
import WistlistScreen from "../screens/customer/WistlistScreen";
import TransactionScreen from "../screens/transaction/TransactionScreen";
import React from "react";
import HistoryScreen from "../screens/transaction/HistoryScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#603678",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: { backgroundColor: "white" },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home-outline";

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "History") {
            iconName = focused ? "receipt" : "receipt-outline";
          } else if (route.name === "Transaction") {
            iconName = focused ? "newspaper" : "newspaper-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        listeners={({ navigation }) => ({
          tabPress: () => {
            navigation.navigate("Home", { reset: true });
          },
        })}
      />
      <Tab.Screen name="Transaction" component={TransactionScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
