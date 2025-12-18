import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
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

  // States
  const [fullName, setFullName] = useState(initialData.fullName || "");
  const [username, setUsername] = useState(initialData.username || "");
  const [email, setEmail] = useState(initialData.email || "");
  const [profilePicture, setProfilePicture] = useState(
    initialData.profilePicture
  );
  const [loading, setLoading] = useState(false);

  // Fungsi ambil gambar & Preview Instan
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const file = result.assets[0];

      //  prev local ori
      setProfilePicture(file.uri);

      try {
        setLoading(true);
        // Upload ke server
        const uploaded = await uploadUserProfilePicture(userId, file);

        // STEP 3: Update dengan URL permanen dari server + Cache Breaker
        const finalUrl = `${uploaded.url}?t=${Date.now()}`;
        setProfilePicture(finalUrl);

        dispatch(updateMePartial({ profilePicture: uploaded.url }));
      } catch (err) {
        Alert.alert("Error", "Failed to upload profile picture");
        // rollback ke f lama
        setProfilePicture(initialData.profilePicture);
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
        Alert.alert("Success", "Profile updated successfully", [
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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-primary-bgmain">
        {/* HEADER */}
        <View className="px-6 pt-12 pb-4 flex-row items-center bg-white border-b border-slate-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="#1e293b" />
          </TouchableOpacity>
          <Text className="ml-4 text-xl font-bold text-slate-900">
            Edit Account
          </Text>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 24 }}
          >
            {/* PROFILE IMAGE SECTION */}
            <View className="items-center mb-8">
              <TouchableOpacity onPress={pickImage} className="relative">
                <View className="w-32 h-32 rounded-[40px] bg-slate-200 overflow-hidden border-4 border-white shadow-sm">
                  {profilePicture ? (
                    <Image
                      source={{ uri: profilePicture }}
                      className="w-full h-full"
                    />
                  ) : (
                    <View className="w-full h-full items-center justify-center bg-slate-100">
                      <Ionicons name="person" size={60} color="#cbd5e1" />
                    </View>
                  )}
                </View>
                {/* Camera Icon Overlay */}
                <View className="absolute bottom-[-5] right-[-5] bg-primary-main w-10 h-10 rounded-2xl items-center justify-center border-4 border-white shadow-sm">
                  <Ionicons name="camera" size={18} color="white" />
                </View>
              </TouchableOpacity>
              <Text className="mt-6 text-slate-500 text-sm font-medium">
                Tap photo to change
              </Text>
            </View>

            {/* FORM CARD */}
            <View className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
              {/* FULL NAME */}
              <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
                FULL NAME
              </Text>
              <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-5">
                <Ionicons name="person-outline" size={18} color="#94a3b8" />
                <TextInput
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Enter full name"
                  placeholderTextColor="#94a3b8"
                  className="flex-1 py-4 px-3 text-[14px] text-slate-800 font-medium"
                />
              </View>

              {/* USERNAME */}
              <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
                USERNAME
              </Text>
              <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-5">
                <Ionicons name="at-circle-outline" size={18} color="#94a3b8" />
                <TextInput
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Enter username"
                  placeholderTextColor="#94a3b8"
                  className="flex-1 py-4 px-3 text-[14px] text-slate-800 font-medium"
                  autoCapitalize="none"
                />
              </View>

              {/* EMAIL ADDRESS */}
              <Text className="text-xs font-semibold text-slate-400 mb-2 ml-1">
                EMAIL ADDRESS
              </Text>
              <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 border border-slate-100 mb-8">
                <Ionicons name="mail-outline" size={18} color="#94a3b8" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter email"
                  placeholderTextColor="#94a3b8"
                  keyboardType="email-address"
                  className="flex-1 py-4 px-3 text-[14px] text-slate-800 font-medium"
                  autoCapitalize="none"
                />
              </View>

              {/* BUTTONS */}
              <View>
                {/* SAVE BUTTON */}
                <TouchableOpacity
                  onPress={handleSave}
                  disabled={loading}
                  className={`py-4 rounded-xl flex-row items-center justify-center ${
                    loading ? "bg-slate-300" : "bg-primary-main"
                  }`}
                >
                  {loading ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <>
                      <Ionicons name="save-outline" size={20} color="white" />
                      <Text className="text-white font-bold text-base ml-2">
                        Save Changes
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                {/* CANCEL BUTTON */}
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  className="mt-4 py-4 rounded-xl bg-slate-400 flex-row items-center justify-center"
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={20}
                    color="white"
                  />
                  <Text className="text-center text-white font-bold tracking-widest ml-2">
                    CANCEL
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}
