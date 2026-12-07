import React from "react";
import {
  Text,
  View,
  StyleSheet,
  SectionList,
  TouchableOpacity,
} from "react-native";
import Categoria from "../componentes/Categoria";
import GrupoCategoria from "../componentes/GrupoCategoria";
import { useCategorias } from "../contexts/CategoriasContext";

export default function TelaCategorias({ navigation }) {
  const { categorias } = useCategorias();

  const secoes = Array.from(new Set(categorias.map(
    (item) => item.grupo))).map(
      (grupo) => ({
        grupo,
        data: categorias.filter((item) => item.grupo === grupo),
      })
    );

  return (
    <View style={styles.container}>
      <View style={{ alignItems: "left" }}>
        <Text style={styles.titulo}>Categorias</Text>
      </View>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => navigation.navigate("EditarCategoria")}>

        <Text style={styles.textoBotaoAdicionar}>Adicionar</Text>

      </TouchableOpacity>

      <SectionList
        showsVerticalScrollIndicator={false}
        sections={secoes}
        keyExtractor={(item) => String(item.id)}
        style={styles.lista}
        contentContainerStyle={styles.conteudoLista}
        renderSectionHeader={({ section }) => (
          <GrupoCategoria
            grupo={section.grupo}
            navigation={navigation}
          />
        )}
        renderItem={({ item }) => (
          <Categoria
            categoria={item}
            navigation={navigation}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121315",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingVertical: 24,
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 36,
    color: "#fff",
    margin: 48,
  },
  botaoAdicionar: {
    backgroundColor: "#356859",
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotaoAdicionar: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  lista: {
    width: "90%",
    marginBottom: 50,
  },
  conteudoLista: {
    paddingBottom: 24,
  },
});
