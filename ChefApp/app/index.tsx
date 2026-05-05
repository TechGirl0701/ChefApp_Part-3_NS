import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ChefApp</Text>
      <Text style={styles.subtitle}>Your personal recipe companion</Text>

      <View style={styles.cardContainer}>
        <Link href="/recipes" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>Recipes</Text>
            <Text style={styles.cardText}>Browse all your saved recipes</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/random-recipe" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>API: Random Recipe</Text>
            <Text style={styles.cardText}>Fetch a recipe from TheMealDB</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/favorites" asChild>
            <TouchableOpacity style={styles.card}>
                <Text style={styles.cardTitle}>Favorites</Text>
                <Text style={styles.cardText}>Your saved recipes</Text>
            </TouchableOpacity>
        </Link>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>Favorites</Text>
          <Text style={styles.cardText}>Your top saved dishes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  title: { fontSize: 32, fontWeight: "700", color: "#F4A6C1", marginTop: 10 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20 },
  cardContainer: { gap: 16 },
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: "#F4A6C1",
  },
  cardTitle: { fontSize: 20, fontWeight: "600", color: "#333" },
  cardText: { fontSize: 14, color: "#666", marginTop: 4 },
});
