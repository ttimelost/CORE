import React, { useRef, useState } from "react";
import {
	Alert,
	Keyboard,
	View,
	Text,
	TextInput,
	TouchableOpacity,
	StyleSheet,
} from "react-native";
import BarraProgresso from "./BarraProgresso";
import { useCategorias } from "../contexts/CategoriasContext";
import { useAtribuidos } from "../contexts/AtribuidosContext";
import { formatarMoeda } from "../utils/formatarMoeda";

function statusMeta(alvo, atribuido) {
	if (alvo === atribuido) {
		return "Pronto";
	}

	if (atribuido > alvo) {
		return `Sobrando ${formatarMoeda(atribuido - alvo)}`;
	}

	return `Faltam ${formatarMoeda(alvo - atribuido)}`;
}

function Valor({ rotulo, valor }) {
	return (
		<View style={styles.valor}>
			<Text style={styles.rotulo}>{rotulo}</Text>
			<Text style={styles.cardBody} numberOfLines={1} adjustsFontSizeToFit>
				{formatarMoeda(valor)}
			</Text>
		</View>
	);
}

export default function Categoria({ categoria, navigation }) {
	const {
		icone,
		nome,
		//tipoAlvo,
		alvo,
		atribuido, // atribuicões do mês atual
		atividade, // soma das transacoes do mes atual
		disponivel, // saldo acumulado até o mês selecionado
		gasto, // todas as transacoes negativas do mes atual (??? não tenho certeza)
	} = categoria

	const { mesSelecionado } = useCategorias();
	const { atribuir } = useAtribuidos();

	const [editando, setEditando] = useState(false);
	const [digitado, setDigitado] = useState("");
	// onBlur e onSubmitEditing podem disparar juntos; isso evita salvar duas vezes
	const editandoRef = useRef(false);

	function iniciarEdicao() {
		editandoRef.current = true;
		setDigitado(String(atribuido));
		setEditando(true);
	}

	async function finalizarEdicao() {
		if (!editandoRef.current) return;
		editandoRef.current = false;

		setEditando(false);
		Keyboard.dismiss();

		const texto = digitado.trim().replace(",", ".");
		if (texto === "") return;

		const valor = Number(texto);
		if (!Number.isFinite(valor) || valor < 0) {
			Alert.alert("Valor inválido", "Informe um valor igual ou maior que zero.");
			return;
		}

		if (valor === atribuido) return;

		try {
			await atribuir(categoria.id, mesSelecionado, valor);
		} catch (erro) {
			console.error("Não foi possível salvar a atribuição.", erro);
			Alert.alert("Erro ao salvar", "Não foi possível salvar o valor atribuído.");
		}
	}

	function abrirEdicaoDaCategoria() {
		navigation.navigate("EditarCategoria", { categoria });
	}

	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={editando ? undefined : iniciarEdicao}
			onLongPress={abrirEdicaoDaCategoria}
			accessibilityHint="Toque para digitar o valor atribuído. Segure para editar a categoria."
		>
			<View style={styles.cardContainer}>

				<View style={styles.topo}>
					<Text style={styles.cardTitle} numberOfLines={1}>{icone} {nome}</Text>
					<Text
						style={[styles.disponivel, disponivel < 0 ? styles.disponivelNegativo : null]}
						numberOfLines={1}
					>
						Disponível: {formatarMoeda(disponivel)}
					</Text>
					<TouchableOpacity
						style={styles.botaoAcao}
						onPress={editando ? finalizarEdicao : abrirEdicaoDaCategoria}
						accessibilityRole="button"
						accessibilityLabel={editando ? "Confirmar valor atribuído" : "Editar categoria"}
					>
						<Text style={styles.textoAcao}>{editando ? "OK" : "✎"}</Text>
					</TouchableOpacity>
				</View>

				<View style={styles.valores}>
					{editando ? (
						<View style={styles.valor}>
							<Text style={styles.rotulo}>Atribuído</Text>
							<TextInput
								style={styles.entrada}
								value={digitado}
								onChangeText={setDigitado}
								onBlur={finalizarEdicao}
								onSubmitEditing={finalizarEdicao}
								keyboardType="decimal-pad"
								returnKeyType="done"
								autoFocus
								selectTextOnFocus
								accessibilityLabel="Valor atribuído"
							/>
						</View>
					) : (
						<Valor rotulo="Atribuído" valor={atribuido} />
					)}
					<Valor rotulo="Alvo" valor={alvo} />
					<Valor rotulo="Atividade" valor={atividade} />
				</View>

				<BarraProgresso alvo={alvo} atribuido={atribuido} gasto={gasto} />

				<Text style={styles.status}>{statusMeta(alvo, atribuido)}</Text>

			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	cardContainer: {
		backgroundColor: "#28292e",
		padding: 16,
		borderRadius: 8,
		marginVertical: 8,
		shadowColor: "#000",
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	topo: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginBottom: 14,
	},
	cardTitle: {
		flex: 1,
		fontSize: 16,
		fontWeight: "bold",
		color: "#fff",
		marginRight: 12,
	},
	disponivel: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#86EFAC",
	},
	disponivelNegativo: {
		color: "#ff6b6b",
	},
	botaoAcao: {
		minWidth: 36,
		height: 36,
		marginLeft: 8,
		marginRight: -8,
		alignItems: "center",
		justifyContent: "center",
	},
	textoAcao: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#86EFAC",
	},
	valores: {
		flexDirection: "row",
		marginBottom: 12,
	},
	valor: {
		flex: 1,
	},
	rotulo: {
		fontSize: 12,
		color: "#aaa",
		marginBottom: 2,
	},
	cardBody: {
		fontSize: 14,
		color: "#fff",
	},
	entrada: {
		marginRight: 12,
		paddingVertical: 0,
		paddingHorizontal: 0,
		fontSize: 14,
		color: "#fff",
		borderBottomWidth: 1,
		borderBottomColor: "#86EFAC",
	},
	status: {
		fontSize: 13,
		color: "#d0d4dd",
		marginTop: 10,
	},
});
