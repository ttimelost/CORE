import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "core.db";

let databasePromise = null;
let databaseOpening = Promise.resolve();

export function abrirBanco() {
  if (databasePromise) {
    return databasePromise
  }

  const opening = databaseOpening.then(async () => {
    const database = await SQLite.openDatabaseAsync(DATABASE_NAME);

    try {
      await database.execAsync(`
        PRAGMA foreign_keys = ON;
      `); // pra references precisa disso
      await inicializarBanco(database);

      return database;
    } catch (erro) {
      try {
        await database.closeAsync();
      } catch (erro) {
        console.error(
          "Não foi possível fechar o SQLite após falha na inicialização.",
          erro
        );
      }

      throw erro;
    }
  });

  databasePromise = opening.catch((erro) => {
    databasePromise = null;
    throw erro;
  });

  databaseOpening = databasePromise.then(
    () => undefined,
    () => undefined
  );

  return databasePromise;
}

async function inicializarBanco(database) {
  const sqlCriarTabelaContas = `
    CREATE TABLE IF NOT EXISTS contas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      tipo INTEGER
    );
  `;

  const sqlCriarTabelaCategorias = `
    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      icone TEXT NOT NULL,
      alvo INTEGER,
      tipoAlvo INTEGER,
      atribuido INTEGER NOT NULL,
      grupo TEXT NOT NULL
    );
  `;

  const sqlCriarTabelaTransacoes = `
    CREATE TABLE IF NOT EXISTS transacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      valor INTEGER NOT NULL,
      beneficiario TEXT NOT NULL,
      id_categoria INTEGER NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
      id_conta INTEGER NOT NULL REFERENCES contas(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      memo TEXT
    );
  `;

  const sqlCriarTabelaAtribuicoes = `
    CREATE TABLE IF NOT EXISTS atribuicoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      id_categoria INTEGER NOT NULL,
      mes TEXT NOT NULL,
      valor INTEGER NOT NULL,
      FOREIGN KEY (id_categoria) REFERENCES categorias(id) ON DELETE CASCADE
    );
  `;

  const sqlCriarCategoriaAtribuir = `
    INSERT OR IGNORE INTO categorias (
      id,
      nome,
      icone,
      alvo,
      tipoAlvo,
      atribuido,
      grupo
    ) VALUES (0, 'A Atribuir', '', 0, 0, 0, 'Sistema');
  `;

  await database.execAsync(
    [
      sqlCriarTabelaContas,
      sqlCriarTabelaCategorias,
      sqlCriarTabelaTransacoes,
      sqlCriarTabelaAtribuicoes,
      sqlCriarCategoriaAtribuir,
    ].join("\n")
  );
}