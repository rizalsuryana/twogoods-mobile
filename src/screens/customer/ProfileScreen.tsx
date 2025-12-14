import { View, Text, Pressable, Alert } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setLoading } from "../../store/slice/uiSlice";
import { setLogout } from "../../store/slice/authSlice";
import { logout } from "../../services/auth.service";
import Button from "../../components/Button";
import { CommonActions, useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();
  const loading = useAppSelector((state) => state.ui.isLoading);

  const handleLogout = async () => {
    try {
      dispatch(setLoading(true));
      await logout();

      await dispatch(setLogout());

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Login" }],
        })
      );
    } catch (error) {
      Alert.alert("Logout Failed", "Something went wrong while logging out.");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <SafeAreaView className="items-center justify-center flex-1">
      <Button
        label="Logout"
        className="!rounded-lg bg-primary-main"
        onPress={handleLogout}
      />
    </SafeAreaView>
  );
}
