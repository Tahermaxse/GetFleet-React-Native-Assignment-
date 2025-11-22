import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet"
import { useRouter } from "expo-router"
import { AlertTriangle } from "lucide-react-native"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ActivityIndicator,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native"

import { BottomNavigation } from "@/components/dashboard/BottomNavigation"
import { Header } from "@/components/dashboard/Header"
import { MapComponent } from "@/components/dashboard/MapComponent"
import { VehicleFilters } from "@/components/dashboard/VehicleFilters"
import { VehicleList } from "@/components/dashboard/VehicleList"
import {
  fetchDevices,
  fetchPositions,
  mergeDeviceLocations,
  validateSession,
  type DeviceLocation,
} from "@/lib/api/getfleet"
import { clearSessionToken, getSessionToken } from "@/lib/session"

type TabKey = "vehicles" | "drivers" | "alerts"

async function fetchFleetData(): Promise<DeviceLocation[]> {
  const token = await getSessionToken()
  if (!token) {
    throw new Error("NO_TOKEN")
  }

  await validateSession(token)
  const [devices, positions] = await Promise.all([
    fetchDevices(token),
    fetchPositions(token),
  ])

  return mergeDeviceLocations(devices, positions)
}

const { height } = Dimensions.get("window")

export default function DashboardPage() {
  const router = useRouter()
  const bottomSheetRef = useRef<BottomSheet | null>(null)
  const [activeTab, setActiveTab] = useState<TabKey>("vehicles")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)
  const [allGroupsChecked, setAllGroupsChecked] = useState(true)

  // Data fetching state
  const [points, setPoints] = useState<DeviceLocation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const snapPoints = useMemo(() => ["5%", "45%", "70%", "95%"], [])

  const handleLogout = useCallback(async () => {
    await clearSessionToken()
    router.replace("/login")
  }, [router])

  const loadFleetData = useCallback(async () => {
    try {
      setIsLoading(true)
      setIsError(false)
      setError(null)

      const data = await fetchFleetData()
      setPoints(data)
    } catch (err) {
      console.error("Failed to fetch fleet data:", err)
      setIsError(true)
      setError(err instanceof Error ? err : new Error("Unknown error"))

      if (err instanceof Error && err.message === "NO_TOKEN") {
        await clearSessionToken()
        router.replace("/login")
      }
    } finally {
      setIsLoading(false)
    }
  }, [router])

  useEffect(() => {
    loadFleetData()
  }, [loadFleetData])

  useEffect(() => {
    const interval = setInterval(() => {
      loadFleetData()
    }, 60 * 1000)

    return () => clearInterval(interval)
  }, [loadFleetData])

  useEffect(() => {
    if (isError && error) {
      if (error.message === "NO_TOKEN") {
        clearSessionToken()
        router.replace("/login")
      }
    }
  }, [isError, error, router])

  const enrichedPoints = useMemo(
    () =>
      points.map((point) => ({
        point,
        normalizedStatus: point.device.status?.toLowerCase() ?? "unknown",
      })),
    [points]
  )

  const statusOptions = useMemo(() => {
    const statuses = new Set(enrichedPoints.map((e) => e.normalizedStatus))
    return ["all", ...Array.from(statuses)]
  }, [enrichedPoints])

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return enrichedPoints
      .filter(({ normalizedStatus, point }) => {
        const matchesStatus = statusFilter === "all" || normalizedStatus === statusFilter
        if (!matchesStatus) return false
        if (!query) return true
        const identifier = (point.device.name ?? `Device #${point.device.id}`).toLowerCase()
        const location = (point.position.address ?? "").toLowerCase()
        return identifier.includes(query) || location.includes(query)
      })
      .map(({ point }) => point)
  }, [enrichedPoints, statusFilter, searchQuery])

  const errorMessage = isError ? "Unable to load fleet data. Please sign in again." : null

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Header />

        <View style={styles.mapContainer}>
          {isLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#635BFF" />
              <Text style={styles.loadingText}>Fetching latest positions...</Text>
            </View>
          )}

          {!isLoading && errorMessage && (
            <View style={styles.errorOverlay}>
              <View style={styles.errorCard}>
                <AlertTriangle size={20} color="#b91c1c" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            </View>
          )}

          {!isError && (
            <MapComponent
              points={points}
              selectedVehicle={selectedVehicle}
            />
          )}
        </View>

        <BottomSheet
          ref={bottomSheetRef}
          index={1}
          snapPoints={snapPoints}
          enablePanDownToClose={true}
        >
          <BottomSheetView style={styles.bottomSheetContent}>
            <View style={styles.tabsContainer}>
              {(["vehicles", "drivers", "alerts"] as TabKey[]).map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.tab,
                    activeTab === tab && styles.tabActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.tabTextActive,
                    ]}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {activeTab === "vehicles" && (
              <View style={styles.vehiclesContent}>
                <VehicleFilters
                  statusOptions={statusOptions}
                  statusFilter={statusFilter}
                  onStatusChange={setStatusFilter}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  allGroupsChecked={allGroupsChecked}
                  onToggleAllGroups={setAllGroupsChecked}
                />
                <VehicleList
                  vehicles={filteredVehicles}
                  selectedVehicle={selectedVehicle}
                  onSelectVehicle={setSelectedVehicle}
                />
              </View>
            )}

            {activeTab === "drivers" && (
              <View style={styles.placeholderContent}>
                <Text style={styles.placeholderText}>
                  Drivers section coming soon
                </Text>
              </View>
            )}

            {activeTab === "alerts" && (
              <View style={styles.placeholderContent}>
                <Text style={styles.placeholderText}>
                  Alerts section coming soon
                </Text>
              </View>
            )}
          </BottomSheetView>
        </BottomSheet>

        <View style={styles.bottomNav}>
          <BottomNavigation
            onLiveClick={() => {
              bottomSheetRef.current?.snapToIndex(1)
            }}
            onMoreClick={handleLogout}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    maxWidth: 400,
    width: "100%",
    alignSelf: "center",
  },
  mapContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
    position: "relative",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: "#64748b",
  },
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
    padding: 16,
  },
  errorCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#fecaca",
    backgroundColor: "#fef2f2",
    padding: 16,
  },
  errorText: {
    flex: 1,
    fontSize: 14,
    color: "#b91c1c",
  },
  bottomSheetContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  handleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 8,
    paddingBottom: 4,
    position: "relative",
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#cbd5e1",
    borderRadius: 2,
  },
  closeButton: {
    position: "absolute",
    right: 0,
    top: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 18,
    color: "#64748b",
    fontWeight: "600",
  },
  tabsContainer: {
    flexDirection: "row",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 8,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "rgba(99, 91, 255, 0.1)",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748b",
  },
  tabTextActive: {
    color: "#635BFF",
  },
  vehiclesContent: {
    flex: 1,
    gap: 16,
  },
  placeholderContent: {
    flex: 1,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10000,
  },
})