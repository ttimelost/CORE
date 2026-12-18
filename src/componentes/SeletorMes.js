import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { mesAtual } from "../utils/mesmoMes";
import { positivo, superficie, texto, espacoSm, fontePequena, fonteSubtitulo, raioMd } from "../tema";

const NOMES_MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

function formatarMes(mes) {
  const [ano, numeroMes] = String(mes).split("-").map(Number);
  return `${NOMES_MESES[numeroMes - 1] ?? mes} ${ano}`;
}

function Seta({ simbolo, rotulo, onPress }) {
  return (
    <TouchableOpacity
      style={styles.seta}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
    >
      <Text style={styles.textoSeta}>{simbolo}</Text>
    </TouchableOpacity>
  );
}

export default function SeletorMes({ mes, onAnterior, onProximo, onAtual }) {
  const ehMesAtual = mes === mesAtual();

  return (
    <View style={styles.container}>
      <Seta simbolo="‹" rotulo="Mês anterior" onPress={onAnterior} />

      <View style={styles.centro}>
        <Text style={styles.mes}>{formatarMes(mes)}</Text>
        {!ehMesAtual ? (
          <TouchableOpacity onPress={onAtual} accessibilityRole="button">
            <Text style={styles.hoje}>Voltar para o mês atual</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <Seta simbolo="›" rotulo="Próximo mês" onPress={onProximo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: superficie,
    borderRadius: raioMd,
    paddingVertical: espacoSm,
    paddingHorizontal: espacoSm,
    marginBottom: espacoSm,
  },
  seta: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  textoSeta: {
    color: texto,
    fontSize: 28,
    lineHeight: 30,
  },
  centro: {
    alignItems: "center",
  },
  mes: {
    color: texto,
    fontSize: fonteSubtitulo,
    fontWeight: "600",
  },
  hoje: {
    color: positivo,
    fontSize: fontePequena,
    marginTop: 2,
  },
});
