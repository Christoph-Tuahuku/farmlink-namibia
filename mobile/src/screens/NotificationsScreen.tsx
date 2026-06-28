import { View, Text, FlatList, StyleSheet } from "react-native";

const demoNotifications = [
  {
    id: "1",
    title: "Vaccination Reminder",
    message: "NA-001-CATTLE is due for FMD vaccination.",
    type: "VACCINATION",
    read: false,
  },
  {
    id: "2",
    title: "Disease Outbreak Alert",
    message: "Foot-and-mouth warning issued for Otjozondjupa.",
    type: "OUTBREAK",
    read: false,
  },
  {
    id: "3",
    title: "Meatco Opportunity",
    message: "Meatco is buying cattle in your region this week.",
    type: "MEATCO",
    read: true,
  },
  {
    id: "4",
    title: "Permit Approved",
    message: "Your livestock movement permit has been approved.",
    type: "PERMIT",
    read: true,
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.subtitle}>Alerts from FarmLink Namibia</Text>

      <FlatList
        data={demoNotifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, !item.read && styles.unread]}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.message}>{item.message}</Text>
            <Text style={styles.type}>{item.type}</Text>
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
  unread: {
    backgroundColor: "#ecfdf5",
    borderColor: "#86efac",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#14532d",
  },
  message: {
    marginTop: 6,
    color: "#374151",
  },
  type: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    color: "#15803d",
  },
});