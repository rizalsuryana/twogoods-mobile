import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainStack: NavigatorScreenParams<MainStackParamList>;
};

export type MainTabParamList = {
  Home: undefined;
  Wistlist: undefined;
  AIGenerate: undefined;
  Transaction: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Products?: undefined;
  ProductDetail?: { id: string };
  Checkout?: undefined;
  History?: undefined;
  Cart?: undefined;
  MerchantProfile?: { merchantId: string };
  SearchProducts?: undefined;
};

export type LoginProps = NativeStackScreenProps<RootStackParamList, "Login">;
export type RegisterProps = NativeStackScreenProps<
  RootStackParamList,
  "Register"
>;

export type HomeProps = BottomTabScreenProps<MainTabParamList, "Home">;
export type WishlistProps = BottomTabScreenProps<MainTabParamList, "Wistlist">;
export type AIGenerateProps = BottomTabScreenProps<
  MainTabParamList,
  "AIGenerate"
>;
export type TransactionProps = BottomTabScreenProps<
  MainTabParamList,
  "Transaction"
>;
export type ProfileProps = BottomTabScreenProps<MainTabParamList, "Profile">;

export type CartProps = NativeStackScreenProps<MainStackParamList, "Cart">;
export type MainProps = NativeStackScreenProps<MainStackParamList, "MainTabs">;
export type SearchPropsScreen = NativeStackScreenProps<
  MainStackParamList,
  "SearchProducts"
>;
export type MercProfileProps = NativeStackScreenProps<
  MainStackParamList,
  "MerchantProfile"
>;
// export type ... = NativeStackScreenProps<MainStackParamList, "">;
// export type ... = NativeStackScreenProps<MainStackParamList, "">;
