import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { formatarMoeda } from "../utils/formatarMoeda";

function formatarDataCurta(data) {
  if (typeof data === "string" && /^\d{4}-\d{2}-\d{2}/.test(data)) {
    const [ano, mes, dia] = data.slice(0, 10).split("-");
    return `${dia}/${mes}/${ano}`;
  }
  return data ?? "";
}

export default function Transacao({ transacao, navigation }) {
  const categoria = String(transacao.id_categoria) === String(0) ?
    "A Atribuir" : transacao.id_categoria;

  const negativo = Number(transacao.valor) < 0;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate("EditarTransacao", { transacao })}
    >
      <View style={styles.cardContainer}>
        <View style={styles.esquerda}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {transacao.beneficiario || "Sem beneficiário"}
          </Text>
          <Text style={styles.cardBody} numberOfLines={1}>
            {categoria} · {formatarDataCurta(transacao.data)}
          </Text>
          {transacao.memo ? (
            <Text style={styles.memo} numberOfLines={2}>{transacao.memo}</Text>
          ) : null}
        </View>

        <Text style={[styles.valor, negativo ? styles.valorNegativo : styles.valorPositivo]}>
          {formatarMoeda(transacao.valor)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28292e",
    padding: 16,
    borderRadius: 8,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  esquerda: {
    flex: 1,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#fff",
  },
  cardBody: {
    fontSize: 13,
    color: "#aaa",
  },
  memo: {
    fontSize: 13,
    color: "#d0d4dd",
    marginTop: 4,
  },
  valor: {
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 0,
  },
  valorPositivo: {
    color: "#86EFAC",
  },
  valorNegativo: {
    color: "#ff6b6b",
  },
});