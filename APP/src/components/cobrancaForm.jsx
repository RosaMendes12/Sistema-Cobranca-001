import { useState, useRef } from "react";
import { validarCobranca } from "../utils/validadores.js";

import {
  Save,
  X,
  AlertCircle,
  ReceiptText,
  Pencil,
} from "lucide-react";

import {
  aplicarMascaraCPF,
  aplicarMascaraTelefone,
  aplicarMascaraMoeda,
  formatarMoeda,
  limparValor,
} from "../utils/formatadores.js";

import "./cobrancaForm.css";

function CobrancaForm({
  onSalvar,
  onCancelar,
  cobrancaEditando,
  loading,
}) {
  const modoEdicao = Boolean(cobrancaEditando);

  // Estado inicial do formulário
  const [form, setForm] = useState(() => ({
    ...cobrancaEditando,
    nomeCliente: cobrancaEditando?.nomeCliente ?? "",
    valor:
      cobrancaEditando?.valor != null
        ? formatarMoeda(cobrancaEditando.valor)
        : "",
    dataVencimento:
      cobrancaEditando?.dataVencimento ?? "",
    cpf: aplicarMascaraCPF(cobrancaEditando?.cpf),
    email: cobrancaEditando?.email ?? "",
    telefone: aplicarMascaraTelefone(
      cobrancaEditando?.telefone
    ),
  }));

  // Armazena os erros de validação
  const [erros, setErros] = useState({});

  // Referências dos campos
  const nomeRef = useRef(null);
  const valorRef = useRef(null);
  const dataRef = useRef(null);
  const cpfRef = useRef(null);
  const emailRef = useRef(null);
  const telefoneRef = useRef(null);
  const botaoSalvarRef = useRef(null);

  const referencias = {
    nomeCliente: nomeRef,
    valor: valorRef,
    dataVencimento: dataRef,
    cpf: cpfRef,
    email: emailRef,
    telefone: telefoneRef,
  };

  // Navegação utilizando Enter
  const pularFoco = (e, proximoCampoRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      proximoCampoRef.current?.focus();
    }
  };

  // Atualiza o formulário e revalida campos com erro
  const handleChange = (campo, valor) => {
    const formularioAtualizado = {
      ...form,
      [campo]: valor,
    };

    setForm(formularioAtualizado);

    if (erros[campo]) {
      const resultado = validarCobranca(
        formularioAtualizado
      );

      setErros((anteriores) => {
        const novosErros = { ...anteriores };

        if (resultado.erros[campo]) {
          novosErros[campo] = resultado.erros[campo];
        } else {
          delete novosErros[campo];
        }

        return novosErros;
      });
    }
  };

  // Valida o formulário antes de enviar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    const resultado = validarCobranca(form);

    setErros(resultado.erros);

    if (!resultado.valido) {
      const primeiroCampo = Object.keys(
        resultado.erros
      )[0];

      referencias[primeiroCampo]?.current?.focus();

      return;
    }

    onSalvar({
      ...form,
      nomeCliente: form.nomeCliente.trim(),
      valor: limparValor(form.valor),
      cpf: form.cpf.trim(),
      email: form.email.trim(),
      telefone: form.telefone.trim(),
    });
  };

  // Propriedades de acessibilidade dos campos
  const propriedadesErro = (campo) => ({
    className: erros[campo] ? "campo-invalido" : "",
    "aria-invalid": Boolean(erros[campo]),
    "aria-describedby": erros[campo]
      ? `erro-${campo}`
      : undefined,
  });

  // Renderiza a mensagem de erro
  const renderizarErro = (campo) => {
    if (!erros[campo]) return null;

    return (
      <span
        id={`erro-${campo}`}
        className="mensagem-erro-campo"
        role="alert"
      >
        <AlertCircle size={15} aria-hidden="true" />
        {erros[campo]}
      </span>
    );
  };

  return (
    <section className="cobranca-form-card">
      <div className="cobranca-form-header">
        <div className="cobranca-form-icone">
          {modoEdicao ? (
            <Pencil size={24} />
          ) : (
            <ReceiptText size={24} />
          )}
        </div>

        <div>
          <h2>
            {modoEdicao
              ? "Editar cobrança"
              : "Nova cobrança"}
          </h2>

          <p>
            {modoEdicao
              ? "Atualize as informações da cobrança."
              : "Preencha os dados para cadastrar uma cobrança."}
          </p>
        </div>
      </div>

      <form
        className="cobranca-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="cobranca-form-grid">
          {/* Nome */}
          <div className="cobranca-campo campo-completo">
            <label htmlFor="nomeCliente">
              Nome do cliente <span>*</span>
            </label>

            <input
              id="nomeCliente"
              ref={nomeRef}
              type="text"
              placeholder="Digite o nome completo"
              autoComplete="name"
              maxLength={120}
              value={form.nomeCliente}
              disabled={loading}
              required
              {...propriedadesErro("nomeCliente")}
              onChange={(e) =>
                handleChange(
                  "nomeCliente",
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, valorRef)
              }
            />

            {renderizarErro("nomeCliente")}
          </div>

          {/* Valor */}
          <div className="cobranca-campo">
            <label htmlFor="valor">
              Valor da cobrança <span>*</span>
            </label>

            <input
              id="valor"
              ref={valorRef}
              type="text"
              inputMode="numeric"
              placeholder="R$ 0,00"
              value={form.valor}
              disabled={loading}
              required
              {...propriedadesErro("valor")}
              onChange={(e) =>
                handleChange(
                  "valor",
                  aplicarMascaraMoeda(e.target.value)
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, dataRef)
              }
            />

            {renderizarErro("valor")}
          </div>

          {/* Vencimento */}
          <div className="cobranca-campo">
            <label htmlFor="dataVencimento">
              Data de vencimento <span>*</span>
            </label>

            <input
              id="dataVencimento"
              ref={dataRef}
              type="date"
              value={form.dataVencimento}
              disabled={loading}
              required
              {...propriedadesErro("dataVencimento")}
              onChange={(e) =>
                handleChange(
                  "dataVencimento",
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, cpfRef)
              }
            />

            {renderizarErro("dataVencimento")}
          </div>

          {/* CPF */}
          <div className="cobranca-campo">
            <label htmlFor="cpf">CPF</label>

            <input
              id="cpf"
              ref={cpfRef}
              type="text"
              inputMode="numeric"
              placeholder="000.000.000-00"
              maxLength={14}
              value={form.cpf}
              disabled={loading}
              {...propriedadesErro("cpf")}
              onChange={(e) =>
                handleChange(
                  "cpf",
                  aplicarMascaraCPF(e.target.value)
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, emailRef)
              }
            />

            {renderizarErro("cpf")}
          </div>

          {/* E-mail */}
          <div className="cobranca-campo">
            <label htmlFor="email">E-mail</label>

            <input
              id="email"
              ref={emailRef}
              type="email"
              placeholder="cliente@example.com"
              autoComplete="email"
              maxLength={254}
              value={form.email}
              disabled={loading}
              {...propriedadesErro("email")}
              onChange={(e) =>
                handleChange(
                  "email",
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, telefoneRef)
              }
            />

            {renderizarErro("email")}
          </div>

          {/* Telefone */}
          <div className="cobranca-campo campo-completo">
            <label htmlFor="telefone">
              Telefone
            </label>

            <input
              id="telefone"
              ref={telefoneRef}
              type="tel"
              placeholder="(00) 00000-0000"
              autoComplete="tel-national"
              maxLength={15}
              value={form.telefone}
              disabled={loading}
              {...propriedadesErro("telefone")}
              onChange={(e) =>
                handleChange(
                  "telefone",
                  aplicarMascaraTelefone(e.target.value)
                )
              }
              onKeyDown={(e) =>
                pularFoco(e, botaoSalvarRef)
              }
            />

            {renderizarErro("telefone")}
          </div>
        </div>

        <p className="cobranca-campos-obrigatorios">
          * Campos obrigatórios
        </p>

        <div className="cobranca-form-acoes">
          <button
            type="button"
            className="cobranca-btn-cancelar"
            onClick={onCancelar}
            disabled={loading}
          >
            <X size={18} />
            Cancelar
          </button>

          <button
            ref={botaoSalvarRef}
            type="submit"
            className="cobranca-btn-salvar"
            disabled={loading}
          >
            <Save size={18} />

            {loading
              ? "Salvando..."
              : modoEdicao
                ? "Salvar alterações"
                : "Salvar cobrança"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CobrancaForm;