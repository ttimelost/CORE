import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import BarraProgresso from "./BarraProgresso";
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

	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={() => navigation.navigate("EditarCategoria", { categoria })}
		>
			<View style={styles.cardContainer}>

				<View style={styles.topo}>
					<Text style={styles.cardTitle} numberOfLines={1}>{icone} {nome}</Text>
					<Text
						style={[styles.disponivel, disponivel < 0 ? styles.disponivelNegativo : null]}
						numberOfLines={1}
					>
						Disponivel: {formatarMoeda(disponivel)}
					</Text>
				</View>

				<View style={styles.valores}>
					<Valor rotulo="Atribuído" valor={atribuido} />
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
	status: {
		fontSize: 13,
		color: "#d0d4dd",
		marginTop: 10,
	},
});