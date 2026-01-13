import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  icon?: React.ReactNode;
  label?: string;
  onPress?: () => void;
};

export default function ProfileOptions({ icon, label, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.options} onPress={onPress}>
      <View style={styles.left}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

export const styles = StyleSheet.create({
  options: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    justifyContent: "space-between",
    borderBottomColor: "#2d2d2d",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    marginLeft: 12,
    color: "#fff",
  },
});
