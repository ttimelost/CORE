import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  ID_RENDA_A_ATRIBUIR,
  NOME_RENDA_A_ATRIBUIR,
} from "../utils/categoriasSistema";

export default function ItemTransacao({ transacao, navigation }) {
  const categoria =
  String(transacao.id_categoria) === String(ID_RENDA_A_ATRIBUIR)
  ? NOME_RENDA_A_ATRIBUIR : transacao.id_categoria;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate("EditarTransacao", { transacao })}
      >
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>{transacao.valor}</Text>
          <Text style={styles.cardBody}>{categoria}</Text>
          <Text style={styles.cardBody}>{transacao.beneficiario}</Text>
          <Text style={styles.cardBody}>{transacao.memo}</Text>
          <Text style={styles.cardBody}>{transacao.data}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#28292e",
    padding: 16,
    borderRadius: 8,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#fff",
  },

  cardBody: {
    fontSize: 14,
    color: "#fff",
    padding: 2,
  },

  botao_remover: {
    borderRadius: 10,
    backgroundColor: "red",
    padding: 5,
  },
});
