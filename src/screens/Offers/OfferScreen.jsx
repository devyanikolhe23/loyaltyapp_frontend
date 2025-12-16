// src/screens/offers/OffersScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import Header from "../../components/Header";
import axios from "axios";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { API_BASE } from '@env';
const BASE_URL = `${API_BASE}`;

const OfferCard = ({ offer }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.offerCard}>
      <Image
        source={{ uri: offer.image_url || "https://via.placeholder.com/150" }}
        style={styles.offerImage}
      />
      {/* 🏅 MEMBERS ONLY TAG */}
      {offer.eligible_memberships?.length > 0 && (
        <View style={styles.memberOnlyTag}>
          <Text style={styles.memberOnlyText}>MEMBERS ONLY</Text>
        </View>
      )}
      <View style={styles.offerDetails}>
        <Text style={styles.offerTitle}>{offer.title}</Text>
        {offer.description && (
          <Text style={styles.offerDescription}>{offer.description}</Text>
        )}
        {offer.discount_percentage && (
          <Text style={styles.offerDiscount}>
            {offer.discount_percentage}% OFF
          </Text>
        )}
        <Text style={styles.offerValidity}>
          {offer.valid_from ? new Date(offer.valid_from).toLocaleDateString() : ""} -{" "}
          {offer.valid_to ? new Date(offer.valid_to).toLocaleDateString() : ""}
        </Text>




        {/* View Offer Button */}
        <TouchableOpacity
          style={styles.viewOfferBtn}
          onPress={() => {
            console.log("OFFER SENT TO VIEW DETAILS >>>", offer);
            navigation.navigate("OfferStack", {
              screen: "ViewOfferDetails",
              params: { offer },
            });
          }}

        >
          <Text style={styles.viewOfferText}>View Offer</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

const OffersScreen = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();
  const isFocused = useIsFocused();


  // Fetch offers from backend
  const fetchOffers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/offers/?no_pagination=true`);

      let data = Array.isArray(res.data) ? res.data : res.data.results || [];
      setOffers(data);
    } catch (err) {
      console.log("Error fetching offers:", err.response?.data || err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchOffers();
  };

  // Initial fetch
  useEffect(() => {
    fetchOffers();
  }, []);

  // Re-fetch whenever screen comes into focus
  useEffect(() => {
    if (isFocused) {
      fetchOffers();
    }
  }, [isFocused]);

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Offers" showBack={true} />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {offers.length > 0 ? (
          offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)
        ) : (
          <Text style={styles.noOfferText}>No offers available right now.</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default OffersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContainer: {
    padding: 16,
  },
  offerCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
  },
  offerImage: {
    width: 130,
    height: "100%",
    resizeMode: "cover",
  },
  offerDetails: {
    flex: 1,
    padding: 14,
    justifyContent: "center",
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1C1C1C",
    marginBottom: 4,
  },
  offerDescription: {
    fontSize: 14,
    color: "#6A6A6A",
    marginBottom: 4,
  },
  offerDiscount: {
    color: "#0A8A00",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  offerValidity: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  viewOfferBtn: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#1976D2",
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  viewOfferText: {
    color: "#fff",
    fontWeight: "bold",
  },
  noOfferText: {
    textAlign: "center",
    color: "#777",
    marginTop: 40,
    fontSize: 16,
  },
 memberOnlyTag: {
  position: "absolute",
  top: 10,
  right: 10,
  backgroundColor: "#FFD700", // Gold color
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 6,
  zIndex: 2,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 3,
  elevation: 2,
},
memberOnlyText: {
  color: "#000",
  fontWeight: "700",
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: 0.5,
},

});





// // src/screens/offers/OffersScreen.js
// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   Image,
//   ActivityIndicator,
//   RefreshControl,
//   TouchableOpacity,
// } from "react-native";
// import Header from "../../components/Header";
// import axios from "axios";
// import { useNavigation } from "@react-navigation/native";

// const OfferCard = ({ offer }) => {
//   const navigation = useNavigation();

//   return (
//     <TouchableOpacity
//       style={styles.offerCard}
//       onPress={() =>
//         navigation.navigate("BookingServiceScreen", {
//           serviceId: offer.service,
//           discount: offer.discount_percentage,
//           offerTitle: offer.title,
//         })
//       }
//     >
//       {/* Left Image */}
//       <Image
//         source={{ uri: offer.image_url || "https://via.placeholder.com/150" }}
//         style={styles.offerImage}
//       />

//       {/* Right Details */}
//       <View style={styles.offerDetails}>
//         <Text style={styles.offerTitle}>{offer.title}</Text>
//         <Text style={styles.offerDescription}>{offer.description}</Text>

//         {offer.discount_percentage && (
//           <Text style={styles.offerDiscount}>{offer.discount_percentage}% Off</Text>
//         )}

//         <Text style={styles.offerValidity}>
//           {new Date(offer.valid_from).toLocaleDateString()} -{" "}
//           {new Date(offer.valid_to).toLocaleDateString()}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const OffersScreen = () => {
//   const [offers, setOffers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const API_URL = "http://192.168.1.15:8000/api/offers/";

//   const fetchOffers = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       console.log("Offers API:", res.data);

//       // Check pagination
//       if (res.data.results) {
//         setOffers(res.data.results);
//       } else {
//         setOffers(res.data);
//       }
//     } catch (err) {
//       console.log("Error fetching offers:", err);
//     }
//   };

//   const onRefresh = async () => {
//     setRefreshing(true);
//     await fetchOffers();
//     setRefreshing(false);
//   };

//   useEffect(() => {
//     fetchOffers().finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return (
//       <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
//         <ActivityIndicator size="large" color="#000" />
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Header title="Offers" showBack={false} />

//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
//       >
//         {offers.length > 0 ? (
//           offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)
//         ) : (
//           <Text style={styles.noOfferText}>No offers available right now.</Text>
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// export default OffersScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#F9F9F9" },

//   scrollContainer: { padding: 16 },

//   offerCard: {
//     flexDirection: "row",
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     marginBottom: 16,
//     overflow: "hidden",
//     elevation: 3,
//   },

//   offerImage: {
//     width: 130,
//     height: "100%",
//     resizeMode: "cover",
//   },

//   offerDetails: {
//     flex: 1,
//     padding: 14,
//     justifyContent: "center",
//   },

//   offerTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#1C1C1C",
//     marginBottom: 4,
//   },

//   offerDescription: {
//     fontSize: 14,
//     color: "#6A6A6A",
//     marginBottom: 4,
//   },

//   offerDiscount: {
//     color: "#0A8A00",
//     fontSize: 14,
//     fontWeight: "600",
//     marginTop: 4,
//   },

//   offerValidity: {
//     fontSize: 12,
//     color: "#999",
//     marginTop: 2,
//   },

//   noOfferText: {
//     textAlign: "center",
//     color: "#777",
//     marginTop: 40,
//     fontSize: 16,
//   },
// });


