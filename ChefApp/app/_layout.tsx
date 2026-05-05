import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#FFFFFF" },
          headerTitleStyle: {
            color: "#F4A6C1",
            fontWeight: "600",
            fontSize: 20,
          },
          headerShadowVisible: true,
        }}
      >
        <Stack.Screen name="index" options={{ title: "ChefApp" }} />
        <Stack.Screen name="recipes" options={{ title: "Recipes" }} />
        <Stack.Screen name="recipe-details" options={{ title: "Recipe Details" }} />
        <Stack.Screen name="random-recipe" options={{ title: "Random Recipe" }} />
        <Stack.Screen name="full-recipe" options={{ title: "Full Recipe" }} />
        <Stack.Screen name="favorites" options={{ title: "Favorites" }} />
      </Stack>
      <StatusBar style={Platform.OS === "ios" ? "dark" : "auto"} />
    </>
  );
}
