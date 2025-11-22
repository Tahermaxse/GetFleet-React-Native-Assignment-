import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native"
import { Search, ChevronDown } from "lucide-react-native"

interface VehicleFiltersProps {
  statusOptions: string[]
  statusFilter: string
  onStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  allGroupsChecked: boolean
  onToggleAllGroups: (checked: boolean) => void
}

export function VehicleFilters({
  statusOptions,
  statusFilter,
  onStatusChange,
  searchQuery,
  onSearchChange,
  allGroupsChecked,
  onToggleAllGroups,
}: VehicleFiltersProps) {
  return (
    <View style={styles.container}>
      {/* Status Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}
        >
          {statusOptions.map((status) => (
            <TouchableOpacity
              key={status}
              onPress={() => onStatusChange(status)}
              style={styles.tab}
            >
              <Text
                style={[
                  styles.tabText,
                  statusFilter === status && styles.tabTextActive,
                ]}
              >
                {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
              </Text>
              {statusFilter === status && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Search
            size={16}
            color="#94a3b8"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search..."
            value={searchQuery}
            onChangeText={onSearchChange}
            style={styles.searchInput}
            placeholderTextColor="#94a3b8"
          />
        </View>

        <TouchableOpacity
          style={styles.groupsButton}
          onPress={() => onToggleAllGroups(!allGroupsChecked)}
        >
          <View style={styles.checkbox}>
            {allGroupsChecked && <View style={styles.checkboxChecked} />}
          </View>
          <Text style={styles.groupsText}>All Groups</Text>
          <ChevronDown size={14} color="#0f172a" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  tabsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tabsScroll: {
    gap: 24,
    paddingBottom: 0,
  },
  tab: {
    paddingBottom: 8,
    position: "relative",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#64748b",
  },
  tabTextActive: {
    color: "#635BFF",
  },
  tabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: "#635BFF",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 8,
  },
  searchInputWrapper: {
    flex: 1,
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: "50%",
    transform: [{ translateY: -8 }],
    zIndex: 1,
  },
  searchInput: {
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingLeft: 36,
    paddingRight: 12,
    fontSize: 14,
  },
  groupsButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#635BFF",
    backgroundColor: "rgba(99, 91, 255, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  checkbox: {
    width: 14,
    height: 14,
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
  groupsText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f172a",
  },
})