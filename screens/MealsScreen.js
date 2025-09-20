import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Image } from "react-native";

export default function MealsScreen({ route }) {
  const { category } = route.params;
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then(res => res.json())
      .then(data => setMeals(data.meals));
  }, [category]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recetas de {category}</Text>
      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />
            <Text style={styles.text}>{item.strMeal}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  card: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#f1f8e9", 
    marginBottom: 12, 
    padding: 10, 
    borderRadius: 10 
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  text: { fontSize: 16 }
});
