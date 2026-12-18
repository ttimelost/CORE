import React from "react";
import {
  Text,
  View,
  StyleSheet,
  SectionList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Categoria from "../componentes/Categoria";
import GrupoCategoria from "../componentes/GrupoCategoria";
import ResumoOrcamento from "../componentes/ResumoOrcamento";
import { useCategorias } from "../contexts/CategoriasContext";

export default function TelaCategorias({ navigation }) {
  const {
    categorias,
    mesSelecionado,
    alterarMes,
    alterarMesParaAtual,
    aAtribuir,
  } = useCategorias();

  const secoes = Array.from(new Set(categorias.map(
    (item) => item.grupo))).map(
      (grupo) => ({
        grupo,
        data: categorias.filter((item) => item.grupo === grupo),
      })
    );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <ResumoOrcamento valor={aAtribuir} />

        <View style={styles.conteudo}>
          <View style={styles.header}>
            <Text style={styles.titulo}>Categorias</Text>
            <TouchableOpacity
              style={styles.botaoAdicionar}
              onPress={() => navigation.navigate("EditarCategoria")}
            >
              <Text style={styles.textoBotaoAdicionar}>+</Text>
            </TouchableOpacity>
            <View>
              <Text style={styles.temp2}>{mesSelecionado}</Text>
              <TouchableOpacity
                style={styles.temp}
                onPress={(() => alterarMes(-1))}><Text>anterior</Text></TouchableOpacity>
              <TouchableOpacity
                style={styles.temp}
                onPress={(() => alterarMesParaAtual())}><Text>atual</Text></TouchableOpacity>
              <TouchableOpacity
                style={styles.temp}
                onPress={(() => alterarMes(1))}><Text>seguinte</Text></TouchableOpacity>
            </View>
          </View>

          <SectionList
            showsVerticalScrollIndicator={false}
            sections={secoes}
            keyExtractor={(item) => String(item.id)}
            style={styles.lista}
            contentContainerStyle={styles.conteudoLista}
            stickySectionHeadersEnabled={false}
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
            ListEmptyComponent={
              <Text style={styles.vazio}>
                Nenhuma categoria ainda. Toque em Adicionar para criar a primeira.
              </Text>
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#305A10",
  },
  container: {
    flex: 1,
    backgroundColor: "#121315",
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    marginBottom: 8,
  },
  titulo: {
    flexShrink: 1,
    fontWeight: "bold",
    fontSize: 28,
    color: "#fff",
    marginRight: 12,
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
    fontSize: 32,
    fontWeight: "600",
  },
  lista: {
    flex: 1,
  },
  conteudoLista: {
    paddingBottom: 24,
  },
  vazio: {
    color: "#aaa",
    fontSize: 15,
    textAlign: "center",
    marginTop: 32,
  },
  temp: {
    color: '#ff0'
  },
  temp2: {
    color: '#f00'
  },
});