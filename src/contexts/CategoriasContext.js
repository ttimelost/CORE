import React, { createContext, useContext, useState } from "react";
import * as CategoriaDAO from "../dao/CategoriaDAO";
import { useTransacoes } from "./TransacoesContext";
import {
  mesAtual,
  somarAtribuicoesAteMes,
  somarGastosAteMes,
  somarGastosDoMes,
  somarSaldoContas,
} from "../utils/mesmoMes";
import { useCRUD } from "./useCRUD";
import { useAtribuidos } from "./AtribuidosContext";

const CategoriasContext = createContext();

export function CategoriasProvider({ children }) {
  const {
    itens: todasCategorias,
    adicionar: adicionarCategoria,
    editar: editarCategoria,
    remover: removerCategoria,
  } = useCRUD(CategoriaDAO, "as categorias");

  const categorias = todasCategorias.filter(
    (categoria) => String(categoria.id) !== String(0) // id mágico para ready to assign
  );

  const { transacoes } = useTransacoes();
  const { atribuicoes } = useAtribuidos();

  const [mesSelecionado, setMesSelecionado] = useState(() => mesAtual());
  const mes = mesSelecionado;

  const [ano, numeroMes] = mes.split("-").map(Number)
  const referenciaMes = new Date(ano, numeroMes - 1, 1);

  function alterarMes(delta) {
    const [ano, numeroMes] = mesSelecionado.split("-").map(Number);
    const novoMes = new Date(ano, numeroMes - 1 + delta, 1);
    setMesSelecionado(mesAtual(novoMes));
  }

  function alterarMesParaAtual() {
    setMesSelecionado(mesAtual())
  }

  const categoriasComGasto = categorias.map((categoria) => {
    const gasto = somarGastosDoMes(
      transacoes,
      "id_categoria",
      categoria.id,
      referenciaMes
    );

    const atribuido = somarAtribuicoesAteMes(
      atribuicoes,
      categoria.id,
      mes
    );

    const gastosAcumulados = somarGastosAteMes(
      transacoes,
      categoria.id,
      mes
    )

    return {
      ...categoria,
      gasto,
      atribuido,
      disponivel: atribuido - gastosAcumulados,
    };
  });

  const saldoContas = somarSaldoContas(transacoes);
  const totalAtribuido = atribuicoes
    .filter((atribuido) => String(atribuido.mes) <= mes)
    .reduce((total, atribuicao) => total + Number(atribuicao.valor || 0), 0)

  const aAtribuir = saldoContas - totalAtribuido;

  return (
    <CategoriasContext.Provider
      value={{
        categorias: categoriasComGasto,
        aAtribuir,
        mesSelecionado,
        alterarMesParaAtual,
        alterarMes,
        adicionarCategoria,
        editarCategoria,
        removerCategoria,
      }}
    >
      {children}
    </CategoriasContext.Provider>
  );
}

export function useCategorias() {
  return useContext(CategoriasContext);
}