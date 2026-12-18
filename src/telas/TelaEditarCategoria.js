import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Botao from "../componentes/Botao";
import CabecalhoTela from "../componentes/CabecalhoTela";
import CampoTexto from "../componentes/CampoTexto";
import { useCategorias } from "../contexts/CategoriasContext";
import { useAtribuidos } from "../contexts/AtribuidosContext";
import { confirmarExclusao } from "../utils/confirmarExclusao";
import { fundo, espacoMd, espacoXl, espacoXxl } from "../tema";

export default function TelaEditarCategoria({ navigation, route }) {
  const {
    adicionarCategoria,
    editarCategoria,
    removerCategoria,
    mesSelecionado,
  } = useCategorias();
  const { atribuicoes, atribuir } = useAtribuidos();

  const categoria = route.params?.categoria;

  const editando = !!categoria;
  const atribuicaoAtual = atribuicoes.find(
    (item) =>
      String(item.id_categoria) == String(categoria?.id) &&
      String(item.mes) == String(mesSelecionado)
  );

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
      nome,
      grupo,
      icone: categoria?.icone ?? "",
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
        await atribuir(idCategoria, mesSelecionado, valorAtribuido);
      }
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível salvar a categoria.", erro);
      Alert.alert("Erro ao salvar", "Não foi possível salvar a categoria e sua atribuição.");
    }
  };

  async function remover() {
    try {
      await removerCategoria(categoria.id);
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível remover a categoria.", erro);
      Alert.alert("Erro ao remover", "Não foi possível remover a categoria.");
    }
  }

  function handleRemover() {
    if (!categoria) return;

    confirmarExclusao(
      "Excluir categoria",
      "As transações e atribuições desta categoria também serão excluídas. Deseja continuar?",
      remover
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <CabecalhoTela
          titulo={editando ? "Editar categoria" : "Nova categoria"}
          onVoltar={() => navigation.goBack()}
        />

        <CampoTexto rotulo="Nome" value={nome} onChangeText={setNome} />

        <CampoTexto rotulo="Grupo" value={grupo} onChangeText={setGrupo} />

        <CampoTexto
          rotulo="Alvo"
          value={alvo}
          onChangeText={setAlvo}
          keyboardType="numeric"
        />

        <CampoTexto
          rotulo={`Atribuir no mês ${mesSelecionado}`}
          value={valorAtribuir}
          onChangeText={setValorAtribuir}
          keyboardType="numeric"
        />

        <Botao
          titulo={editando ? "Salvar alterações" : "Criar categoria"}
          onPress={handleSalvar}
          style={styles.botao}
        />

        {editando ? (
          <Botao
            titulo="Excluir categoria"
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
