import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { saveFavorite } from "../utils/favorites";
import { useState } from "react";

export default function FullRecipeScreen() {
  const { recipe } = useLocalSearchParams();
  const parsed = JSON.parse(recipe);

  const [saved, setSaved] = useState(false);

  async function handleSave() {
    await saveFavorite(parsed);
    setSaved(true);
  }

  // Extract ingredients + measures from API fields
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = parsed[`strIngredient${i}`];
    const measure = parsed[`strMeasure${i}`];
    if (ing && ing.trim() !== "") {
      ingredients.push(`${measure} ${ing}`);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{parsed.strMeal}</Text>
      <Text style={styles.subtitle}>
        {parsed.strCategory} • {parsed.strArea}
      </Text>

      <Image source={{ uri: parsed.strMealThumb }} style={styles.image} />

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {ingredients.map((item, index) => (
        <Text key={index} style={styles.text}>• {item}</Text>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>
      <Text style={styles.text}>{parsed.strInstructions}</Text>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {saved ? "Saved!" : "Save to Favorites"}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF", padding: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#F4A6C1", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20 },
  image: { width: "100%", height: 250, borderRadius: 12, marginBottom: 20 },
  sectionTitle: { fontSize: 22, fontWeight: "600", color: "#333", marginTop: 20 },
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
