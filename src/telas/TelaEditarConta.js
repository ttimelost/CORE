import { useState } from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Botao from "../componentes/Botao";
import CabecalhoTela from "../componentes/CabecalhoTela";
import CampoTexto from "../componentes/CampoTexto";
import { useContas } from "../contexts/ContasContext";
import { fundo, espacoMd, espacoXl, espacoXxl } from "../tema";

export default function TelaEditarConta({ navigation, route }) {
  const { adicionarConta, editarConta, removerConta } = useContas();
  const conta = route?.params?.conta;

  const editando = !!conta;

  const [nome, setNome] = useState(conta?.nome ?? "");

  const handleSalvar = async () => {
    if (!nome.trim()) {
      Alert.alert("Nome obrigatório", "Informe o nome da conta.");
      return;
    }

    const contaFormulario = {
      id: conta?.id,
      nome: nome.trim(),
      tipo: conta?.tipo ?? 0,
    };

    try {
      if (editando) {
        await editarConta(contaFormulario);
      } else {
        await adicionarConta(contaFormulario);
      }
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível salvar a conta.", erro);
      Alert.alert("Erro ao salvar", "Não foi possível salvar a conta.");
    }
  };

  async function remover() {
    try {
      await removerConta(conta.id);
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível remover a conta.", erro);
      Alert.alert("Erro ao remover", "Não foi possível remover a conta.");
    }
  }

  function handleRemover() {
    if (!conta) return;

    Alert.alert(
      "Excluir conta",
      "As transações desta conta também serão excluídas. Deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: remover },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <CabecalhoTela
          titulo={editando ? "Editar conta" : "Nova conta"}
          onVoltar={() => navigation.goBack()}
        />

        <CampoTexto
          rotulo="Nome"
          value={nome}
          onChangeText={setNome}
          placeholder="Ex.: Carteira, Banco"
          autoFocus={!editando}
        />

        <Botao
          titulo={editando ? "Salvar alterações" : "Criar conta"}
          onPress={handleSalvar}
          style={styles.botao}
        />

        {editando ? (
          <Botao
            titulo="Excluir conta"
            variante="perigo"
            onPress={handleRemover}
            style={styles.botao}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: fundo,
  },
  conteudo: {
    paddingHorizontal: espacoXl,
    paddingBottom: espacoXxl,
  },
  botao: {
    marginTop: espacoMd,
  },
});
