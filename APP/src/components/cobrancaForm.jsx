import { useState, useRef } from "react";

import {
  aplicarMascaraCPF,
  aplicarMascaraTelefone,
  aplicarMascaraMoeda,
  formatarMoeda,
  limparValor,
} from "../utils/formatadores";

function CobrancaForm({
  onSalvar,
  onCancelar,
  cobrancaEditando,
  loading,
}) {
  // Inicializa os campos para cadastro ou edição
  const [form, setForm] = useState(() => ({
    ...cobrancaEditando,
    nomeCliente: cobrancaEditando?.nomeCliente ?? "",
    valor:
      cobrancaEditando?.valor != null
        ? formatarMoeda(cobrancaEditando.valor)
        : "",
    dataVencimento: cobrancaEditando?.dataVencimento ?? "",
    cpf: aplicarMascaraCPF(cobrancaEditando?.cpf),
    email: cobrancaEditando?.email ?? "",
    telefone: aplicarMascaraTelefone(
      cobrancaEditando?.telefone
    ),
  }));

  // Referências para navegação entre os campos
  const nomeRef = useRef(null);
  const valorRef = useRef(null);
  const dataRef = useRef(null);
  const cpfRef = useRef(null);
  const emailRef = useRef(null);
  const telefoneRef = useRef(null);
  const botaoSalvarRef = useRef(null);

  // Navegação utilizando Enter
  const pularFoco = (e, proximoCampoRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      proximoCampoRef.current?.focus();
    }
  };

  // Atualiza os campos do formulário
  const handleChange = (campo, valor) => {
    setForm((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  // Valida e envia os dados
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    const valorLimpo = limparValor(form.valor);

    if (!form.nomeCliente.trim()) {
      alert("Nome obrigatório");
      nomeRef.current?.focus();
      return;
    }

    if (!Number.isFinite(valorLimpo) || valorLimpo <= 0) {
      alert("Valor inválido");
      valorRef.current?.focus();
      return;
    }

    onSalvar({
      ...form,
      nomeCliente: form.nomeCliente.trim(),
      valor: valorLimpo,
      email: form.email.trim(),
    });
  };

  return (
    <form
      className="formulario-container"
      onSubmit={handleSubmit}
    >
      <input
        ref={nomeRef}
        placeholder="Nome"
        aria-label="Nome do cliente"
        value={form.nomeCliente}
        disabled={loading}
        onChange={(e) =>
          handleChange("nomeCliente", e.target.value)
        }
        onKeyDown={(e) => pularFoco(e, valorRef)}
      />

      <input
        ref={valorRef}
        placeholder="Valor"
        aria-label="Valor da cobrança"
        inputMode="numeric"
        value={form.valor}
        disabled={loading}
        onChange={(e) =>
          handleChange(
            "valor",
            aplicarMascaraMoeda(e.target.value)
          )
        }
        onKeyDown={(e) => pularFoco(e, dataRef)}
      />

      <input
        ref={dataRef}
        type="date"
        aria-label="Data de vencimento"
        value={form.dataVencimento}
        disabled={loading}
        onChange={(e) =>
          handleChange("dataVencimento", e.target.value)
        }
        onKeyDown={(e) => pularFoco(e, cpfRef)}
      />

      <input
        ref={cpfRef}
        placeholder="CPF"
        aria-label="CPF"
        inputMode="numeric"
        maxLength={14}
        value={form.cpf}
        disabled={loading}
        onChange={(e) =>
          handleChange(
            "cpf",
            aplicarMascaraCPF(e.target.value)
          )
        }
        onKeyDown={(e) => pularFoco(e, emailRef)}
      />

      <input
        ref={emailRef}
        type="email"
        placeholder="E-mail"
        aria-label="E-mail"
        value={form.email}
        disabled={loading}
        onChange={(e) =>
          handleChange("email", e.target.value)
        }
        onKeyDown={(e) => pularFoco(e, telefoneRef)}
      />

      <input
        ref={telefoneRef}
        type="tel"
        placeholder="Telefone"
        aria-label="Telefone"
        maxLength={15}
        value={form.telefone}
        disabled={loading}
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

      <div className="botoes-formulario">
        <button
          ref={botaoSalvarRef}
          type="submit"
          disabled={loading}
          className="btn-salvar"
        >
          {loading ? "Salvando..." : "Salvar"}
        </button>

        <button
          type="button"
          onClick={onCancelar}
          disabled={loading}
          className="btn-cancelar"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default CobrancaForm;