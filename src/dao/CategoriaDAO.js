import { criarDao } from "./criarDAO";

const categoriaDao = criarDao("categorias", [
  "grupo",
  "nome",
  "alvo",
  "tipoAlvo",
  "atribuido",
]);

export const { iniciarTabela, inserir, listarTodos, apagar, atualizar } =
  categoriaDao;