import React from "react";
import {
  Alert,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useCategorias } from "../contexts/CategoriasContext";
import { useAtribuidos } from "../contexts/AtribuidosContext";
import { useEffect, useState } from "react";

export default function TelaEditarCategoria({ navigation, route }) {
  const {
    adicionarCategoria,
    editarCategoria,
    removerCategoria,
    mesAtual,
  } = useCategorias();
  const { atribuicoes, atribuir } = useAtribuidos();

  const categoria = route.params?.categoria;

  const editando = !!categoria;
  const atribuicaoAtual = atribuicoes.find(
    (item) =>
      String(item.id_categoria) === String(categoria?.id) &&
      String(item.mes) === String(mesAtual)
  );

  const [icone, setIcone] = useState(categoria?.icone ?? "");
  const [nome, setNome] = useState(categoria?.nome ?? "");
  const [grupo, setGrupo] = useState(categoria?.grupo ?? "");
  const [valorAtribuir, setValorAtribuir] = useState(
    String(atribuicaoAtual?.valor ?? 0)
  );
  const [alvo, setAlvo] = useState(
    categoria?.alvo == null ? "" : String(categoria.alvo)
  );

  const handleSalvar = async () => {
    const valorAtribuido = Number(valorAtribuir);
    if (!Number.isFinite(valorAtribuido) || valorAtribuido < 0) {
      Alert.alert("Valor inválido", "Informe um valor atribuído igual ou maior que zero.");
      return;
    }
    const categoriaFormulario = {
      ...(categoria?.id == null ? {} : { id: categoria.id }),
      icone,
      nome,
      grupo,
      tipoAlvo: categoria?.tipoAlvo ?? 0,
      alvo: Number(alvo) || 0,

      atribuido: categoria?.atribuido ?? 0,
      gasto: categoria?.gasto ?? 0,
    };

    try {
      let idCategoria = categoria?.id;
      if (editando) {
        await editarCategoria(categoriaFormulario);
      } else {
        idCategoria = await adicionarCategoria(categoriaFormulario);
      }

      if (atribuicaoAtual || valorAtribuido !== 0) {
        await atribuir(idCategoria, mesAtual, valorAtribuido);
      }
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível salvar a categoria.", erro);
      Alert.alert("Erro ao salvar", "Não foi possível salvar a categoria e sua atribuição.");
    }
  };

  async function handleRemover() {
    if (!categoria) return;

    try {
      await removerCategoria(categoria.id);
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível remover a categoria.", erro);
    }
  }

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={styles.nome}>
          {editando ? "Editar categoria" : "Nova categoria"}
        </Text>
        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <Text style={{ color: "#fff", fontSize: 16 }}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Ícone</Text>
      <TextInput
        style={styles.input}
        value={icone}
        onChangeText={setIcone}
      />

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Grupo</Text>
      <TextInput
        style={styles.input}
        value={grupo}
        onChangeText={setGrupo}
      />

      <Text style={styles.label}>Alvo</Text>
      <TextInput
        style={styles.input}
        value={Alvo}
        onChangeText={setAlvo}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Atribuir no mes {mesAtual}</Text>
      <TextInput
        style={styles.input}
        value={valorAtribuir}
        onChangeText={setValorAtribuir}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar}>
        <Text style={styles.textoBotao}>{editando ? "Salvar alterações" : "Criar categoria"}</Text>
      </TouchableOpacity>

      {editando && (
        <TouchableOpacity
          style={styles.botaoRemover}
          onPress={handleRemover}
        >
          <Text style={styles.textoBotao}>
            Remover categoria
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121315",
    padding: 20,
  },

  nome: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 48,
    marginTop: 48,
  },

  botaoVoltar: {
    backgroundColor: "#28292e",
    padding: 10,
    borderRadius: 8,
    color: "#fff",
  },

  label: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 5,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#28292e",
    color: "#fff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10
  },

  botaoRemover: {
    backgroundColor: "red",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },

  botaoSalvar: {
    backgroundColor: "green",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
});