import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons"; // 👈 same as in LoyaltyRewards
import { submitFeedback } from "../../APi/feedback"; // ✅ keep your path as is
import { useNavigation } from "@react-navigation/native";

const FeedbackForm = ({ route }) => {
  const navigation = useNavigation();
  const { bookingId } = route.params;
  const [overallExperience, setOverallExperience] = useState(0);
  const [punctuality, setPunctuality] = useState(0);
  const [serviceQuality, setServiceQuality] = useState(0);
  const [communication, setCommunication] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const renderStars = (rating, setter) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity key={i} onPress={() => setter(i)} activeOpacity={0.7}>
          <Icon
            name={i <= rating ? "star" : "star-o"}
            size={30}
            color={i <= rating ? "#007BFF" : "#B0C4DE"}
            style={{ marginHorizontal: 4 }}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  const handleSubmit = async () => {
    if (!overallExperience || !punctuality || !serviceQuality || !communication) {
      Alert.alert("Please rate all categories before submitting.");
      return;
    }
    setSubmitting(true);

    try {
      const data = {
        booking: bookingId,
        overall_rating: overallExperience,
        punctuality_rating: punctuality,
        service_quality_rating: serviceQuality,
        communication_rating: communication,
        review: review,
      };
      await submitFeedback(data);

      Alert.alert(
        "Thank You! 🎉",
        "Your feedback has been submitted successfully.\n\nYou’ve earned 50 loyalty points for your review!"
      );

      navigation.navigate("LoyaltyRewardsScreen");
    } catch (err) {
      console.error(err.response?.data || err.message);
      Alert.alert("Error", "Failed to submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* 👇 Back arrow styled same as LoyaltyRewardsScreen */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feedback</Text>
      </View>

      <View style={styles.topContent}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/2910/2910768.png",
          }}
          style={styles.avatar}
        />
        <Text style={styles.headerText}>Service Completed ✅</Text>
        <Text style={styles.subHeader}>Your feedback is valuable to us.</Text>
      </View>

      <Text style={styles.sectionTitle}>How was your overall experience?</Text>
      <View style={styles.starsContainer}>
        {renderStars(overallExperience, setOverallExperience)}
      </View>

      <Text style={styles.sectionTitle}>Rate Specific Aspects</Text>

      <View style={styles.aspectBlock}>
        <Text style={styles.aspectLabel}>Punctuality</Text>
        <View style={styles.starsContainer}>
          {renderStars(punctuality, setPunctuality)}
        </View>
      </View>

      <View style={styles.aspectBlock}>
        <Text style={styles.aspectLabel}>Service Quality</Text>
        <View style={styles.starsContainer}>
          {renderStars(serviceQuality, setServiceQuality)}
        </View>
      </View>

      <View style={styles.aspectBlock}>
        <Text style={styles.aspectLabel}>Communication</Text>
        <View style={styles.starsContainer}>
          {renderStars(communication, setCommunication)}
        </View>
      </View>

      <Text style={styles.sectionTitle}>Write a Review</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Share your experience..."
        placeholderTextColor="#888"
        multiline
        value={review}
        onChangeText={setReview}
      />

      <TouchableOpacity
        style={[styles.submitButton, submitting && { opacity: 0.6 }]}
        onPress={handleSubmit}
        disabled={submitting}
      >
        <Text style={styles.submitText}>
          {submitting ? "Submitting..." : "Submit Feedback"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 12,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    width: "90%",
    color: "#000",
  },
  topContent: { alignItems: "center", marginBottom: 25 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  headerText: { fontSize: 22, fontWeight: "700", color: "#003366" },
  subHeader: { fontSize: 15, color: "#6C757D", textAlign: "center", marginTop: 4 },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: "#003366", marginTop: 15 },
  aspectBlock: { marginTop: 10 },
  aspectLabel: { fontSize: 16, fontWeight: "600", color: "#003366" },
  starsContainer: { flexDirection: "row", marginVertical: 8 },
  textInput: {
    borderWidth: 1,
    borderColor: "#B0C4DE",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: "#000",
    height: 90,
    textAlignVertical: "top",
    backgroundColor: "#F8F9FA",
  },
  submitButton: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 25,
    shadowColor: "#007BFF",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  submitText: { color: "#fff", fontSize: 17, fontWeight: "700" },
});

export default FeedbackForm;
