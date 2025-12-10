import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
    Image,
    SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { getCompletedBookings } from "../APi/feedback";
import Header from "../components/Header";
const CompletedServicesList = ({ navigation }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await getCompletedBookings();
                setBookings(data);
            } catch (error) {
                console.error("Error fetching bookings:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading)
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text style={{ color: "#666", marginTop: 10 }}>Loading your services...</Text>
            </View>
        );

    const renderBooking = ({ item }) => (
        <View style={styles.card}>
            <Image
                source={{
                    uri:
                        item.service_image ||
                        "https://cdn-icons-png.flaticon.com/512/2907/2907436.png",
                }}
                style={styles.image}
            />
            <View style={{ flex: 1 }}>
                <Text style={styles.service}>{item.service_title}</Text>
                <Text style={styles.date}>{item.appointment_date}</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        navigation.navigate("FeedbackForm", { bookingId: item.id })
                    }
                >
                    <Icon name="star" size={18} color="#fff" />
                    <Text style={styles.btnText}> Give Feedback</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Leave a Review" showBack={true} />

            {/* Title */}
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Select a Service to Review</Text>
                <Text style={styles.subText}>
                    Choose a completed service and share your feedback.
                </Text>
            </View>

            {/* List */}
            {bookings.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Image
                        source={{
                            uri: "https://cdn-icons-png.flaticon.com/512/7486/7486740.png",
                        }}
                        style={styles.emptyImage}
                    />
                    <Text style={styles.emptyText}>
                        You don’t have any completed services yet.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={bookings}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderBooking}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 30 }}
                />
            )}
        </SafeAreaView>
    );
};

export default CompletedServicesList;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        backgroundColor: "#fff",
    },
    headerTitle: {
        position: "absolute",
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
        color: "#000",
    },
    headerSection: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: "#F9FAFB",
    },
    pageTitle: { fontSize: 20, fontWeight: "700", color: "#111" },
    subText: { fontSize: 14, color: "#666", marginTop: 3 },

    card: {
        flexDirection: "row",
        backgroundColor: "#F9FAFB",
        padding: 12,
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        alignItems: "center",
        elevation: 1,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    image: { width: 60, height: 60, borderRadius: 12, marginRight: 12 },
    service: { fontSize: 16, fontWeight: "600", color: "#333" },
    date: { fontSize: 13, color: "#777", marginTop: 2 },
    button: {
        marginTop: 8,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#3B82F6",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignSelf: "flex-start",
    },
    btnText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        marginTop: 60,
    },
    emptyImage: { width: 100, height: 100, marginBottom: 15, opacity: 0.7 },
    emptyText: { fontSize: 16, color: "#777", textAlign: "center" },
});
