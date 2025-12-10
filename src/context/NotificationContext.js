import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Load stored value on app start
  useEffect(() => {
    const loadPreference = async () => {
      const stored = await AsyncStorage.getItem("notifications_enabled");
      if (stored !== null) setNotificationsEnabled(JSON.parse(stored));
    };
    loadPreference();
  }, []);

  // Update and persist
  const toggleNotifications = async (value) => {
    setNotificationsEnabled(value);
    await AsyncStorage.setItem("notifications_enabled", JSON.stringify(value));
  };

  return (
    <NotificationContext.Provider
      value={{ notificationsEnabled, setNotificationsEnabled, toggleNotifications }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
