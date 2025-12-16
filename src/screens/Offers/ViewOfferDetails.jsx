import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    Alert,
} from "react-native";
import { useRoute, useNavigation, useFocusEffect } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE } from '@env';
import Header from "../../components/Header";
const BASE_URL = `${API_BASE}`;
const { width } = Dimensions.get("window");

export default function ViewOfferDetails() {
    const route = useRoute();
    const navigation = useNavigation();
    const { offer } = route.params;

    const [services, setServices] = useState([]);
    const [countdown, setCountdown] = useState("");

    // ----------------------------------------------------
    // COUNTDOWN TIMER LOGIC
    // ----------------------------------------------------
    useEffect(() => {
        if (!offer.valid_to) return;

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const target = new Date(offer.valid_to).getTime();
            const difference = target - now;

            if (difference <= 0) {
                setCountdown("Offer Expired");
                clearInterval(interval);
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / (1000 * 60)) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            setCountdown(`${days}d : ${hours}h : ${minutes}m : ${seconds}s`);
        }, 1000);

        return () => clearInterval(interval);


    }, [offer.valid_to]);

    // ----------------------------------------------------
    // FETCH SERVICES WITH TOKEN
    // ----------------------------------------------------
    const fetchServiceDetails = async () => {
        try {
            if (!offer.services || offer.services.length === 0) return;

            const token = await AsyncStorage.getItem("access");
            if (!token) return;

            // If services already contain object → use directly
            if (typeof offer.services[0] === "object" && offer.services[0].title) {
                setServices(offer.services);
                return;
            }

            const ids = offer.services.map((s) =>
                typeof s === "object" ? s.id : s
            );

            const requests = ids.map((id) =>
                axios.get(`${BASE_URL}/api/services/${id}/`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
            );

            const responses = await Promise.all(requests);
            setServices(responses.map((res) => res.data));
        } catch (err) {
            console.log("Error fetching services:", err);
            Alert.alert("Error", "Unable to load service details.");
        }


    };

    // Fetch services only when screen is focused
    useFocusEffect(
        React.useCallback(() => {
            setTimeout(fetchServiceDetails, 200);
        }, [offer])
    );

    const handleBookNow = () => {
        navigation.navigate("BookingServiceScreen", {
            offerId: offer.id,
            preselectedServices: services,  // full service objects
            discount: offer.discount_percentage,
            offerTitle: offer.title,
            source: "offer",
            lockedServices: true, // prevent user from changing selection
        });
    };


    return (
        <View style={styles.container}>
            <Header title="Offer Details" showBack={true} />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {offer.image && (
                    <Image
                        source={{ uri: offer.image }}
                        style={styles.image}
                    />
                )}

                {/* 🏅 MEMBERS ONLY TAG */}
                {offer.eligible_memberships?.length > 0 && (
                    <View style={styles.memberOnlyTag}>
                        <Text style={styles.memberOnlyText}>MEMBERS ONLY</Text>
                    </View>
                )}

                <Text style={styles.title}>{offer.title}</Text>
                <Text style={styles.description}>{offer.description}</Text>

                {offer.discount_percentage && (
                    <Text style={styles.discount}>
                        Discount: {offer.discount_percentage}%
                    </Text>
                )}

                <View style={styles.timerBox}>
                    <Text style={styles.validLabel}>Valid From:</Text>
                    <Text style={styles.validValue}>
                        {new Date(offer.valid_from).toLocaleDateString()}
                    </Text>

                    <Text style={styles.validLabel}>Valid Until:</Text>
                    <Text style={styles.validValue}>
                        {new Date(offer.valid_to).toLocaleDateString()}
                    </Text>

                    <Text style={styles.countdownLabel}>Time Left:</Text>
                    <Text style={styles.countdown}>{countdown}</Text>
                </View>

                {services.length > 0 && (
                    <View style={styles.servicesContainer}>
                        <Text style={styles.servicesTitle}>Services Included:</Text>
                        {services.map((service) => (
                            <Text key={service.id} style={styles.serviceItem}>
                                • {service.title}
                            </Text>
                        ))}
                    </View>
                )}

                <TouchableOpacity style={styles.bookNow} onPress={handleBookNow}>
                    <Text style={styles.bookNowText}>Book Now</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
// ----------------------------------------------------
// STYLES
// ----------------------------------------------------
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 40,
        paddingTop: 10, // optional small space below header
    },
    image: {
        width: width - 32,
        height: 200,
        borderRadius: 16,
        marginBottom: 16,
        alignSelf: "center",
    },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
    description: { fontSize: 16, color: "#555", marginBottom: 12 },
    discount: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1976D2",
        marginBottom: 12,
    },
    timerBox: {
        backgroundColor: "#F3F6FF",
        padding: 14,
        borderRadius: 12,
        marginBottom: 20,
    },
    validLabel: { fontSize: 14, color: "#555" },
    validValue: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
    countdownLabel: { fontSize: 14, color: "#444", marginTop: 8 },
    countdown: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#D9534F",
        marginTop: 4,
    },
    servicesContainer: { marginTop: 16, marginBottom: 20 },
    servicesTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
    serviceItem: { fontSize: 16, marginLeft: 8, marginBottom: 4 },
    bookNow: {
        backgroundColor: "#1976D2",
        borderRadius: 8,
        alignItems: "center",
        padding: 15,
        marginTop: 20,
    },
    bookNowText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
    
    memberOnlyTag: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "#FFD700",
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

