import { Alert, Platform } from "react-native";

// Alert.alert com botões não funciona no react-native-web,
// então na web usamos o confirm do navegador.
export function confirmarExclusao(titulo, mensagem, aoConfirmar) {
  if (Platform.OS === "web") {
    if (window.confirm(`${titulo}\n\n${mensagem}`)) {
      aoConfirmar();
    }
    return;
  }

  Alert.alert(titulo, mensagem, [
    { text: "Cancelar", style: "cancel" },
    { text: "Excluir", style: "destructive", onPress: aoConfirmar },
  ]);
}
