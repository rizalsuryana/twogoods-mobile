import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import WelcomeScreen from "./src/screens/auth/WelcomeScreen";
import Loading from "./src/components/Loading";
import SplashScreen from "./src/screens/etc/SplashScreen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setLogin } from "./src/store/slice/authSlice";
import { storage } from "./src/utils/storage";
import { useAppDispatch, useAppSelector } from "./src/store/hooks";
import { RootState } from "./src/store/store";
import Navigation from "./src/navigation";

export default function Root() {
  const [loading, setLoading] = useState(true);
  const [splashTime, setSplashTime] = useState(true);
  const [hasSeenOnBoarding, setHasSeenOnBoarding] = useState<boolean | null>(
    null
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    setTimeout(() => {
      setSplashTime(false);
    }, 3000);

    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem("hasSeenOnboarding");
        setHasSeenOnBoarding(value === "true");
      } finally {
        setLoading(false);
      }
    };
    const checkLogin = async () => {
      const token = await storage.getToken();
      const user = await storage.getUser();

      if (token && user) {
        dispatch(setLogin(user));
      }

      setLoading(false);
    };

    checkLogin();
    checkOnboarding();
  }, []);

  const handleFinishOnboarding = async () => {
    await AsyncStorage.setItem("hasSeenOnboarding", "true");
    setHasSeenOnBoarding(true);
  };

  if (splashTime) {
    return <SplashScreen />;
  }

  if (loading || hasSeenOnBoarding === null) {
    return <Loading />;
  }
  if (!hasSeenOnBoarding) {
    return <WelcomeScreen onContinue={handleFinishOnboarding} />;
  }

  return <Navigation />;
}
