import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { formatarMoeda } from "../utils/formatarMoeda";

export default function ResumoOrcamento({ valor }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.valor}>{formatarMoeda(valor)}</Text>
        <Text style={styles.rotulo}>A atribuir</Text>
      </View>
      <View style={styles.botao}>
        <Text style={styles.textoBotao}>Atribuir</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#305A10",
    borderRadius: 32,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingVertical: 12,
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
    backgroundColor: "#508316",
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
