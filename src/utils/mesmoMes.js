export function mesmoMes(data, referencia = new Date()) {
  let dataComparada;

  if (typeof data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data)) {
    const [ano, mes, dia] = data.split("-").map(Number);
    dataComparada = new Date(ano, mes - 1, dia);

    if (
      dataComparada.getFullYear() !== ano ||
      dataComparada.getMonth() !== mes - 1 ||
      dataComparada.getDate() !== dia
    ) {
      return false;
    }
  } else {
    dataComparada = data instanceof Date ? data : new Date(data);
  }

  return (
    !Number.isNaN(dataComparada.getTime()) &&
    dataComparada.getMonth() === referencia.getMonth() &&
    dataComparada.getFullYear() === referencia.getFullYear()
  );
}

export function somarSaldoDaConta(transacoes, idConta) {
  return transacoes
    .filter((transacao) =>
      String(transacao.id_conta) === String(idConta)
    )
    .reduce(
      (total, transacao) => total + Number(transacao.valor || 0),
      0
    );
}

export function somarTransacoesDoMes(transacoes, idCampo, id, referencia){
  return transacoes.filter(
    (transacao) =>
      String(transacao[idCampo]) === String(id) &&
      mesmoMes(transacao.data, referencia)
  ).reduce(
    (total, transacao) => total + Number(transacao.valor || 0),
    0
  );
}

export function somarGastosDoMes(transacoes, idCampo, id, referencia) {
  return transacoes.filter(
    (transacao) =>
      String(transacao[idCampo]) === String(id) &&
      mesmoMes(transacao.data, referencia)
  ).reduce(
    (total, transacao) => {
      const valor = Number(transacao.valor || 0);
      return total + (valor < 0 ? Math.abs(valor) : 0);
    },
    0
  );
}

export function mesAtual(referencia = new Date()) {
  const ano = referencia.getFullYear();
  const mes = String(referencia.getMonth() + 1).padStart(2, "0");
  return `${ano}-${mes}`;
}

export function atribuicoesDoMes(atribuicoes, idCategoria, mes) {
  return atribuicoes
    .filter((atribuicao) =>
      String(atribuicao.id_categoria) === String(idCategoria) &&
      String(atribuicao.mes) === String(mes)
    )
    .reduce(
      (total, atribuicao) => total + Number(atribuicao.valor || 0),
      0
    );
}

function listarMeses(inicio, fim) {
  const meses = [];
  let [ano, numeroMes] = String(inicio).split("-").map(Number);
  const [anoFim, numeroMesFim] = String(fim).split("-").map(Number);

  while (ano < anoFim || (ano === anoFim && numeroMes <= numeroMesFim)) {
    meses.push(`${ano}-${String(numeroMes).padStart(2, "0")}`);
    numeroMes += 1;
    if (numeroMes > 12) {
      numeroMes = 1;
      ano += 1;
    }
  }

  return meses;
}

export function primeiroMesComMovimento(atribuicoes, transacoes, padrao) {
  const meses = [
    ...atribuicoes.map((atribuicao) => String(atribuicao.mes || "")),
    ...transacoes.map((transacao) => String(transacao.data || "").slice(0, 7)),
  ].filter((mes) => /^\d{4}-\d{2}$/.test(mes));

  return meses.reduce((menor, mes) => (mes < menor ? mes : menor), padrao);
}

export function disponivelDaCategoria(
  atribuicoes,
  transacoes,
  idCategoria,
  primeiroMes,
  mesFinal
) {
  const movimento = {};

  atribuicoes
    .filter((atribuicao) => String(atribuicao.id_categoria) === String(idCategoria))
    .forEach((atribuicao) => {
      const mes = String(atribuicao.mes);
      movimento[mes] = (movimento[mes] || 0) + Number(atribuicao.valor || 0);
    });

  transacoes
    .filter((transacao) => String(transacao.id_categoria) === String(idCategoria))
    .forEach((transacao) => {
      const mes = String(transacao.data || "").slice(0, 7);
      movimento[mes] = (movimento[mes] || 0) + Number(transacao.valor || 0);
    });

  let disponivel = 0;
  for (const mes of listarMeses(primeiroMes, mesFinal)) {
    disponivel = Math.max(0, disponivel) + (movimento[mes] || 0);
  }

  return disponivel;
}