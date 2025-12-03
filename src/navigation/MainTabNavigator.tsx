import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { MainTabParamList } from "../types/navigation";
import HomeScreen from "../screens/HomeScreen";
import ProductScreen from "../screens/ProductScreen";
import TransactionScreen from "../screens/TransactionScreen";
import HistoryScreen from "../screens/HistoryScreen";
import ProfileScreen from "../screens/ProfileScreen";
import {Ionicons} from "@expo/vector-icons"

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator(){
    return(
        <Tab.Navigator
        screenOptions={ ({route}) => ({
            headerShown: false,
            tabBarActiveTintColor: "#f59b95",
            tabBarInactiveTintColor: "#9ca3af",
            tabBarStyle: {backgroundColor: "white"},
            tabBarIcon: ({color, size, focused}) => {
                let iconName: keyof typeof Ionicons.glyphMap = "home-outline";

                if(route.name === "Home") {
                    iconName = focused ? "home" : "home-outline"
                } else if (route.name === "Product"){
                    iconName = focused ? "cube" : "cube-outline"
                } else if (route.name === "Transaction"){
                    iconName = focused ? "card" : "card-outline"
                } else if (route.name === "History"){
                    iconName = focused ? "time" : "time-outline"
                } else if (route.name === "Profile"){
                    iconName = focused ? "person" : "person-outline"
                }

                return <Ionicons name={iconName} size={size} color={color}/>
            }
        })
        }
        >
            <Tab.Screen name="Home" component={HomeScreen}/>
            <Tab.Screen name="Product" component={ProductScreen}/>
            <Tab.Screen name="Transaction" component={TransactionScreen}/>
            <Tab.Screen name="History" component={HistoryScreen}/>
            <Tab.Screen name="Profile" component={ProfileScreen}/>
        </Tab.Navigator>
    )
}