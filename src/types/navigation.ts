import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Product } from "./products";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  // MainStack: NavigatorScreenParams<MainStackParamList>;
  // MerchantStack: NavigatorScreenParams<MerchantStackParamList>;
  CustomerStack: undefined;
  MainStack: undefined;
  MerchantStack: undefined;
};

export type MerchantStackParamList = {
  MerchantDashboard: undefined;
  ProductList: undefined;
  AddProduct: undefined;
  EditProduct: { id: number };
  OrderDetail: { id: number };
  Profile: undefined;
  Login: undefined;
};

export type MainTabParamList = {
  Home: { reset?: boolean } | undefined;
  Transaction: undefined;
  History: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Products?: { products?: Product[]; valueSearch?: string } | undefined;
  ProductDetail?: { productId: number };
  Checkout?: { cartItemSelected: number[] } | undefined;
  History?: undefined;
  Cart?: undefined;
  MerchantProductProfile?: { merchantId: number };
  SearchProducts?: undefined;
};

export type LoginProps = NativeStackScreenProps<RootStackParamList, "Login">;
export type RegisterProps = NativeStackScreenProps<
  RootStackParamList,
  "Register"
>;

export type HomeProps = BottomTabScreenProps<MainTabParamList, "Home">;
export type HistoryProps = BottomTabScreenProps<MainTabParamList, "History">;

export type TransactionProps = BottomTabScreenProps<
  MainTabParamList,
  "Transaction"
>;
export type ProfileProps = BottomTabScreenProps<MainTabParamList, "Profile">;

export type CartProps = NativeStackScreenProps<MainStackParamList, "Cart">;
export type CheckoutProps = NativeStackScreenProps<
  MainStackParamList,
  "Checkout"
>;
export type MainProps = NativeStackScreenProps<MainStackParamList, "MainTabs">;
export type SearchPropsScreen = NativeStackScreenProps<
  MainStackParamList,
  "SearchProducts"
>;
export type MercProfileProps = NativeStackScreenProps<
  MainStackParamList,
  "MerchantProductProfile"
>;

export type ProductProps = NativeStackScreenProps<
  MainStackParamList,
  "Products"
>;

export type DetailProductProps = NativeStackScreenProps<
  MainStackParamList,
  "ProductDetail"
>;

export type CustomerStackParamList = {
  CustomerTabs: undefined;

  CustomerProfile: undefined;
  EditUserProfile: {
    userId: number;
    initialData: {
      fullName: string;
      username: string;
      email: string;
      profilePicture: string | null;
    };
  };
  ChangePassword: { userId: number };

  CustomerOrders: undefined;
  CustomerOrderDetail: { transactionId: number };

  CustomerAddresses: undefined;
  AddEditAddress: {
    mode: "add" | "edit";
    address?: any;
  };
};
