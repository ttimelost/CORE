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
import { useCategorias } from "../contexts/CategoriasContext";
import { formatarMoeda } from "../utils/formatarMoeda";

export default function TelaCategorias({ navigation }) {
  const {
    categorias,
    mesSelecionado,
    alterarMes,
    alterarMesParaAtual,
    aAtribuir,
    orcamentoMensal,
  } = useCategorias();

  const secoes = Array.from(new Set(categorias.map(
    (item) => item.grupo))).map(
      (grupo) => ({
        grupo,
        data: categorias.filter((item) => item.grupo === grupo),
      })
    );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.resumoMensal}>
        <Text style={styles.disponivelParaAtribuir}>
          Disponível para atribuir: {formatarMoeda(aAtribuir)}
        </Text>
        <View style={styles.resumoLinha}>
          <View>
            <Text style={styles.resumoRotulo}>Receitas</Text>
            <Text style={styles.resumoValor}>
              {formatarMoeda(orcamentoMensal.receitas)}
            </Text>
          </View>
          <View>
            <Text style={styles.resumoRotulo}>Gastos</Text>
            <Text style={styles.resumoValor}>
              {formatarMoeda(orcamentoMensal.gastos)}
            </Text>
          </View>
          <View>
            <Text style={styles.resumoRotulo}>Atribuído</Text>
            <Text style={styles.resumoValor}>
              {formatarMoeda(orcamentoMensal.atribuicoes)}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.header}>
        <Text style={styles.titulo}>Categorias</Text>
        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={() => navigation.navigate("EditarCategoria")}
        >
          <Text style={styles.textoBotaoAdicionar}>Adicionar</Text>
        </TouchableOpacity>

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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121315",
    paddingHorizontal: 20,
  },
  resumoMensal: {
    marginTop: 12,
    marginBottom: 8,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#1b1c21",
  },
  disponivelParaAtribuir: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  resumoLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  resumoRotulo: {
    color: "#aaa",
    fontSize: 12,
  },
  resumoValor: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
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
    fontSize: 15,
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
  }
});