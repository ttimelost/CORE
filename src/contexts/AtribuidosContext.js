import React, { createContext, useContext } from "react";
import * as AtribuicaoDAO from '../dao/AtribuicaoDAO'
import { useCRUD } from "./useCRUD";

const AtribuidosContext = createContext();

export function AtribuidosProvider({ children }) {
  const {
    itens: atribuicoes,
    adicionar,
    editar,
    remover,
  } = useCRUD(AtribuicaoDAO, "as atribuições")

  async function atribuir(id_categoria, mes, valor) {
    const atribuicaoExistente = atribuicoes.find( // não seria melhor isso em sql?
      (atribuicao) =>
        String(atribuicao.id_categoria) == String(id_categoria) &&
        String(atribuicao.mes) == String(mes)
    );

    if (atribuicaoExistente){
      await editar({
        ...atribuicaoExistente,
        valor,
      });
    return;
    }

    await adicionar({ id_categoria, mes, valor })
  }

  return (
    <AtribuidosContext.Provider
    value={{
      atribuicoes,
      atribuir,
      removerAtribuicao: remover
    }}
    >
      {children}
    </AtribuidosContext.Provider>
  )

}

export function useAtribuidos() {
  const contexto = useContext(AtribuidosContext);
  return contexto;
}