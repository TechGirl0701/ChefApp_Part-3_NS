import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function RecipeDetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recipe #{id}</Text>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      <Text style={styles.text}>• Ingredient 1{"\n"}• Ingredient 2{"\n"}• Ingredient 3</Text>

      <Text style={styles.sectionTitle}>Instructions</Text>
      <Text style={styles.text}>
        1. Step one{"\n"}2. Step two{"\n"}3. Step three
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add to Favorites</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF", padding: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#F4A6C1", marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "600", color: "#333", marginTop: 20 },
  text: { fontSize: 16, color: "#555", marginTop: 8, lineHeight: 22 },
  button: {
    backgroundColor: "#F4A6C1",
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center",
  },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
});
