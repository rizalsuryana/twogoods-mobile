import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

type CameraComponentProps = {
  onCapture: (file: FormData) => void;
  initialFacing?: CameraType;
};

export default function CameraComponent({
  onCapture,
  initialFacing = "back",
}: CameraComponentProps) {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>(initialFacing);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white">Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="mb-4 text-white">Camera permission denied</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text className="text-blue-400">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({
      quality: 0.5,
    });

    const formData = new FormData();

    formData.append("file", {
      uri: photo.uri,
      name: `product-${crypto.randomUUID()}.jpg`,
      type: "image/jpeg",
    } as any);

    onCapture(formData);
  };

  // Ambil foto dari galeri
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Permission denied!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      const selected = result.assets[0];

      const formData = new FormData();
      formData.append("file", {
        uri: selected.uri,
        name: "gallery.jpg",
        type: "image/jpeg",
      } as any);

      onCapture(formData);
    }
  };

  return (
    <View className="flex-1">
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing={facing} />

      {/* Overlay controls */}
      <View className="absolute bottom-8 w-full flex-row items-center justify-around">
        <TouchableOpacity
          onPress={() => setFacing(facing === "back" ? "front" : "back")}
        >
          <Text className="text-white text-lg">Flip</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={takePicture}>
          <View className="h-18 w-18 rounded-full border-4 border-white items-center justify-center">
            <View className="h-14 w-14 rounded-full bg-white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={pickImage}>
          <Text className="text-white text-lg">Gallery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/*
Penggunaan : 
const [photoUri, setPhotoUri] = useState<string | null>(null);
const handleUpload = async (formData: FormData) => {
//Bisa pakai handler dari service, dengan payload formData
    await axios.post("http://localhost:8080/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });


    const uri = formData.get("file") as any;
    setPhotoUri(uri.uri);

    return (
    //Kalau ada gambarnya akan ditampilkan
        {photoUri ? (
            <View className="flex-1">
                <Image source={{ uri: photoUri }} className="flex-1" />
                <TouchableOpacity
                    className="absolute bottom-10 self-center rounded-full bg-black/70 px-6 py-3"
                    onPress={() => setPhotoUri(null)}  
                >
                    <Text className="text-white">Retake / Select Again</Text>
                </TouchableOpacity>
            </View>
      ) : (
        <CameraGalleryComponent onCapture={handleUpload} />
      )})
  };
*/
