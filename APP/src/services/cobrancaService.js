import api from "./api.js";

// ==========================================
// LISTAR COBRANÇAS
// ==========================================

export async function listarCobrancas(
  pagina = 0,
  nome = "",
  config = {}
) {
  const resposta = await api.get("/cobranca", {
    ...config,
    params: {
      page: pagina,
      nome: nome.trim(),
    },
  });

  return resposta.data;
}

// ==========================================
// CADASTRAR COBRANÇA
// ==========================================

export async function cadastrarCobranca(dados) {
  const resposta = await api.post(
    "/cobranca",
    dados
  );

  return resposta.data;
}

// ==========================================
// ATUALIZAR COBRANÇA
// ==========================================

export async function atualizarCobranca(id, dados) {
  const resposta = await api.put(
    `/cobranca/${id}`,
    dados
  );

  return resposta.data;
}

// ==========================================
// REGISTRAR PAGAMENTO
// ==========================================

export async function pagarCobranca(id) {
  const resposta = await api.put(
    `/cobranca/${id}/pagar/`
  );

  return resposta.data;
}