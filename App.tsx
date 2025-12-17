import "./global.css";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { store } from "./src/store/store";
import Root from "./Root";
import { useEffect, useState } from "react";
import * as Font from "expo-font";
import Camera from "./src/components/Camera"

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        Poppins: require("./assets/fonts/Poppins-Regular.ttf"),
        PoppinsMedium: require("./assets/fonts/Poppins-Medium.ttf"),
        PoppinsSemiBold: require("./assets/fonts/Poppins-SemiBold.ttf"),
        PoppinsBold: require("./assets/fonts/Poppins-Bold.ttf"),
        OpenSansBold: require("./assets/fonts/OpenSans-Bold.ttf"),
        OpenSansSemi: require("./assets/fonts/OpenSans-SemiBold.ttf"),
        OpenSansMedium: require("./assets/fonts/OpenSans-Medium.ttf"),
        OpenSansReguler: require("./assets/fonts/OpenSans-Regular.ttf"),
      });
      setLoaded(true);
    }

    loadFonts();
  }, []);

  if (!loaded) return null;

  return (
    <Provider store={store}>
      <Camera />
    </Provider>
  );
}
