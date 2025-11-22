import { useState } from "react"
import { View, TouchableOpacity, StyleSheet, Text } from "react-native"
import FleetMap from "./FleetMap"
import type { DeviceLocation } from "@/lib/api/getfleet"
import { MaterialCommunityIcons } from "@expo/vector-icons"

interface MapComponentProps {
  selectedVehicle: string | null
  points: DeviceLocation[]
}

export function MapComponent({ selectedVehicle, points }: MapComponentProps) {
  const [showZone, setShowZone] = useState(true)
  const [showPOI, setShowPOI] = useState(false)
  const [showTraffic, setShowTraffic] = useState(false)

  return (
    <View style={styles.container}>
      <FleetMap points={points} activeDeviceName={selectedVehicle} />
      <View style={styles.mapTypeContainer}>
        <TouchableOpacity style={styles.mapTypeButton}>
          <MaterialCommunityIcons name="map" size={20} color="#64748b" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.mapTypeButton}>
          <MaterialCommunityIcons name="satellite-variant" size={20} color="#64748b" />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <TouchableOpacity
          style={[styles.filterButton, showZone && styles.filterButtonActive]}
          onPress={() => setShowZone(!showZone)}
        >
          <View style={styles.checkbox}>
            {showZone && <View style={styles.checkboxChecked} />}
          </View>
          <Text style={styles.filterText}>Zone</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, showPOI && styles.filterButtonActive]}
          onPress={() => setShowPOI(!showPOI)}
        >
          <View style={styles.checkbox}>
            {showPOI && <View style={styles.checkboxChecked} />}
          </View>
          <Text style={styles.filterText}>POI</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, showTraffic && styles.filterButtonActive]}
          onPress={() => setShowTraffic(!showTraffic)}
        >
          <View style={styles.checkbox}>
            {showTraffic && <View style={styles.checkboxChecked} />}
          </View>
          <Text style={styles.filterText}>Traffic</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  mapTypeContainer: {
    position: "absolute",
    left: 16,
    top: 16,
    flexDirection: "row",
    gap: 4,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  mapTypeButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  filtersContainer: {
    position: "absolute",
    right: 16,
    top: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 4,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  filterButtonActive: {
    backgroundColor: "rgba(99, 91, 255, 0.1)",
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderColor: "#635BFF",
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    width: 8,
    height: 8,
    backgroundColor: "#635BFF",
    borderRadius: 2,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748b",
  },
})