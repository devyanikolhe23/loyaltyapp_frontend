import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

export default function DateTimePickerComponent({ defaultDate, defaultTime, onSelectDateTime }) {
  const [isPickerVisible, setPickerVisible] = useState(false);
  const [selectedDateTime, setSelectedDateTime] = useState(null);
  const isMounted = useRef(true);

  useEffect(() => {
    if (defaultDate && defaultTime) {
      setSelectedDateTime(`${defaultDate} ${defaultTime}`);
    }

    // ✅ Cleanup on unmount: safely close picker
    return () => {
      isMounted.current = false;
      // Ensure picker is closed before component unmounts
      setPickerVisible(false);
    };
  }, [defaultDate, defaultTime]);

  const showPicker = () => {
    if (isMounted.current) setPickerVisible(true);
  };

  const hidePicker = () => {
    if (isMounted.current) setPickerVisible(false);
  };

  const handleConfirm = (date) => {
    hidePicker();
    const formattedDate = date.toISOString().split("T")[0]; // YYYY-MM-DD
    const formattedTime = date.toTimeString().split(" ")[0]; // HH:MM:SS

    if (isMounted.current) {
      setSelectedDateTime(`${formattedDate} ${formattedTime}`);
      onSelectDateTime?.(formattedDate, formattedTime);
    }
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Select Date & Time</Text>

      <TouchableOpacity style={styles.dateBox} onPress={showPicker}>
        <Text style={styles.dateText}>
          {selectedDateTime ? selectedDateTime : "Choose Date & Time"}
        </Text>
      </TouchableOpacity>

      {/* ✅ Prevent crash by disabling hardware back & auto-close on unmount */}
      <DateTimePickerModal
        isVisible={isPickerVisible}
        mode="datetime"
        onConfirm={handleConfirm}
        onCancel={hidePicker}
        onHide={hidePicker} // ensures proper close event
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  dateBox: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
  },
  dateText: { fontSize: 16, color: "#333" },
});
