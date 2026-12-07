import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function GrupoCategoria({ grupo, navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo} numberOfLines={1}>{grupo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingBottom: 4,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
});