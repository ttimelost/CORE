import React, { createContext, useContext, useState } from "react";
import * as CategoriaDAO from "../dao/CategoriaDAO";
import { useTransacoes } from "./TransacoesContext";
import {
  atribuicoesDoMes,
  mesAnterior,
  mesAtual,
  somarAtribuicoesAteMes,
  somarGastosDoMes,
  somarTransacoesAteMes,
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
  const mesLimiteInicial = mesAnterior(mes);

  function alterarMes(delta) {
    const [ano, numeroMes] = mesSelecionado.split("-").map(Number);
    const novoMes = new Date(ano, numeroMes - 1 + delta, 1);
    setMesSelecionado(mesAtual(novoMes));
  }

  function alterarMesParaAtual() {
    setMesSelecionado(mesAtual())
  }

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

    const atribuicoesAcumuladas = somarAtribuicoesAteMes(
      atribuicoes,
      categoria.id,
      mes
    );

    const transacoesAcumuladas = somarTransacoesAteMes(
      transacoes,
      "id_categoria",
      categoria.id,
      mes
    );

    const atribuicoesAnteriores = somarAtribuicoesAteMes(
      atribuicoes,
      categoria.id,
      mesLimiteInicial
    );

    const transacoesAnteriores = somarTransacoesAteMes(
      transacoes,
      "id_categoria",
      categoria.id,
      mesLimiteInicial
    );

    const saldoInicial = atribuicoesAnteriores + transacoesAnteriores;
    const saldoFinal = atribuicoesAcumuladas + transacoesAcumuladas;

    return {
      ...categoria,
      gasto,
      atribuido,
      atividade,
      saldoInicial,
      saldoFinal,
      disponivel: saldoFinal,
    };
  });

  const mesAntesSelecionado = mesAnterior(mes);
  const transacoesDoMes = transacoes.filter(
    (transacao) => String(transacao.data || "").slice(0, 7) === mes
  );
  const transacoesAntesDoMes = transacoes.filter(
    (transacao) => String(transacao.data || "").slice(0, 7) <= mesAntesSelecionado
  );
  const todasTransacoesAteMes = transacoes.filter(
    (transacao) => String(transacao.data || "").slice(0, 7) <= mes
  );

  const saldoContasInicial = transacoesAntesDoMes.reduce(
    (total, transacao) => total + Number(transacao.valor || 0),
    0
  );
  const saldoContasFinal = todasTransacoesAteMes.reduce(
    (total, transacao) => total + Number(transacao.valor || 0),
    0
  );
  const receitasDoMes = transacoesDoMes.reduce(
    (total, transacao) => {
      const valor = Number(transacao.valor || 0);
      return total + (valor > 0 ? valor : 0);
    },
    0
  );
  const gastosDoMes = transacoesDoMes.reduce(
    (total, transacao) => {
      const valor = Number(transacao.valor || 0);
      return total + (valor < 0 ? Math.abs(valor) : 0);
    },
    0
  );
  const atribuicoesDoMesSelecionado = atribuicoes
    .filter((atribuicao) => String(atribuicao.mes) === mes)
    .reduce(
      (total, atribuicao) => total + Number(atribuicao.valor || 0),
      0
    );

  const totalDisponivelCategorias = categoriasComResumoMensal.reduce(
    (total, categoria) => total + Number(categoria.saldoFinal || 0),
    0
  );

  const aAtribuir = saldoContasFinal - totalDisponivelCategorias;
  const orcamentoMensal = {
    mes,
    saldoContasInicial,
    saldoContasFinal,
    receitas: receitasDoMes,
    gastos: gastosDoMes,
    atribuicoes: atribuicoesDoMesSelecionado,
    atividadeCategorias: transacoesDoMes
      .filter((transacao) => String(transacao.id_categoria) !== "0")
      .reduce(
        (total, transacao) => total + Number(transacao.valor || 0),
        0
      ),
    aAtribuir,
  };

  return (
    <CategoriasContext.Provider
      value={{
        categorias: categoriasComResumoMensal,
        aAtribuir,
        orcamentoMensal,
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