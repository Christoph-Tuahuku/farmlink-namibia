import { View, Text, FlatList, StyleSheet } from "react-native";

const demoHealthRecords = [
  {
    id: "1",
    livestock: "NA-001-CATTLE",
    type: "VACCINATION",
    description: "FMD vaccination completed",
    date: "2026-06-10",
    nextDueDate: "2026-12-10",
  },
  {
    id: "2",
    livestock: "NA-014-SHEEP",
    type: "DEWORMING",
    description: "Routine deworming treatment",
    date: "2026-06-15",
    nextDueDate: "2026-09-15",
  },
  {
    id: "3",
    livestock: "NA-022-GOAT",
    type: "INSPECTION",
    description: "Veterinary inspection passed",
    date: "2026-06-20",
    nextDueDate: undefined,
  },
];

export default function HealthScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Health Records</Text>
      <Text style={styles.subtitle}>Vaccinations, treatments, and inspections</Text>

      <FlatList
        data={demoHealthRecords}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.livestock}>{item.livestock}</Text>
            <Text style={styles.type}>{item.type}</Text>
            <Text style={styles.text}>{item.description}</Text>
            <Text style={styles.text}>Date: {item.date}</Text>
            {item.nextDueDate ? (
              <Text style={styles.due}>Next due: {item.nextDueDate}</Text>
            ) : null}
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
  livestock: {
    fontSize: 16,
    fontWeight: "700",
    color: "#14532d",
  },
  type: {
    marginTop: 4,
    fontWeight: "600",
    color: "#15803d",
  },
  text: {
    marginTop: 4,
    color: "#374151",
  },
  due: {
    marginTop: 8,
    fontWeight: "600",
    color: "#b45309",
  },
});