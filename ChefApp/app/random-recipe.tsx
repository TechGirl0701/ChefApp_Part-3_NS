import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { Link } from "expo-router";

export default function RandomRecipeScreen() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchRecipe() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
      const data = await response.json();

      if (!data.meals) {
        throw new Error("No recipe found");
      }

      setRecipe(data.meals[0]);
    } catch (err) {
      setError("Failed to load recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRecipe();
  }, []);

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#F4A6C1" />}

      {error && <Text style={styles.error}>{error}</Text>}

      {recipe && (
        <>
          <Text style={styles.title}>{recipe.strMeal}</Text>
          <Text style={styles.subtitle}>
            {recipe.strCategory} • {recipe.strArea}
          </Text>

          <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />

          <Link
            href={{
              pathname: "/full-recipe",
              params: { recipe: JSON.stringify(recipe) },
            }}
            asChild
          >
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>View Full Recipe</Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity style={styles.button} onPress={fetchRecipe}>
            <Text style={styles.buttonText}>Get Another Recipe</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF", padding: 20, alignItems: "center" },
  title: { fontSize: 26, fontWeight: "700", color: "#F4A6C1", marginTop: 10, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#556", marginBottom: 20 },
  image: { width: 250, height: 250, borderRadius: 12, marginBottom: 20 },
  button: {
    backgroundColor: "#F4A6C1",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
    width: "80%",
  },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  error: { color: "red", fontSize: 16, marginBottom: 20 },
});
