import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};

export type MainTabParamList = {
  Home: undefined;
  Wistlist: undefined;
  AIGenerate: undefined;
  Transaction: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  Products?: undefined;
  ProductDetail?: { id: string };
  Checkout?: undefined;
  History?: undefined;
  Cart?: undefined;
};

export type LoginProps = NativeStackScreenProps<RootStackParamList, "Login">;
export type RegisterProps = NativeStackScreenProps<
  RootStackParamList,
  "Register"
>;

export type HomeProps = NativeStackScreenProps<MainTabParamList, "Home">;
