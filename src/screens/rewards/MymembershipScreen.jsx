// // src/screens/membership/MyMembershipScreen.js
// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, Image, ActivityIndicator, Alert } from "react-native";
// import axios from "axios";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { API_BASE } from "@env";
// import Header from "../../components/Header";

// const BASE_URL = `${API_BASE}`;

// export default function MyMembershipScreen() {
//   const [membership, setMembership] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchMembership();
//   }, []);

//   const fetchMembership = async () => {
//     try {
//       const token = await AsyncStorage.getItem("access");
//       const res = await axios.get(`${BASE_URL}/api/my_membership/`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setMembership(res.data);
//     } catch (error) {
//       Alert.alert("Info", "No active membership found.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color="#007AFF" />
//       </View>
//     );
//   }

//   if (!membership?.plan) {
//     return (
//       <View style={styles.container}>
//         <Header title="My Membership" showBack={true} />
//         <Text style={styles.noMembership}>You don’t have an active membership yet.</Text>
//       </View>
//     );
//   }

//   const plan = membership.plan;

//   return (
//     <View style={styles.container}>
//       <Header title="My Membership" showBack={true} />
//       {plan.image_url && <Image source={{ uri: plan.image_url }} style={styles.image} />}

//       <Text style={styles.title}>{plan.tier.toUpperCase()}</Text>
//       <Text style={styles.desc}>{plan.description}</Text>

//       <View style={styles.card}>
//         <Text style={styles.info}>💎 Plan: {plan.tier}</Text>
//         <Text style={styles.info}>📆 Expiry: {membership.expiry_date}</Text>
//         <Text style={styles.info}>🟢 Status: {membership.active ? "Active" : "Inactive"}</Text>

//         <View style={styles.benefitsBox}>
//           <Text style={styles.benefitsTitle}>Benefits:</Text>
//           {Object.entries(plan.benefits || {}).map(([k, v]) => (
//             <Text key={k} style={styles.benefit}>
//               • {k.replace(/_/g, " ")}: {v}
//             </Text>
//           ))}
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff", padding: 16 },
//   loader: { flex: 1, justifyContent: "center", alignItems: "center" },
//   noMembership: { textAlign: "center", marginTop: 50, color: "#666" },
//   image: { width: "100%", height: 200, borderRadius: 12, marginBottom: 16 },
//   title: { fontSize: 24, fontWeight: "bold", color: "#111" },
//   desc: { color: "#555", marginBottom: 10 },
//   card: {
//     backgroundColor: "#F3F4F6",
//     borderRadius: 12,
//     padding: 16,
//   },
//   info: { fontSize: 15, marginBottom: 6, color: "#333" },
//   benefitsBox: { marginTop: 10 },
//   benefitsTitle: { fontWeight: "bold", marginBottom: 6 },
//   benefit: { fontSize: 14, color: "#333" },
// });
