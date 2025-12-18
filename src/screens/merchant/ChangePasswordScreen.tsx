import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { getMe, updateUserPassword } from "../../services/user.service";
import { clearApiToken } from "../../services/api";
import { store } from "../../store/store";
import { setLogout } from "../../store/slice/authSlice";
import { useNavigation } from "@react-navigation/native";

export default function ChangePasswordScreen() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);

  const navigation = useNavigation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const me = await getMe();
        setUserId(me.id);
      } catch {
        Alert.alert("Error", "Failed to load user data");
      }
    };
    fetchUser();
  }, []);

  const handleUpdatePassword = async () => {
    if (!password.trim()) {
      Alert.alert("Error", "Password cannot be empty");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    if (!userId) {
      Alert.alert("Error", "User not loaded");
      return;
    }

    try {
      setLoading(true);
      await updateUserPassword(userId, password);

      Alert.alert("Success", "Password updated. Please login again.");

      await clearApiToken();
      store.dispatch(setLogout());

      navigation.reset({
        index: 0,
        routes: [{ name: "Login" as never }],
      });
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
    <View className="justify-center flex-1 px-6 bg-white">
      <Text className="mb-4 text-xl font-semibold text-gray-800">
        Change Password
      </Text>

      <TextInput
        placeholder="New Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        className="px-4 py-3 mb-4 text-gray-800 border border-gray-300 rounded-lg"
        placeholderTextColor="#9ca3af"
      />

      <Pressable
        onPress={handleUpdatePassword}
        disabled={loading}
        className={`rounded-lg py-3 ${
          loading ? "bg-gray-400" : "bg-primary-main rounded-xl"
        }`}
      >
        <Text className="font-semibold text-center text-white">
          {loading ? "Updating..." : "Update Password"}
        </Text>
      </Pressable>
    </View>
  );
}
