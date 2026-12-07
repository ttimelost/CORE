import { createElement, useState } from "react";
import {
  Alert,
  Platform,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  View,
} from "react-native";

import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";

import { useTransacoes } from "../contexts/TransacoesContext";
import { useCategorias } from "../contexts/CategoriasContext";
import { useContas } from "../contexts/ContasContext";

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

  async function handleRemover() {
    if (!transacao) return;

    try {
      await removerTransacao(transacao.id);
      navigation.goBack();
    } catch (erro) {
      console.error("Não foi possível remover a transação.", erro);
      Alert.alert("Erro ao remover", "Não foi possível remover a transação.");
    }
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>
          {editando ? "Editar transação" : "Nova transação"}
        </Text>
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.textoBotao}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.secao}>
        <Text style={styles.label}>Valor</Text>
        <TextInput
          style={styles.input}
          value={valor}
          onChangeText={setValor}
        />

        <Text style={styles.label}>Beneficiário</Text>
        <TextInput
          style={styles.input}
          value={beneficiario}
          onChangeText={setBeneficiario}
        />

        <Text style={styles.label}>Data</Text>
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
            <TouchableOpacity
              style={styles.botaoConcluirData}
              onPress={() => setSeletorVisivel(false)}
            >
              <Text style={styles.textoConcluirData}>Concluir</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.label}>Memo</Text>
        <TextInput
          style={styles.input}
          value={memo}
          onChangeText={setMemo}
        />
      </View>

      <View style={styles.secao}>
        <Text style={styles.label}>Categoria</Text>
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
        <Text style={styles.label}>Conta</Text>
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

      <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar}>
        <Text style={styles.textoBotao}>
          {editando ? "Salvar alterações" : "Criar transação"}
        </Text>
      </TouchableOpacity>

      {editando && (
        <TouchableOpacity style={styles.botaoRemover} onPress={handleRemover}>
          <Text style={styles.textoBotao}>Remover transação</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#121315",
  },
  container: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  titulo: {
    flex: 1,
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginRight: 12,
  },
  botaoVoltar: {
    backgroundColor: "#28292e",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  secao: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: "#1b1c21",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2d2f36",
  },
  label: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    marginBottom: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#3f424b",
    borderRadius: 10,
    backgroundColor: "#25262d",
    color: "#fff",
    fontSize: 16,
  },
  campoDataWeb: {
    width: "100%",
    marginBottom: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#3f424b",
    borderRadius: 10,
    backgroundColor: "#25262d",
    color: "#fff",
    fontSize: 16,
  },
  botaoData: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#3f424b",
    borderRadius: 10,
    backgroundColor: "#25262d",
  },
  iconeData: {
    color: "#d0d4dd",
    fontSize: 18,
    marginRight: 10,
  },
  textoData: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
  },
  dicaData: {
    color: "#d0d4dd",
    fontSize: 14,
  },
  seletorData: {
    marginBottom: 14,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#25262d",
  },
  botaoConcluirData: {
    alignItems: "center",
    marginTop: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#28292e",
  },
  textoConcluirData: {
    color: "#fff",
    fontWeight: "bold",
  },
  opcao: {
    marginBottom: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#28292e",
  },
  opcaoSelecionada: {
    backgroundColor: "#356859",
  },
  textoOpcao: {
    color: "#fff",
  },
  erro: {
    marginBottom: 12,
    color: "#ff6b6b",
  },
  botaoSalvar: {
    alignItems: "center",
    marginTop: 4,
    padding: 14,
    borderRadius: 30,
    backgroundColor: "#2b8820",
  },
  botaoRemover: {
    alignItems: "center",
    marginTop: 12,
    padding: 14,
    borderRadius: 30,
    backgroundColor: "#a83232",
  },
});