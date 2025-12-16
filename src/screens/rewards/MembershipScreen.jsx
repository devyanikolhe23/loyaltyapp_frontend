// src/screens/membership/MembershipScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE } from "@env";
import Header from "../../components/Header";

const BASE_URL = `${API_BASE}`;

export default function MembershipScreen() {
  const [plans, setPlans] = useState([]); // ✅ initialize as empty array
  const [loading, setLoading] = useState(true);
  const [activeMembership, setActiveMembership] = useState(null);
  const [membershipLoading, setMembershipLoading] = useState(true);



  useEffect(() => {
    fetchPlans();
    fetchMyMembership();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/membership-plans/`);
      // ✅ Ensure data is an array
      if (Array.isArray(res.data)) {
        setPlans(res.data);
      } else if (res.data.results) {
        setPlans(res.data.results); // In case backend pagination returns results[]
      } else {
        setPlans([]);
      }
    } catch (err) {
      console.log("Error fetching plans:", err.response?.data || err.message);
      Alert.alert("Error", "Unable to load membership plans");
      setPlans([]); // ✅ avoid undefined
    } finally {
      setLoading(false);
    }
  };

  const fetchMyMembership = async () => {
    try {
      setMembershipLoading(true);
      const token = await AsyncStorage.getItem("access");
      const res = await axios.get(`${BASE_URL}/api/memberships/my_membership/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("✅ Response status:", res.status);
      console.log("✅ Response data:", res.data);
      setActiveMembership(res.data);
    } catch (err) {
      console.log("❌ Membership fetch error:", err.response?.status, err.response?.data || err.message);
      setActiveMembership(null);
    } finally {
      setMembershipLoading(false);
    }
  };

  const handleActivate = async (planId, planTier) => {
    try {
      const token = await AsyncStorage.getItem("access");
      const res = await axios.post(
        `${BASE_URL}/api/memberships/activate/`,
        { plan_id: planId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Alert.alert("Success 🎉", res.data.message);
      await fetchMyMembership(); // ✅ refresh immediately after activation
    } catch (err) {
      console.log("Activation error:", err.response?.data || err.message);
      const backendMsg = err.response?.data?.message || err.response?.data?.error;
      if (backendMsg?.includes("already") || backendMsg?.includes("exists")) {
        Alert.alert("ℹ️ Info", `You're already using this plan.`);
      } else {
        Alert.alert("Warning", "Failed to activate membership");
      }
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 100 }} />;

  return (
    <View style={styles.container}>
      <Header title="Membership Plans" showBack={true} />

      {membershipLoading ? (
        <ActivityIndicator size="small" color="#007AFF" style={{ margin: 20 }} />
      ) : activeMembership?.plan ? (
        <View style={styles.activeBox}>
          <Text style={styles.activeTitle}>
            Active Plan: {activeMembership.plan.tier}
          </Text>
          <Text style={styles.activeExpiry}>
            Expires on: {activeMembership.expiry_date}
          </Text>
        </View>
      ) : null}


      <ScrollView contentContainerStyle={styles.scroll}>
        {Array.isArray(plans) && plans.length > 0 ? (
          plans.map((plan) => (
            <View key={plan.id} style={styles.card}>
              {plan.image_url && <Image source={{ uri: plan.image_url }} style={styles.image} />}
              <Text style={styles.title}>{plan.tier} Plan</Text>
              <Text style={styles.desc}>{plan.description}</Text>
              <Text style={styles.price}>₹{plan.price_per_month} / month</Text>
              <Text style={styles.benefits}>Benefits:</Text>
              {Object.entries(plan.benefits || {}).map(([key, value]) => (
                <Text key={key} style={styles.benefitItem}>
                  • {key.replace("_", " ")}: {value}
                </Text>
              ))}

              <TouchableOpacity
                style={[
                  styles.button,
                  activeMembership?.plan?.tier === plan.tier && styles.disabledButton,
                ]}
                disabled={activeMembership?.plan?.tier === plan.tier}
                onPress={() => handleActivate(plan.id, plan.tier)}
              >
                <Text style={styles.buttonText}>
                  {activeMembership?.plan?.tier === plan.tier ? "Current Plan ✅" : "Select Plan"}
                </Text>
              </TouchableOpacity>

            </View>
          ))
        ) : (
          <Text style={{ textAlign: "center", marginTop: 40 }}>No membership plans found.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scroll: { padding: 16 },
  card: {
    backgroundColor: "#F4F4F4",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  image: { width: "100%", height: 160, borderRadius: 8, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: "bold" },
  desc: { color: "#555", marginTop: 4 },
  price: { marginTop: 6, fontWeight: "bold", color: "#007AFF" },
  benefits: { marginTop: 10, fontWeight: "600" },
  benefitItem: { color: "#333", marginTop: 2 },
  button: {
    backgroundColor: "#007AFF",
    marginTop: 14,
    padding: 10,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  activeBox: {
    backgroundColor: "#E8F5E9",
    padding: 12,
    borderRadius: 8,
    margin: 10,
  },
  activeTitle: { color: "#2E7D32", fontWeight: "bold" },
  activeExpiry: { color: "#388E3C", marginTop: 4 },
  disabledButton: {
    backgroundColor: "#BDBDBD",
    opacity: 0.8,
  },

});
