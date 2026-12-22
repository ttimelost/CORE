import React, { useMemo } from "react";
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
import ResumoOrcamento, { obterCoresResumo } from "../componentes/ResumoOrcamento";
import SeletorMes from "../componentes/SeletorMes";
import { useCategorias } from "../contexts/CategoriasContext";
import { fundo, primaria, texto, textoSuave, espacoLg, espacoMd, espacoXl, espacoXxl, fonteCorpo, fonteTitulo, raioPill } from "../tema";

export default function TelaCategorias({ navigation }) {
  const {
    categorias,
    mesSelecionado,
    alterarMes,
    alterarMesParaAtual,
    aAtribuir,
  } = useCategorias();
  const corResumo = obterCoresResumo(aAtribuir).base;

  const secoes = useMemo(
    () =>
      Array.from(new Set(categorias.map((item) => item.grupo))).map(
        (grupo) => ({
          grupo,
          data: categorias.filter((item) => item.grupo === grupo),
        })
      ),
    [categorias]
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, corResumo ? { backgroundColor: corResumo } : null]}
      edges={["top"]}
    >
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
          </View>

          <SeletorMes
            mes={mesSelecionado}
            onAnterior={() => alterarMes(-1)}
            onProximo={() => alterarMes(1)}
            onAtual={alterarMesParaAtual}
          />

          <SectionList
            showsVerticalScrollIndicator={false}
            sections={secoes}
            keyExtractor={(item) => String(item.id)}
            style={styles.lista}
            contentContainerStyle={styles.conteudoLista}
            stickySectionHeadersEnabled={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            automaticallyAdjustKeyboardInsets
            renderSectionHeader={({ section }) => (
              <GrupoCategoria grupo={section.grupo} />
            )}
            renderItem={({ item }) => (
              <Categoria categoria={item} navigation={navigation} />
            )}
            ListEmptyComponent={
              <Text style={styles.vazio}>
                Nenhuma categoria ainda. Toque em + para criar a primeira.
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
    backgroundColor: fundo,
  },
  container: {
    flex: 1,
    backgroundColor: fundo,
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: espacoXl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: espacoLg,
    marginBottom: espacoMd,
  },
  titulo: {
    flexShrink: 1,
    fontWeight: "700",
    fontSize: fonteTitulo,
    color: texto,
    marginRight: espacoMd,
  },
  botaoAdicionar: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: primaria,
    borderRadius: raioPill,
  },
  textoBotaoAdicionar: {
    color: texto,
    fontSize: 26,
    lineHeight: 28,
    fontWeight: "600",
  },
  lista: {
    flex: 1,
  },
  conteudoLista: {
    paddingBottom: espacoXxl,
  },
  vazio: {
    color: textoSuave,
    fontSize: fonteCorpo,
    textAlign: "center",
    marginTop: espacoXxl,
  },
});
