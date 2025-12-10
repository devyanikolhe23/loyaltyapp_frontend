// navigation/SupportStack.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "../screens/user/ProfileScreen";
import ServiceHistoryScreen from "../screens/user/ServiceHistoryScreen";
import LoyaltyRewardsScreen from "../screens/rewards/LoyaltyRewardsScreen";
import ReferFriendScreen from "../screens/rewards/ReferFriendScreen";
import MyVehiclesScreen from "../screens/user/MyVehiclesScreen";
import BookingStack from "./BookingStack";
import ServiceStack from "./ServiceStack";
import AddVehiclesScreen from "../screens/user/AddVehicleScreen";
import RewardsStack from "./RewardsStack";
import BookingServiceScreen from "../screens/booking/BookingServiceScreen";
import ReviewScreen from "../screens/rewards/ReviewScreen";
import MyCouponsScreen from "../screens/rewards/MyCouponsScreen";
import CompletedServicesList from "../screens/CompletedServicesList";
import FeedbackForm from "../screens/user/FeedbackandratingsScreen";
import NotificationSettingsScreen from "../screens/user/NotificationsScreen";
const Stack = createNativeStackNavigator();

export default function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="ServiceHistoryScreen" component={ServiceHistoryScreen} />
      <Stack.Screen name="LoyaltyRewardsScreen" component={LoyaltyRewardsScreen} />
      <Stack.Screen name="ReferFriendScreen" component={ReferFriendScreen} />
      <Stack.Screen name="MyVehiclesScreen" component={MyVehiclesScreen} />
       <Stack.Screen name="BookingStack" component={BookingStack} />
       <Stack.Screen name="ServiceStack" component={ServiceStack} />
       <Stack.Screen name="RewardsStack" component={RewardsStack}/>
       <Stack.Screen name="AddVehiclesScreen" component={AddVehiclesScreen} />
      
      {/* <Stack.Screen
        name="LanguagePicker"
        component={LanguagePicker}
        options={{ title: "Language Picker" }}
      /> */}
      <Stack.Screen name="BookingServiceScreen" component={BookingServiceScreen} />
      <Stack.Screen name="ReviewScreen" component={ReviewScreen} />
      <Stack.Screen name="MyCouponsScreen" component={MyCouponsScreen} />
      <Stack.Screen name="CompletedServicesList" component={CompletedServicesList} />
      <Stack.Screen name="FeedbackForm" component={FeedbackForm} />
      <Stack.Screen
              name="NotificationSettingsScreen"
              component={NotificationSettingsScreen}
              options={{ headerShown: false }}
            />
    </Stack.Navigator>
  );
}
