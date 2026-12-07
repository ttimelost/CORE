import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Transacao from "../componentes/Transacao";
import { useTransacoes } from "../contexts/TransacoesContext";

export default function TelaTransacoes({ navigation }) {
  const { transacoes } = useTransacoes();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Transações</Text>
        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={() => navigation.navigate("EditarTransacao")}
        >
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        keyExtractor={(item) => String(item.id)}
        data={transacoes}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <Transacao transacao={item} navigation={navigation} />
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma transação ainda. Toque em Adicionar para registrar a primeira.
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    marginBottom: 8,
  },
  titulo: {
    flexShrink: 1,
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginRight: 12,
  },
  botaoAdicionar: {
    backgroundColor: "#356859",
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  lista: {
    paddingBottom: 24,
  },
  vazio: {
    color: "#aaa",
    fontSize: 15,
    textAlign: "center",
    marginTop: 32,
  },
});