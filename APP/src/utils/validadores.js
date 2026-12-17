import {
  somenteNumeros,
  limparValor,
} from "./formatadores.js";

// ==========================================
// VALIDAÇÃO DO NOME
// ==========================================

export function validarNome(nome) {
  const texto = String(nome ?? "").trim();

  return texto.length >= 3 && texto.length <= 120;
}

// ==========================================
// VALIDAÇÃO DO CPF
// ==========================================

export function validarCPF(cpf) {
  const texto = String(cpf ?? "").trim();

  if (!/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(texto)) {
    return false;
  }

  const numeros = somenteNumeros(texto);

  if (/^(\d)\1{10}$/.test(numeros)) {
    return false;
  }

  const calcularDigito = (base) => {
    let soma = 0;

    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (base.length + 1 - i);
    }

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(
    numeros.slice(0, 9)
  );

  const segundoDigito = calcularDigito(
    numeros.slice(0, 10)
  );

  return (
    primeiroDigito === Number(numeros[9]) &&
    segundoDigito === Number(numeros[10])
  );
}

// ==========================================
// VALIDAÇÃO DO E-MAIL
// ==========================================

export function validarEmail(email) {
  const texto = String(email ?? "").trim();

  if (texto.length > 254) {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
}

// ==========================================
// VALIDAÇÃO DO TELEFONE
// ==========================================

export function validarTelefone(telefone) {
  const texto = String(telefone ?? "").trim();

  if (!/^(?:\d{10,11}|\(\d{2}\) \d{4,5}-\d{4})$/.test(texto)) {
    return false;
  }

  const numeros = somenteNumeros(texto);

  return /^[1-9]\d(?:[2-5]\d{7}|9\d{8})$/.test(numeros);
}

// ==========================================
// VALIDAÇÃO DO VALOR
// ==========================================

export function validarValor(valor) {
  const numero =
    typeof valor === "number"
      ? valor
      : limparValor(valor);

  return Number.isFinite(numero) && numero > 0;
}

// ==========================================
// VALIDAÇÃO DA DATA DE VENCIMENTO
// ==========================================

export function validarDataVencimento(valor) {
  const texto = String(valor ?? "").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return false;
  }

  const [ano, mes, dia] = texto
    .split("-")
    .map(Number);

  if (ano < 1 || mes < 1 || mes > 12 || dia < 1) {
    return false;
  }

  const bissexto =
    ano % 400 === 0 ||
    (ano % 4 === 0 && ano % 100 !== 0);

  const diasPorMes = [
    31,
    bissexto ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return dia <= diasPorMes[mes - 1];
}

// ==========================================
// VALIDAÇÃO COMPLETA DA COBRANÇA
// ==========================================

export function validarCobranca(dados = {}) {
  const erros = {};

  const nome = String(
    dados.nomeCliente ?? ""
  ).trim();

  const cpf = String(
    dados.cpf ?? ""
  ).trim();

  const email = String(
    dados.email ?? ""
  ).trim();

  const telefone = String(
    dados.telefone ?? ""
  ).trim();

  // Nome obrigatório
  if (!nome) {
    erros.nomeCliente =
      "O nome do cliente é obrigatório.";
  } else if (!validarNome(nome)) {
    erros.nomeCliente =
      "O nome deve conter entre 3 e 120 caracteres.";
  }

  // Valor obrigatório
  if (!validarValor(dados.valor)) {
    erros.valor =
      "Informe um valor válido e maior que zero.";
  }

  // Data obrigatória
  if (!dados.dataVencimento) {
    erros.dataVencimento =
      "A data de vencimento é obrigatória.";
  } else if (
    !validarDataVencimento(dados.dataVencimento)
  ) {
    erros.dataVencimento =
      "Informe uma data de vencimento válida.";
  }

  // CPF opcional
  if (cpf && !validarCPF(cpf)) {
    erros.cpf = "O CPF informado é inválido.";
  }

  // E-mail opcional
  if (email && !validarEmail(email)) {
    erros.email = "O e-mail informado é inválido.";
  }

  // Telefone opcional
  if (telefone && !validarTelefone(telefone)) {
    erros.telefone = "O telefone informado é inválido.";
  }

  return {
    valido: Object.keys(erros).length === 0,
    erros,
  };
}