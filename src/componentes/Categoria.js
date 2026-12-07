import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import BarraProgresso from "./BarraProgresso";

const formatarReal = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
});

function formatarMoeda(valor) {
	return formatarReal.format(valor ?? 0);
}

function statusMeta(alvo, atribuido) {
	if (alvo === atribuido) {
		return "Pronto";
	}

	if (atribuido > alvo) {
		return `Sobrando ${formatarMoeda(atribuido - alvo)}`;
	}

	return `Faltam ${formatarMoeda(alvo - atribuido)}`;
}

export default function Categoria({ categoria, navigation }) {
	const {
		icone,
		nome,
		//tipoAlvo,
		alvo,
		atribuido,
		gasto
	} = categoria

	return (
		<TouchableOpacity
			onPress={() => navigation.navigate("EditarCategoria", { categoria })}
		>
			<View style={styles.cardContainer}>

				<View style={styles.cardHeader}>
					<Text style={styles.cardTitle}>{icone} {nome}</Text>
				</View>

				<View style={styles.metricas}>
					<Text style={styles.cardBody}>Disponível: {formatarMoeda(atribuido - gasto)}</Text>
					<Text style={styles.cardBody}>Atribuído: {formatarMoeda(atribuido)}</Text>
					<Text style={styles.cardBody}>Alvo: {formatarMoeda(alvo)}</Text>
					<Text style={styles.cardBody}>Gasto: {formatarMoeda(gasto)}</Text>
				</View>

				<BarraProgresso alvo={alvo} atribuido={atribuido} gasto={gasto} />

				<View style={styles.statusContainer}>
					<Text style={styles.cardBody}>{statusMeta(alvo, atribuido)}</Text>
				</View>

			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	cardContainer: {
		backgroundColor: "#28292e",
		padding: 16,
		borderRadius: 8,
		marginVertical: 10,
		shadowColor: "#000",
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	cardTitle: {
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 4,
		color: "#fff",
	},
	cardHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 24,
	},
	metricas: {
		flexDirection: "row",
		flexWrap: "wrap",
		columnGap: 12,
		rowGap: 6,
		marginBottom: 10,
	},
	cardBody: {
		fontSize: 14,
		color: "#fff",
		padding: 2,
	},
	statusContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginTop: 10,
	},
});
