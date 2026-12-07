import React, { createContext, useContext } from "react";
import * as ContaDAO from "../dao/ContaDao";
import { useTransacoes } from "./TransacoesContext";
import { somarSaldoDaConta } from "../utils/mesmoMes"
import { useCRUD } from "./useCRUD";

const ContasContext = createContext();

export function ContasProvider({ children }) {

  const {
    itens: contas,
    adicionar: adicionarConta,
    editar: editarConta,
    remover: removerConta,
  } = useCRUD(ContaDAO, "as contas");

  const { transacoes } = useTransacoes();

  const contasComSaldo = contas.map((conta) => {
    const saldo = somarSaldoDaConta(transacoes, conta.id);

    return {
      ...conta,
      saldo
    };
  });

  return(
    <ContasContext.Provider
    value={{
      contas: contasComSaldo,
      adicionarConta,
      editarConta,
      removerConta,
    }}
    >
      {children}
    </ContasContext.Provider>
  )
}

export function useContas() {
  return useContext(ContasContext);
}