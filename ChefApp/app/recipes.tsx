import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

const sampleRecipes = [
  { id: "1", title: "Spaghetti Carbonara" },
  { id: "2", title: "Chicken Alfredo" },
  { id: "3", title: "Beef Stir Fry" },
];

export default function RecipesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={sampleRecipes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <Link href={`/recipe-details?id=${item.id}`} asChild>
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>Tap to view details</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: "#F4A6C1",
  },
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  cardText: { fontSize: 14, color: "#666", marginTop: 4 },
});
