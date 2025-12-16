import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import {
  useNavigation,
  useRoute,
  CommonActions,
} from "@react-navigation/native";
import {
  updateUser,
  uploadUserProfilePicture,
} from "../../services/user.service";
import { clearApiToken } from "../../services/api";
import { useAppDispatch } from "../../store/hooks";
import { updateMePartial, setLogout } from "../../store/slice/authSlice";

export default function EditUserProfileScreen() {
  const navigation: any = useNavigation();
  const route: any = useRoute();
  const dispatch = useAppDispatch();
  const { userId, initialData } = route.params;

  const [fullName, setFullName] = useState(initialData.fullName);
  const [username, setUsername] = useState(initialData.username);
  const [email, setEmail] = useState(initialData.email);
  const [profilePicture, setProfilePicture] = useState(
    initialData.profilePicture
  );
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      const file = result.assets[0];
      setProfilePicture(file.uri);
      try {
        setLoading(true);
        const uploaded = await uploadUserProfilePicture(userId, file);
        dispatch(updateMePartial({ profilePicture: uploaded.url }));
      } catch (err) {
        Alert.alert("Error", "Failed to upload profile picture");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSave = async () => {
    const payload: any = {};
    const isEmailChanged = email !== initialData.email;

    if (fullName !== initialData.fullName) payload.fullName = fullName;
    if (username !== initialData.username) payload.username = username;
    if (isEmailChanged) payload.email = email;

    if (Object.keys(payload).length === 0) {
      navigation.goBack();
      return;
    }

    try {
      setLoading(true);
      await updateUser(userId, payload);

      if (isEmailChanged) {
        Alert.alert(
          "Email Updated",
          "Your email has been changed. Please log in again with your new email.",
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
      } else {
        dispatch(updateMePartial(payload));
        Alert.alert("Success", "Profile updated", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      }
    } catch (err) {
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white p-5">
      <Text className="text-2xl font-bold mb-6">Edit Account</Text>
      <View className="items-center mb-8">
        <TouchableOpacity onPress={pickImage}>
          <View className="w-28 h-28 rounded-full bg-slate-200 overflow-hidden">
            {profilePicture ? (
              <Image
                source={{ uri: profilePicture }}
                className="w-full h-full"
              />
            ) : (
              <Ionicons name="person-circle-outline" size={100} color="#ccc" />
            )}
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={pickImage} className="mt-2">
          <Text className="text-indigo-600 text-xs font-medium">
            Change Photo
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="text-xs text-slate-500 mb-1">Full Name</Text>
      <TextInput
        value={fullName}
        onChangeText={setFullName}
        className="border border-slate-300 rounded-xl px-4 py-3 mb-4"
      />

      <Text className="text-xs text-slate-500 mb-1">Username</Text>
      <TextInput
        value={username}
        onChangeText={setUsername}
        className="border border-slate-300 rounded-xl px-4 py-3 mb-4"
      />

      <Text className="text-xs text-slate-500 mb-1">Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        className="border border-slate-300 rounded-xl px-4 py-3 mb-6"
        keyboardType="email-address"
      />

      <TouchableOpacity
        onPress={handleSave}
        disabled={loading}
        className={`py-4 rounded-xl items-center ${
          loading ? "bg-slate-400" : "bg-indigo-600"
        }`}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold">Save</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="py-4 rounded-xl items-center bg-slate-200 mt-3"
      >
        <Text className="text-slate-700 font-semibold">Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}
