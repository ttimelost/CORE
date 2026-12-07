import React, { createContext, useContext } from "react";
import * as TransacaoDAO from "../dao/TransacaoDAO";
import { useCRUD } from "./useCRUD";  

const TransacoesContext = createContext();

export function TransacoesProvider({ children }) {
  const {
    itens: transacoes,
    adicionar: adicionarTransacao,
    editar: editarTransacao,
    remover: removerTransacao,
  } = useCRUD(TransacaoDAO, "as transações");

  return (
    <TransacoesContext.Provider
      value={{
        transacoes: transacoes,
        adicionarTransacao,
        editarTransacao,
        removerTransacao
      }}
    >
      {children}
    </TransacoesContext.Provider>
  );

}

export function useTransacoes() {
  return useContext(TransacoesContext);
}
