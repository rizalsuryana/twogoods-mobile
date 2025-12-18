import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateUserPassword } from "../../services/user.service";
import { clearApiToken } from "../../services/api";
import { setLogout } from "../../store/slice/authSlice";

export default function ChangePasswordScreen() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  // Ambil userId langsung dari Redux me
  const me = useAppSelector((state) => state.auth.me);

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = async () => {
    if (!password.trim()) {
      Alert.alert("Error", "Password cannot be empty");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    if (!me?.id) {
      Alert.alert("Error", "User session not found");
      return;
    }

    try {
      setLoading(true);
      await updateUserPassword(me.id, password);

      Alert.alert(
        "Success",
        "Password updated successfully. Please login again.",
        [
          {
            text: "OK",
            onPress: async () => {
              await clearApiToken();
              dispatch(setLogout());
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: "Login" }],
                })
              );
            },
          },
        ]
      );
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to update password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="px-6 pt-12 pb-4 flex-row items-center">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="#1e293b" />
          </TouchableOpacity>
          <Text className="ml-4 text-xl font-bold text-slate-900">
            Change Password
          </Text>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 px-8 pt-10"
        >
          <View className="items-center mb-10">
            <View className="w-20 h-20 bg-primary-main rounded-3xl items-center justify-center">
              <Ionicons name="lock-closed" size={40} color="#ffff" />
            </View>
            <Text className="mt-4 text-center text-slate-500 text-sm">
              Enter a new strong password to protect your account. You will be
              logged out after updating.
            </Text>
          </View>

          {/* Input Label */}
          <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
            NEW PASSWORD
          </Text>

          {/* Input Field */}
          <View className="flex-row items-center border border-slate-200 bg-slate-50 rounded-2xl px-4 py-1 mb-8">
            <Ionicons name="key-outline" size={20} color="#94a3b8" />
            <TextInput
              placeholder="Minimum 8 characters"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              className="flex-1 px-3 py-4 text-slate-800 font-medium"
              placeholderTextColor="#94a3b8"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#94a3b8"
              />
            </TouchableOpacity>
          </View>

          {/* Button */}
          <TouchableOpacity
            onPress={handleUpdatePassword}
            disabled={loading}
            className={`py-4 rounded-2xl shadow-sm flex-row justify-center items-center ${
              loading ? "bg-slate-300" : "bg-primary-main"
            }`}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={20}
                  color="white"
                />
                <Text className="text-white font-bold ml-2">
                  Update Password
                </Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="mt-4 py-4 bg-slate-400 rounded-2xl"
          >
            <Text className="text-center text-white font-semibold ">
              CANCEL
            </Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}
