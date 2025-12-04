import "./global.css";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RegisterScreen from "./src/screens/RegisterScreen";
import LoginScreen from "./src/screens/LoginScreen";

export default function App() {
  const [loaded] = useFonts({
    OpenSansBold: require("./assets/fonts/OpenSans-Bold.ttf"),
    OpenSansSemi: require("./assets/fonts/OpenSans-SemiBold.ttf"),
    OpenSansMedium: require("./assets/fonts/OpenSans-Medium.ttf"),
    OpenSansReguler: require("./assets/fonts/OpenSans-Regular.ttf"),
  });

  if (!loaded) return null;

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain">
      <StatusBar style="auto" />
      <LoginScreen />
    </SafeAreaView>
  );
}
