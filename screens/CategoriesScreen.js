import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function CategoriesScreen({ navigation }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => res.json())
      .then(data => setCategories(data.categories));
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.idCategory}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Meals", { category: item.strCategory })}
          >
            <Image source={{ uri: item.strCategoryThumb }} style={styles.image} />
            <Text style={styles.text}>{item.strCategory}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  card: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#e1f5fe", 
    marginBottom: 12, 
    padding: 10, 
    borderRadius: 10 
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  text: { fontSize: 18, fontWeight: "bold" }
});
