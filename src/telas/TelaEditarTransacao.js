import { createElement, useState } from "react";
import {
  Alert,
  Platform,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";

import Botao from "../componentes/Botao";
import CabecalhoTela from "../componentes/CabecalhoTela";
import CampoTexto from "../componentes/CampoTexto";
import { useTransacoes } from "../contexts/TransacoesContext";
import { useCategorias } from "../contexts/CategoriasContext";
import { useContas } from "../contexts/ContasContext";
import { confirmarExclusao } from "../utils/confirmarExclusao";
import {
  borda,
  fundo,
  negativo,
  primaria,
  superficie,
  texto,
  textoSecundario,
  espacoLg,
  espacoMd,
  espacoSm,
  espacoXl,
  espacoXs,
  espacoXxl,
  fonteCorpo,
  fonteRotulo,
  raioSm,
} from "../tema";

function formatarData(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function converterParaData(valor) {
  if (typeof valor === "string" && /^\d{4}-\d{2}-\d{2}/.test(valor)) {
    const [ano, mes, dia] = valor.slice(0, 10).split("-").map(Number);
    return new Date(ano, mes - 1, dia);
  }

  const data = valor ? new Date(valor) : new Date();
  return Number.isNaN(data.getTime()) ? new Date() : data;
}

function OpcaoSelecionavel({ children, selecionada, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.opcao,
        selecionada && styles.opcaoSelecionada,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selecionada }}
    >
      <Text style={styles.textoOpcao}>{children}</Text>
    </TouchableOpacity>
  );
}

export default function TelaEditarTransacao({ navigation, route }) {
  const { adicionarTransacao, editarTransacao, removerTransacao } = useTransacoes();

  const { categorias } = useCategorias();
  const { contas } = useContas();
  const transacao = route.params?.transacao;

  const editando = !!transacao;

  const [valor, setValor] = useState(String(transacao?.valor ?? ""));
  const [memo, setMemo] = useState(transacao?.memo ?? "");
  const [beneficiario, setBeneficiario] = useState(transacao?.beneficiario ?? "");
  const [id_categoria, setId_categoria] = useState(transacao?.id_categoria ?? "");
  const [id_conta, setId_conta] = useState(transacao?.id_conta ?? "");

  const [data, setData] = useState(() =>
    formatarData(converterParaData(transacao?.data)),
  );

  const [seletorVisivel, setSeletorVisivel] = useState(false);
  const dataSelecionada = converterParaData(data);

  const [erro, setErro] = useState("");

  function handleAlterarData(evento, novaData) {
    if (evento.type !== "dismissed" && novaData) {
      setData(formatarData(novaData));
    }
  }

  function handleAbrirSeletorData() {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: converterParaData(data),
        mode: "date",
        onChange: handleAlterarData,
      });
      return;
    }

    setSeletorVisivel((visivel) => !visivel);
  }

  function validar() {
    if (
      id_categoria == null ||
      id_categoria === "" ||
      id_conta == null ||
      id_conta === ""
    ) {
      return "Selecione uma categoria e uma conta.";
    }

    return "";
  }

  const handleSalvar = async () => {
    const mensagemErro = validar();

    if (mensagemErro) {
      setErro(mensagemErro);
      return;
    }

    const transacaoFormulario = {
      id: transacao?.id,
      valor: String(id_categoria) === "0" ? Math.abs(Number(valor)) : valor,
      memo,
      beneficiario,
      id_categoria,
      id_conta,
      data,
    };

    try {
      if (editando) {
        await editarTransacao(transacaoFormulario);
      } else {
        await adicionarTransacao(transacaoFormulario);
      }
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível salvar a transação.", erro);
      Alert.alert("Erro ao salvar", "Não foi possível salvar a transação.");
    }
  };

  async function remover() {
    try {
      await removerTransacao(transacao.id);
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível remover a transação.", erro);
      Alert.alert("Erro ao remover", "Não foi possível remover a transação.");
    }
  }

  function handleRemover() {
    if (!transacao) return;

    confirmarExclusao(
      "Excluir transação",
      "Esta ação não pode ser desfeita. Deseja continuar?",
      remover
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <CabecalhoTela
          titulo={editando ? "Editar transação" : "Nova transação"}
          onVoltar={() => navigation.goBack()}
        />

        <CampoTexto rotulo="Valor" value={valor} onChangeText={setValor} />

        <CampoTexto
          rotulo="Beneficiário"
          value={beneficiario}
          onChangeText={setBeneficiario}
        />

        <View style={styles.secao}>
          <Text style={styles.rotulo}>Data</Text>
          {Platform.OS === "web" ? (
            createElement("input", {
              type: "date",
              value: data,
              onChange: (evento) => setData(evento.target.value),
              "aria-label": "Data da transação",
              style: styles.campoDataWeb,
            })
          ) : (
            <TouchableOpacity
              style={styles.botaoData}
              onPress={handleAbrirSeletorData}
              accessibilityRole="button"
              accessibilityLabel={`Selecionar data, atual ${dataSelecionada.toLocaleDateString("pt-BR")}`}
            >
              <Text style={styles.iconeData}>▦</Text>
              <Text style={styles.textoData}>{dataSelecionada.toLocaleDateString("pt-BR")}</Text>
              <Text style={styles.dicaData}>Selecionar</Text>
            </TouchableOpacity>
          )}
          {Platform.OS === "ios" && seletorVisivel && (
            <View style={styles.seletorData}>
              <DateTimePicker
                value={converterParaData(data)}
                mode="date"
                display="inline"
                onChange={handleAlterarData}
                themeVariant="dark"
              />
              <Botao
                titulo="Concluir"
                variante="secundario"
                onPress={() => setSeletorVisivel(false)}
                style={styles.botaoConcluirData}
              />
            </View>
          )}
        </View>

        <CampoTexto rotulo="Memo" value={memo} onChangeText={setMemo} />

        <View style={styles.secao}>
          <Text style={styles.rotulo}>Categoria</Text>
          <OpcaoSelecionavel
            selecionada={String(id_categoria) === "0"}
            onPress={() => {
              setId_categoria(0);
              setErro("");
            }}
          >
            💰 A atribuir
          </OpcaoSelecionavel>

          {categorias.map((categoria) => (
            <OpcaoSelecionavel
              key={categoria.id}
              selecionada={String(id_categoria) === String(categoria.id)}
              onPress={() => {
                setId_categoria(categoria.id);
                setErro("");
              }}
            >
              {categoria.icone} {categoria.nome}
            </OpcaoSelecionavel>
          ))}
        </View>

        <View style={styles.secao}>
          <Text style={styles.rotulo}>Conta</Text>
          {contas.map((conta) => (
            <OpcaoSelecionavel
              key={conta.id}
              selecionada={String(id_conta) === String(conta.id)}
              onPress={() => {
                setId_conta(conta.id);
                setErro("");
              }}
            >
              {conta.nome}
            </OpcaoSelecionavel>
          ))}
        </View>

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <Botao
          titulo={editando ? "Salvar alterações" : "Criar transação"}
          onPress={handleSalvar}
          style={styles.botao}
        />

        {editando ? (
          <Botao
            titulo="Excluir transação"
            variante="perigo"
            onPress={handleRemover}
            style={styles.botao}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const campoBase = {
  width: "100%",
  padding: espacoMd,
  borderWidth: 1,
  borderColor: borda,
  borderRadius: raioSm,
  backgroundColor: superficie,
  color: texto,
  fontSize: 16,
};

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: fundo,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: espacoXl,
    paddingBottom: espacoXxl,
  },
  secao: {
    marginBottom: espacoLg,
  },
  rotulo: {
    color: textoSecundario,
    fontSize: fonteRotulo,
    marginBottom: espacoXs,
  },
  campoDataWeb: campoBase,
  botaoData: {
    ...campoBase,
    flexDirection: "row",
    alignItems: "center",
  },
  iconeData: {
    color: textoSecundario,
    fontSize: 18,
    marginRight: espacoMd,
  },
  textoData: {
    flex: 1,
    color: texto,
    fontSize: 16,
  },
  dicaData: {
    color: textoSecundario,
    fontSize: fonteRotulo,
  },
  seletorData: {
    marginTop: espacoSm,
    padding: espacoMd,
    borderRadius: raioSm,
    backgroundColor: superficie,
  },
  botaoConcluirData: {
    marginTop: espacoSm,
  },
  opcao: {
    marginBottom: espacoSm,
    padding: espacoMd,
    borderRadius: raioSm,
    backgroundColor: superficie,
  },
  opcaoSelecionada: {
    backgroundColor: primaria,
  },
  textoOpcao: {
    color: texto,
    fontSize: fonteCorpo,
  },
  erro: {
    marginBottom: espacoMd,
    color: negativo,
  },
  botao: {
    marginTop: espacoMd,
  },
});
