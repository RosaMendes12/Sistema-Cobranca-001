import { useState, useEffect, useRef } from "react";

function CobrancaForm({ onSalvar, onCancelar, cobrancaEditando, loading }) {
  const [form, setForm] = useState({
    nomeCliente: "",
    valor: "",
    dataVencimento: "",
    cpf: "",
    email: "",
    telefone: "",
  });

  const nomeRef = useRef(null);
  const valorRef = useRef(null);
  const dataRef = useRef(null);
  const cpfRef = useRef(null);
  const emailRef = useRef(null);
  const telefoneRef = useRef(null);

  useEffect(() => {
    if (cobrancaEditando) {
      setForm({
        ...cobrancaEditando,
        valor: cobrancaEditando.valor.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        }),
      });
    }
  }, [cobrancaEditando]);

  const formatarMoeda = (valor) => {
    let v = valor.replace(/\D/g, "");
    if (!v) return "";
    return (Math.abs(v) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const limparValor = (valor) => {
    return parseFloat(
      valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()
    );
  };

  const handleChange = (campo, valor) => {
    setForm({ ...form, [campo]: valor });
  };

  const handleSubmit = () => {
    const valorLimpo = limparValor(form.valor);

    if (!form.nomeCliente.trim()) {
      alert("Nome obrigatório");
      return;
    }

    if (isNaN(valorLimpo) || valorLimpo <= 0) {
      alert("Valor inválido");
      return;
    }

    onSalvar({
      ...form,
      valor: valorLimpo,
    });
  };

  return (
    <div className="formulario-container">
      <input
        placeholder="Nome"
        value={form.nomeCliente}
        onChange={(e) => handleChange("nomeCliente", e.target.value)}
      />

      <input
        placeholder="Valor"
        value={form.valor}
        onChange={(e) => handleChange("valor", formatarMoeda(e.target.value))}
      />

      <input
        type="date"
        value={form.dataVencimento}
        onChange={(e) => handleChange("dataVencimento", e.target.value)}
      />

      <input
        placeholder="CPF"
        value={form.cpf}
        onChange={(e) => handleChange("cpf", e.target.value)}
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />

      <input
        placeholder="Telefone"
        value={form.telefone}
        onChange={(e) => handleChange("telefone", e.target.value)}
      />

      <div className="botoes-formulario">
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>

        <button onClick={onCancelar}>Cancelar</button>
      </div>
    </div>
  );
}

export default CobrancaForm;
