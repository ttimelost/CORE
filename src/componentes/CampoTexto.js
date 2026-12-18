import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { borda, superficie, texto, textoSecundario, textoSuave, espacoLg, espacoMd, espacoXs, fonteRotulo, raioSm } from "../tema";

export default function CampoTexto({ rotulo, style, ...props }) {
  return (
    <View style={styles.container}>
      {rotulo ? <Text style={styles.rotulo}>{rotulo}</Text> : null}
      <TextInput
        style={[styles.entrada, style]}
        placeholderTextColor={textoSuave}
        accessibilityLabel={rotulo}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: espacoLg,
  },
  rotulo: {
    color: textoSecundario,
    fontSize: fonteRotulo,
    marginBottom: espacoXs,
  },
  entrada: {
    backgroundColor: superficie,
    color: texto,
    borderRadius: raioSm,
    borderWidth: 1,
    borderColor: borda,
    paddingHorizontal: espacoMd,
    paddingVertical: espacoMd,
    fontSize: 16,
  },
});
