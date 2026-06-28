import { View, Text, FlatList, StyleSheet } from "react-native";

const demoLivestock = [
  {
    id: "1",
    earTag: "NA-001-CATTLE",
    species: "CATTLE",
    breed: "Brahman",
    weightKg: 420,
    status: "ACTIVE",
  },
  {
    id: "2",
    earTag: "NA-014-SHEEP",
    species: "SHEEP",
    breed: "Damara",
    weightKg: 42,
    status: "ACTIVE",
  },
  {
    id: "3",
    earTag: "NA-022-GOAT",
    species: "GOAT",
    breed: "Boer",
    weightKg: 38,
    status: "ACTIVE",
  },
];

export default function LivestockScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Livestock</Text>
      <Text style={styles.subtitle}>Registered animals linked to NamLITS ear tags</Text>

      <FlatList
        data={demoLivestock}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.tag}>{item.earTag}</Text>
            <Text style={styles.text}>
              {item.species} • {item.breed}
            </Text>
            <Text style={styles.text}>Weight: {item.weightKg} kg</Text>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#166534",
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 16,
    color: "#4b5563",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#dcfce7",
  },
  tag: {
    fontSize: 16,
    fontWeight: "700",
    color: "#14532d",
  },
  text: {
    marginTop: 4,
    color: "#374151",
  },
  status: {
    marginTop: 8,
    fontWeight: "600",
    color: "#15803d",
  },
});