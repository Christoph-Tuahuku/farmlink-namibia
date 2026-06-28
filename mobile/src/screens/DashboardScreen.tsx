// mobile/src/screens/DashboardScreen.tsx
import { View, Text, StyleSheet } from "react-native";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FarmLink Namibia</Text>
      <Text>Farmer Dashboard</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0fdf4" },
  title: { fontSize: 24, fontWeight: "bold", color: "#166534", marginBottom: 12 },
});