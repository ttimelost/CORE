import React, { createContext, useContext, useState } from "react";
import * as CategoriaDAO from "../dao/CategoriaDAO";
import { useTransacoes } from "./TransacoesContext";
import {
  atribuicoesDoMes,
  mesAtual,
  disponivelDaCategoria,
  primeiroMesComMovimento,
  somarGastosDoMes,
  somarTransacoesDoMes,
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

  const primeiroMes = primeiroMesComMovimento(atribuicoes, transacoes, mes);

  const categoriasComResumoMensal = categorias.map((categoria) => {
    const gasto = somarGastosDoMes(
      transacoes,
      "id_categoria",
      categoria.id,
      referenciaMes
    );

    const atribuido = atribuicoesDoMes(
      atribuicoes,
      categoria.id,
      mes
    );

    const atividade = somarTransacoesDoMes(
      transacoes,
      "id_categoria",
      categoria.id,
      referenciaMes
    );

    const disponivel = disponivelDaCategoria(
      atribuicoes,
      transacoes,
      categoria.id,
      primeiroMes,
      mes
    );

    return {
      ...categoria,
      gasto,
      atribuido,
      atividade,
      disponivel,
    };
  });

  const saldoContas = transacoes
    .filter((transacao) => String(transacao.data || "").slice(0, 7) <= mes)
    .reduce((total, transacao) => total + Number(transacao.valor || 0), 0);

  const totalDisponivelCategorias = categoriasComResumoMensal.reduce(
    (total, categoria) => total + Number(categoria.disponivel || 0),
    0
  );

  const aAtribuir = saldoContas - totalDisponivelCategorias;

  return (
    <CategoriasContext.Provider
      value={{
        categorias: categoriasComResumoMensal,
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