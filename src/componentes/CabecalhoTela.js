import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { superficie, texto, espacoLg, espacoMd, espacoXxl, fonteCorpo, fonteTitulo, raioSm } from "../tema";

export default function CabecalhoTela({ titulo, onVoltar }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo} numberOfLines={1}>{titulo}</Text>
      {onVoltar ? (
        <TouchableOpacity
          style={styles.voltar}
          onPress={onVoltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Text style={styles.textoVoltar}>Voltar</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: espacoLg,
    marginBottom: espacoXxl,
  },
  titulo: {
    flex: 1,
    color: texto,
    fontSize: fonteTitulo,
    fontWeight: "700",
    marginRight: espacoMd,
  },
  voltar: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: espacoLg,
    borderRadius: raioSm,
    backgroundColor: superficie,
  },
  textoVoltar: {
    color: texto,
    fontSize: fonteCorpo,
  },
});
