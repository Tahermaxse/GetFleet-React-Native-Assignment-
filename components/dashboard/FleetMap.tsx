import type { DeviceLocation } from "@/lib/api/getfleet"
import { memo } from "react"
import { StyleSheet, Text, View } from "react-native"

// Safe import for react-native-maps (requires native build)
let MapView: any = null
let Marker: any = null
let Circle: any = null
let PROVIDER_GOOGLE: any = null
let mapsAvailable = false

try {
  const maps = require("react-native-maps")
  MapView = maps.default || maps.MapView
  Marker = maps.Marker
  Circle = maps.Circle
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE
  mapsAvailable = true
} catch (error) {
  console.warn("react-native-maps not available. A development build is required.")
  mapsAvailable = false
}

type FleetMapProps = {
  points: DeviceLocation[]
  activeDeviceName?: string | null
}

const defaultCenter = {
  latitude: 20.5937,
  longitude: 78.9629,
  latitudeDelta: 20,
  longitudeDelta: 20,
}

function FleetMapComponent({ points, activeDeviceName }: FleetMapProps) {
  // Fallback UI if maps are not available
  if (!mapsAvailable || !MapView) {
    return (
      <View style={[styles.container, styles.fallbackContainer]}>
        <Text style={styles.fallbackText}>
          Maps require a development build{"\n"}
          Run: npx expo prebuild && npx expo run:android
        </Text>
        <Text style={styles.fallbackSubtext}>
          {points.length} vehicle{points.length !== 1 ? "s" : ""} loaded
        </Text>
      </View>
    )
  }

  const region = points.length
    ? {
        latitude: points[0].position.latitude,
        longitude: points[0].position.longitude,
        latitudeDelta: 5,
        longitudeDelta: 5,
      }
    : defaultCenter

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        provider={PROVIDER_GOOGLE}
      >
        {points.map(({ device, position }) => {
          const isActive = activeDeviceName ? device.name === activeDeviceName : false
          const color = isActive ? "#4C1D95" : "#635BFF"

          return (
            <View key={device.id}>
              <Circle
                center={{
                  latitude: position.latitude,
                  longitude: position.longitude,
                }}
                radius={isActive ? 1200 : 1000}
                fillColor={`${color}BF`}
                strokeColor={color}
                strokeWidth={2}
              />
              <Marker
                coordinate={{
                  latitude: position.latitude,
                  longitude: position.longitude,
                }}
                title={device.name}
                description={`Status: ${device.status ?? "Unknown"} | Speed: ${position.speed ?? 0} km/h`}
              />
            </View>
          )
        })}
      </MapView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
  fallbackContainer: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    padding: 24,
  },
  fallbackText: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 8,
    fontWeight: "500",
  },
  fallbackSubtext: {
    fontSize: 12,
    color: "#94a3b8",
    textAlign: "center",
  },
})

const FleetMap = memo(FleetMapComponent)
export default FleetMap