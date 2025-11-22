import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native"
import { Eye, Edit2, MapPin } from "lucide-react-native"
import type { DeviceLocation } from "@/lib/api/getfleet"

interface VehicleListProps {
  selectedVehicle: string | null
  onSelectVehicle: (vehicleName: string) => void
  vehicles: DeviceLocation[]
}

export function VehicleList({ vehicles, selectedVehicle, onSelectVehicle }: VehicleListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "moving":
      case "online":
        return { bg: "#dcfce7", text: "#15803d" }
      case "idling":
      case "idle":
        return { bg: "#fef3c7", text: "#a16207" }
      case "stopped":
      case "offline":
        return { bg: "#fee2e2", text: "#b91c1c" }
      default:
        return { bg: "#f3f4f6", text: "#4b5563" }
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "moving":
        return "Moving"
      case "idling":
        return "Idling"
      case "stopped":
        return "Stopped"
      case "no-signal":
        return "No Signal"
      case "online":
        return "Online"
      case "offline":
        return "Offline"
      default:
        return status
    }
  }

  const formatTimestamp = (timestamp?: string) => {
    if (!timestamp) return "Unknown"
    const date = new Date(timestamp)
    if (Number.isNaN(date.getTime())) return "Unknown"

    return date.toLocaleString(undefined, {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {vehicles.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No vehicles found</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {vehicles.map(({ device, position }) => {
            const status = (device.status ?? "unknown").toLowerCase()
            const deviceIdentifier = device.name ?? `Device #${device.id}`
            const isSelected = selectedVehicle === deviceIdentifier
            const statusColors = getStatusColor(status)

            return (
              <TouchableOpacity
                key={device.id}
                onPress={() => onSelectVehicle(deviceIdentifier)}
                style={[
                  styles.card,
                  isSelected && styles.cardActive,
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardHeaderLeft}>
                    <View style={styles.checkbox}>
                      {isSelected && <View style={styles.checkboxChecked} />}
                    </View>
                    <View>
                      <Text style={styles.vehicleName}>{deviceIdentifier}</Text>
                      <Text style={styles.timestamp}>
                        {formatTimestamp(device.lastUpdate ?? position.deviceTime)}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.cardHeaderRight}>
                    <TouchableOpacity style={styles.iconButton}>
                      <Eye size={18} color="#16a34a" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                      <Edit2 size={18} color="#635BFF" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.statusRow}>
                    <Text style={styles.label}>Status:</Text>
                    <View style={styles.badges}>
                      <View
                        style={[
                          styles.badge,
                          { backgroundColor: statusColors.bg },
                        ]}
                      >
                        <Text
                          style={[styles.badgeText, { color: statusColors.text }]}
                        >
                          {getStatusLabel(status)}
                        </Text>
                      </View>
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                          {Math.round(position.speed ?? 0)} km/hr
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.addressRow}>
                    <MapPin size={16} color="#f97316" />
                    <Text style={styles.addressText} numberOfLines={1}>
                      {position.address ?? "No address available"}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    gap: 12,
    paddingBottom: 16,
  },
  emptyState: {
    paddingVertical: 32,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#64748b",
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
  },
  cardActive: {
    borderColor: "#635BFF",
    backgroundColor: "rgba(99, 91, 255, 0.05)",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#635BFF",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    width: 12,
    height: 12,
    backgroundColor: "#635BFF",
    borderRadius: 2,
  },
  vehicleName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  timestamp: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  cardHeaderRight: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  cardBody: {
    gap: 12,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 14,
    color: "#64748b",
  },
  badges: {
    flexDirection: "row",
    gap: 8,
  },
  badge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: "#f3f4f6",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#4b5563",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addressText: {
    flex: 1,
    fontSize: 14,
    color: "#64748b",
  },
})