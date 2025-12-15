import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./AppNavigator";
import React from "react";

export default function Navigation() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
