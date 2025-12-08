import "./global.css";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { store } from "./src/store/store";
import Root from "./Root";

export default function App() {
  const [loaded] = useFonts({
    OpenSansBold: require("./assets/fonts/OpenSans-Bold.ttf"),
    OpenSansSemi: require("./assets/fonts/OpenSans-SemiBold.ttf"),
    OpenSansMedium: require("./assets/fonts/OpenSans-Medium.ttf"),
    OpenSansReguler: require("./assets/fonts/OpenSans-Regular.ttf"),
  });

  if (!loaded) return null;

  return (
    <Provider store={store}>
      <Root />
    </Provider>
  );
}
