import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { getFavorites } from "../utils/favorites";
import { Link } from "expo-router";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);

  async function load() {
    const data = await getFavorites();
    setFavorites(data);
  }

  useEffect(() => {
    load();
  }, []);


  return (
    <View style={styles.container}>
      {favorites.length === 0 && (
        <Text style={styles.empty}>No favorites yet.</Text>
      )}

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: "/full-recipe",
              params: { recipe: JSON.stringify(item) },
            }}
            asChild
          >
            <TouchableOpacity style={styles.card}>
              <Image source={{ uri: item.strMealThumb }} style={styles.image} />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.strMeal}</Text>
                <Text style={styles.cardText}>
                  {item.strCategory} • {item.strArea}
                </Text>
              </View>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "#777",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: "#F4A6C1",
    alignItems: "center",
    gap: 12,
  },
  image: { width: 70, height: 70, borderRadius: 8 },
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  cardText: { fontSize: 14, color: "#666", marginTop: 4 },
});
