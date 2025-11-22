import { View, TouchableOpacity, StyleSheet } from "react-native"
import { Bell, Globe, ChevronDown } from "lucide-react-native"

export function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.spacer} />

      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconButton}>
          <Bell size={16} color="#635BFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.languageButton}>
          <Globe size={16} color="#0f172a" />
          <ChevronDown size={16} color="#0f172a" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    backgroundColor: "#fff",
  },
  spacer: {
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconButton: {
    padding: 8,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    borderRadius: 8,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
  },
})