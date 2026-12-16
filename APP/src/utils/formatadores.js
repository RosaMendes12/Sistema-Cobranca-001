/**
 * Funções auxiliares de formatação.
 * Centraliza as máscaras e os formatos utilizados no sistema.
 */

// Remove todos os caracteres não numéricos
export function somenteNumeros(valor) {
  return String(valor ?? "").replace(/\D/g, "");
}

// Formata CPF: 000.000.000-00
export function aplicarMascaraCPF(valor) {
  return somenteNumeros(valor)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// Formata telefone fixo ou celular
export function aplicarMascaraTelefone(valor) {
  const numeros = somenteNumeros(valor).slice(0, 11);

  if (numeros.length <= 2) {
    return numeros;
  }

  if (numeros.length <= 10) {
    return numeros
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return numeros
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

// Formata um valor numérico em reais
export function formatarMoeda(valor) {
  if (valor === null || valor === undefined || valor === "") {
    return "—";
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Aplica máscara monetária durante a digitação
export function aplicarMascaraMoeda(valor) {
  const numeros = somenteNumeros(valor);

  if (!numeros) {
    return "";
  }

  const centavos = Number(numeros);

  if (!Number.isSafeInteger(centavos)) {
    return "";
  }

  return formatarMoeda(centavos / 100);
}

// Converte moeda formatada para número
export function limparValor(valor) {
  const texto = String(valor ?? "")
    .replace("R$", "")
    .trim();

  if (!/^\d+(?:\.\d{3})*(?:,\d{1,2})?$/.test(texto)) {
    return NaN;
  }

  return Number(
    texto.replace(/\./g, "").replace(",", ".")
  );
}

// Formata data ISO para o padrão brasileiro
export function formatarData(valor) {
  if (!valor) {
    return "—";
  }

  const data = String(valor).split("T")[0];

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    return "—";
  }

  const [ano, mes, dia] = data.split("-");

  return `${dia}/${mes}/${ano}`;
}

// Trata informações não preenchidas
export function formatarTexto(valor) {
  const texto = String(valor ?? "").trim();

  return texto || "—";
}