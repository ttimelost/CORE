import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useContas } from "../contexts/ContasContext";
import { formatarMoeda } from "../utils/formatarMoeda";

export default function TelaContas({ navigation }) {
  const { contas } = useContas();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Contas</Text>
        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={() => navigation.navigate("EditarConta")}
        >
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contas}
        keyExtractor={(conta) => String(conta.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.conta}
            onPress={() => navigation.navigate("EditarConta", { conta: item })}
          >
            <View style={styles.info}>
              <Text style={styles.nome} numberOfLines={1}>{item.nome}</Text>
              {item.tipo ? <Text style={styles.tipo}>{item.tipo}</Text> : null}
            </View>
            <Text style={[
              styles.saldo,
              item.saldo < 0 ? styles.saldoNegativo : null,
            ]}>
              {formatarMoeda(item.saldo)}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma conta ainda. Toque em Adicionar para criar a primeira.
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
  info: {
    flex: 1,
    marginRight: 12,
  },
  conta: {
    backgroundColor: "#28292e",
    borderRadius: 8,
    marginVertical: 6,
    padding: 16,
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nome: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  tipo: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 4,
  },
  saldo: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 0,
  },
  saldoNegativo: {
    color: "#ff6b6b",
  },
});