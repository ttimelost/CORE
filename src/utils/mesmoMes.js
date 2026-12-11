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

export function mesAnterior(mes) {
  const [ano, numeroMes] = String(mes).split("-").map(Number);
  return mesAtual(new Date(ano, numeroMes - 2, 1));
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

export function somarAtribuicoesAteMes(atribuicoes, idCategoria, limite) {
  return atribuicoes
    .filter((atribuicao) =>
      String(atribuicao.id_categoria) === String(idCategoria) &&
      String(atribuicao.mes) <= String(limite)
    )
    .reduce(
      (total, atribuicao) => total + Number(atribuicao.valor || 0),
      0
    );
}

export function somarTransacoesAteMes(transacoes, idCampo, id, limite) {
  return transacoes
    .filter((transacao) =>
      String(transacao[idCampo]) === String(id) &&
      String(transacao.data || "").slice(0, 7) <= String(limite)
    )
    .reduce(
      (total, transacao) => total + Number(transacao.valor || 0),
      0
    );
}

export function somarSaldoContasAteMes(transacoes, limite) {
  return transacoes
    .filter((transacao) =>
      String(transacao.data || "").slice(0, 7) <= String(limite)
    )
    .reduce(
      (total, transacao) => total + Number(transacao.valor || 0),
      0
    );
}