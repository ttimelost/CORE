import { criarDao } from './criarDAO'

const atribuicaoDao = criarDao('atribuicoes', [
  "id_categoria",
  "mes",
  "valor",
]);

export const { iniciarTabela, inserir, listarTodos, apagar, atualizar } =
  atribuicaoDao;