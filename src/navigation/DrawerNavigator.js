import { Alert, DeviceEventEmitter } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerActions,
} from "@react-navigation/drawer";
import React, { useState, useEffect } from "react";
import BottomTabs from "./BottomTabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const checkLogin = async () => {
    const user = await AsyncStorage.getItem("user");
    setIsLoggedIn(!!user);
  };

  useEffect(() => {
    checkLogin();
    const loginSub = DeviceEventEmitter.addListener("userLoggedIn", checkLogin);
    const logoutSub = DeviceEventEmitter.addListener("userLoggedOut", checkLogin);
    return () => {
      loginSub.remove();
      logoutSub.remove();
    };
  }, []);

 const handleLogout = async () => {
  await AsyncStorage.multiRemove(["user", "access", "refresh","guest"]);

  DeviceEventEmitter.emit("userLoggedOut");

  navigation.getParent()?.reset({
    index: 0,
    routes: [{ name: "Login" }],
  });
};


  const goToTab = (tabName, label) => {
    setActiveItem(label);
    navigation.navigate("MainTabs", { screen: tabName });

  };
  const goToNestedScreen = (tabName, nestedScreen, label) => {
    setActiveItem(label);
    navigation.navigate("MainTabs", {
      screen: tabName,
      params: { screen: nestedScreen },
    });

  };

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: "#007AFF",
        drawerStyle: {
          backgroundColor: "#fff",
          width: 270,
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
        },
      }}
      drawerContent={(props) => (
        <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
          {/* 🔹 Close Icon Header */}
          <View style={styles.headerRow}>
            <Text style={styles.drawerTitle}>Menu</Text>
          </View>

          {/* 🔹 Menu Items */}
          <View style={{ marginTop: 15 }}>
            <DrawerButton
              label="Home"
              icon="home-outline"
              active={activeItem === "Home"}
              onPress={() => goToTab("Home", "Home")}
            />
            <DrawerButton
              label="Profile"
              icon="person-outline"
              active={activeItem === "Profile"}
              onPress={() => goToTab("Profile", "Profile")}
            />
            <DrawerButton
              label="Coupons"
              icon="ticket-outline"
              active={activeItem === "Coupons"}
              onPress={() => goToNestedScreen("Profile", "MyCouponsScreen", "Coupons")}
            />
            <DrawerButton
              label="Showrooms"
              icon="business-outline"
              active={activeItem === "Showrooms"}
              onPress={() => goToNestedScreen("Home", "ShowroomsScreen", "Showrooms")}
            />

            <DrawerButton
              label="Refer a Friend"
              icon="people-outline"
              active={activeItem === "Refer a Friend"}
              onPress={() => goToNestedScreen("Profile", "ReferFriendScreen", "Refer a Friend")}
            />

            <DrawerButton
              label="Terms & Conditions"
              icon="document-text-outline"
              active={activeItem === "Terms & Conditions"}
              onPress={() => goToNestedScreen("Support", "TermsAndConditionsScreen", "Terms & Conditions")}
            />

            <DrawerButton
              label="Support"
              icon="help-circle-outline"
              active={activeItem === "Support"}
              onPress={() => goToTab("Support", "Support")}
            />
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* 🔹 Login/Logout */}
          {!isLoggedIn ? (
            <DrawerButton
              label="Login"
              icon="log-in-outline"
              active={false}
              onPress={() => {
                DeviceEventEmitter.emit("showAuthStack");

              }}
            />
          ) : (
            <DrawerButton
              label="Logout"
              icon="log-out-outline"
              color="#d9534f"
              active={false}
              onPress={() => {
                handleLogout();

              }}
            />
          )}
        </DrawerContentScrollView>
      )}
    >
      {/* Hidden container for bottom tabs */}
      <Drawer.Screen
        name="MainTabs"
        component={BottomTabs}
        options={{
          drawerLabel: "Hidden",
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer.Navigator>
  );
}

/* 🔹 Drawer Button Component (handles highlight) */
const DrawerButton = ({ label, icon, onPress, active, color = "#007AFF" }) => (
  <TouchableOpacity
    style={[
      styles.menuItem,
      active && { backgroundColor: "#007AFF20", borderRadius: 10 },
    ]}
    onPress={onPress}
  >
    <Ionicons name={icon} size={22} color={active ? "#007AFF" : color} />
    <Text
      style={[
        styles.menuText,
        active ? { color: "#007AFF", fontWeight: "700" } : { color: "#333" },
      ]}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007AFF",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginVertical: 4,
  },
  menuText: {
    marginLeft: 16,
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 15,
  },
});

// import { Alert, DeviceEventEmitter } from "react-native";
// import { createDrawerNavigator } from "@react-navigation/drawer";
// import React, { useState, useEffect } from "react";
// import ProfileScreen from "../screens/user/ProfileScreen";
// import ProfileStack from "./ProfileStack";
// import ServiceStack from "./ServiceStack";
// import BookingStack from "./BookingStack";
// import SupportStack from "./SupportStack";
// import BottomTabs from "./BottomTabs";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import RewardsStack from "./RewardsStack";
// import { useNavigation, DrawerActions } from "@react-navigation/native";

// const Drawer = createDrawerNavigator();

// export default function DrawerNavigator() {
//   const navigation = useNavigation();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const checkLogin = async () => {
//     const user = await AsyncStorage.getItem("user");
//     setIsLoggedIn(!!user);
//   };

//   useEffect(() => {
//     checkLogin();
//     const loginSub = DeviceEventEmitter.addListener("userLoggedIn", checkLogin);
//     const logoutSub = DeviceEventEmitter.addListener("userLoggedOut", checkLogin);

//     return () => {
//       loginSub.remove();
//       logoutSub.remove();
//     };
//   }, []);

//   const handleLogout = async () => {
//     await AsyncStorage.multiRemove(["user", "access", "refresh", "guest"]);
//     DeviceEventEmitter.emit("userLoggedOut");
//   };

//   const goToTab = (tabName) => {
//     navigation.navigate("MainTabs", {
//       screen: tabName,
//       params: {}, // optional
//     });
//     navigation.dispatch(DrawerActions.closeDrawer());
//   };
//   return (
//     <Drawer.Navigator
//       screenOptions={{ headerShown: false, drawerActiveTintColor: "#007AFF" }}
//     >
//       {/* Always visible */}
//       <Drawer.Screen
//         name="MainTabs"
//         component={BottomTabs}
//         options={{
//           drawerLabel: "Hidden",
//           drawerItemStyle: { display: "none" }, // 👈 hides from sidebar
//         }}
//       />
//       {/* ✅ Home Drawer item */}
//       <Drawer.Screen
//         name="HomePage"
//         component={() => null}
//         options={{ drawerLabel: "Home" }}
//         listeners={{
//           drawerItemPress: (e) => {
//             e.preventDefault();
//             goToTab("Home"); // open the Home tab
//           },
//         }}
//       />
//       <Drawer.Screen
//         name="Profile"
//         component={() => null}
//         options={{ drawerLabel: "Profile" }}
//         listeners={{
//           drawerItemPress: (e) => {
//             e.preventDefault();
//             goToTab("Profile");
//           },
//         }}
//       />
//       {/* <Drawer.Screen name="Services" component={ServiceStack} />
//       <Drawer.Screen name="Support" component={SupportStack} /> */}
//       <Drawer.Screen
//         name="Coupons"
//         component={() => null}
//         options={{ drawerLabel: "Coupons" }}
//         listeners={{
//           drawerItemPress: (e) => {
//             e.preventDefault();
//             goToTab("MyCouponsScreen");
//           },
//         }}
//       />
//       {/* After login */}
//       {isLoggedIn && (
//         <>
//           {/* <Drawer.Screen name="Profile" component={ProfileScreen} /> */}
//           {/* <Drawer.Screen name="Bookings" component={BookingStack} /> */}
//         </>
//       )}

//       {/* Guest → Login */}
//       {!isLoggedIn && (
//         <Drawer.Screen
//           name="Login"
//           component={() => null}
//           options={{ drawerLabel: "Login" }}
//           listeners={{
//             drawerItemPress: (e) => {
//               e.preventDefault();
//               // Tell RootNavigator to render AuthStack
//               DeviceEventEmitter.emit("showAuthStack");
//               navigation.dispatch(DrawerActions.closeDrawer());
//             },
//           }}
//         />
//       )}

//       {/* Logged-in → Logout */}
//       {isLoggedIn && (
//         <Drawer.Screen
//           name="Logout"
//           component={() => null}
//           options={{ drawerLabel: "Logout" }}
//           listeners={{
//             drawerItemPress: (e) => {
//               e.preventDefault();
//               handleLogout();
//               navigation.dispatch(DrawerActions.closeDrawer());
//             },
//           }}
//         />
//       )}
//     </Drawer.Navigator>
//   );
// }




