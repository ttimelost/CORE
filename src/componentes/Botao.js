import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { perigo, primaria, superficie, texto, espacoLg, fonteCorpo, raioSm } from "../tema";

const FUNDO_POR_VARIANTE = {
  primario: primaria,
  perigo,
  secundario: superficie,
};

export default function Botao({
  titulo,
  onPress,
  variante = "primario",
  desabilitado = false,
  style,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: FUNDO_POR_VARIANTE[variante] },
        desabilitado && styles.desabilitado,
        style,
      ]}
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityLabel={titulo}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: espacoLg,
    borderRadius: raioSm,
  },
  texto: {
    color: texto,
    fontSize: fonteCorpo,
    fontWeight: "600",
  },
  desabilitado: {
    opacity: 0.5,
  },
});
