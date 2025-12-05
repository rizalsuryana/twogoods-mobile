import "./global.css";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Image, View } from "react-native";
import Navigation from "./src/navigation";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Provider } from "react-redux";
import { store } from "./src/store/store";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import { SafeAreaView } from "react-native-safe-area-context";
import TabScreen from "./src/screens/TabScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [hasSeenOnBoarding, setHasSeenOnBoarding] = useState<boolean | null>(
    null
  );

  // useEffect(() => {
  //   const checkOnboarding = async () => {
  //     try {
  //       const value = await AsyncStorage.getItem("hasSeenOnboarding");
  //       setHasSeenOnBoarding(value === "true");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   checkOnboarding();
  // }, []);

  const [loaded] = useFonts({
    OpenSansBold: require("./assets/fonts/OpenSans-Bold.ttf"),
    OpenSansSemi: require("./assets/fonts/OpenSans-SemiBold.ttf"),
    OpenSansMedium: require("./assets/fonts/OpenSans-Medium.ttf"),
    OpenSansReguler: require("./assets/fonts/OpenSans-Regular.ttf"),
  });

  if (!loaded) return null;

  const handleFinishOnboarding = async () => {
    console.log("ini diklik");
    // await AsyncStorage.setItem("hasSeenOnboarding", "true");
    // setHasSeenOnBoarding(true);
  };

  // if (loading || hasSeenOnBoarding === null) {
  //   return (
  //     <Provider store={store}>
  //       <View className="items-center justify-center flex-1 bg-primary-main">
  //         <Image
  //           source={require("./assets/logo-2goods-putih.png")}
  //           style={{ width: 200, resizeMode: "contain" }}
  //         />
  //         <View className="absolute bottom-16">
  //           <ActivityIndicator color="#fff" size={60} />
  //         </View>
  //       </View>
  //     </Provider>
  //   );
  // }
  // if (!hasSeenOnBoarding) {
  //   return (
  //     <Provider store={store}>
  //       <WelcomeScreen onContinue={handleFinishOnboarding} />
  //     </Provider>
  //   );
  // }

  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
}
