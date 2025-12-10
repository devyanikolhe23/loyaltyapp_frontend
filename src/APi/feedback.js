import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { API_BASE } from "@env";
const BASE_URL = `${API_BASE}`;


// ✅ Get all completed bookings without feedback
export const getCompletedBookings = async () => {
  const token = await AsyncStorage.getItem("access");
  const res = await axios.get(`${BASE_URL}/api/bookings/completed_for_feedback/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// ✅ Submit feedback
export const submitFeedback = async (data) => {
  const token = await AsyncStorage.getItem("access");
  

  try {
    const res = await axios.post(`${BASE_URL}/api/feedbacks/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // ✅ Debugging line here:
    console.log("Response status:", res.status);
    
    return res.data;
  } catch (error) {
    console.error("Network or API error:", error.message);
    throw error;
  }
};

