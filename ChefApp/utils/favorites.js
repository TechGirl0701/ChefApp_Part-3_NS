import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "FAVORITE_RECIPES";

export async function getFavorites() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveFavorite(recipe) {
  const favorites = await getFavorites();

  // prevent duplicates
  if (favorites.some((r) => r.idMeal === recipe.idMeal)) return;

  favorites.push(recipe);
  await AsyncStorage.setItem(KEY, JSON.stringify(favorites));
}

export async function removeFavorite(idMeal) {
  const favorites = await getFavorites();
  const updated = favorites.filter((r) => r.idMeal !== idMeal);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}
