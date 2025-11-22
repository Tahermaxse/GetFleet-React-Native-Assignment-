import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { Radio, AlertCircle, Bell, MoreVertical } from "lucide-react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"

type BottomNavigationProps = {
  onLiveClick?: () => void
  onMoreClick?: () => void
}

export function BottomNavigation({ onLiveClick, onMoreClick }: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      <View style={styles.navContent}>
        <TouchableOpacity onPress={onLiveClick} style={styles.navButton}>
          <Radio size={20} color="#635BFF" />
          <Text style={[styles.navText, styles.navTextActive]}>Live</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <MaterialCommunityIcons name="routes" size={20} color="#64748b" />
          <Text style={styles.navText}>Trips</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <AlertCircle size={20} color="#64748b" />
          <Text style={styles.navText}>Reports</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <Bell size={20} color="#64748b" />
          <Text style={styles.navText}>Reminders</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onMoreClick} style={styles.navButton}>
          <MoreVertical size={20} color="#64748b" />
          <Text style={styles.navText}>More</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    backgroundColor: "#fff",
    paddingBottom: 8,
  },
  navContent: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
  },
  navButton: {
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
  },
  navText: {
    fontSize: 11,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#64748b",
  },
  navTextActive: {
    color: "#635BFF",
  },
})