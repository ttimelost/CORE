import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { formatarMoeda } from "../utils/formatarMoeda";

export function obterCoresResumo(valor) {
  if (valor == null || Number(valor) === 0) {
    return { base: null, botao: null };
  }

  return valor > 0
    ? { base: "#305A10", botao: "#508316" }
    : { base: "#EF4444", botao: "#A33333" };
}

export default function ResumoOrcamento({ valor }) {
  const cores = obterCoresResumo(valor);

  if (!cores.base) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.base }]}>
      <View>
        <Text style={styles.valor}>{formatarMoeda(valor)}</Text>
        <Text style={styles.rotulo}>A atribuir</Text>
      </View>
      <View style={[styles.botao, { backgroundColor: cores.botao }]}>
        <Text style={styles.textoBotao}>Atribuir</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 32,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingVertical: 8,
    paddingHorizontal: 20,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  valor: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  rotulo: {
    color: "#e1ecd8",
    fontSize: 14,
    marginTop: 2,
  },
  botao: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
