import { useState, useEffect, useRef } from "react";
import api from "./services/api";
import "./App.css";
import axios from "axios";

function App() {
  //---> ESTADOS <---//
  const [cobranca, setCobranca] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [idEditando, setIdEditando] = useState(null);

  // ---->  Estados para paginação <---- //
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);

  //----> Função para criar a máscara de dinheiro e bloquear letras <----//
  const formatarMoeda = (valor) => {
    let v = valor.replace(/\D/g, ""); // Remove tudo que não é número (Bloqueia letras)
    if (!v) return ""; // Se o campo estiver vazio, retorna string vazia
    v = (Math.abs(v) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    return v;
  };

  const formatarCpf = (valor) => {
    let v = valor.replace(/\D/g, "");

    // Limita a 11 números
    v = v.slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    return v;
  };

  const formatarTelefone = (valor) => {
    let v = valor.replace(/\D/g, "");

    // Limita a 11 números
    v = v.slice(0, 11);

    if (v.length <= 10) {
      v = v.replace(/(\d{2})(\d)/, "($1) $2");
      v = v.replace(/(\d{4})(\d)/, "$1-$2");
    } else {
      v = v.replace(/(\d{2})(\d)/, "($1) $2");
      v = v.replace(/(\d{5})(\d)/, "$1-$2");
    }

    return v;
  };

  //---> Função para buscar os dados do Backend com Paginação <---//
  useEffect(() => {
    async function buscarCobrancas() {
      try {
        // Enviando o parâmetro ( ?page )  para o Spring Boot
        const resposta = await api.get(
          `/cobranca?page=${paginaAtual}&nome=${pesquisa}`
        );

        // No Spring Boot, os dados vêm dentro de .content quando usamos Page
        setCobranca(resposta.data.content);
        setTotalPaginas(resposta.data.totalPages);

        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (erro) {
        console.error(" Erro ao buscar:", erro);
      }
    }
    buscarCobrancas();
  }, [paginaAtual, pesquisa]); // Recarrega sempre que mudar de página

  const [nomeClienteInput, setNomeInput] = useState("");
  const [valorInput, setValorInput] = useState("");
  const [dataVencimentoInput, setVencimentoInput] = useState("");
  const [cpfInput, setCpfInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [dataPagamentoInput, setPagamentoInput] = useState("");
  const [telefoneInput, setTelefoneInput] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // --->  Cria as referências <--- //
  const valorRef = useRef(null);
  const dataRef = useRef(null);
  const botaoRef = useRef(null);
  const cpfRef = useRef(null);
  const emailRef = useRef(null);
  const telefoneRef = useRef(null);
  const formularioRef = useRef(null);

  // ---> Função para pular com Enter <--- //
  const pularFoco = (e, proximoCampo) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Evita que o formulário tente enviar sozinho
      proximoCampo.current.focus(); // Move o cursor
    }
  };

  const criarCobranca = async () => {
    if (!nomeClienteInput.trim()) {
      alert("O nome do cliente é obrigatório.");
      return;
    }

    if (!valorInput) {
      alert("O valor é obrigatório.");
      return;
    }

    if (!dataVencimentoInput) {
      alert("A data de vencimento é obrigatória.");
      return;
    }

    if (!emailInput) {
      alert("O email é obrigatório.");
      return;
    }

    if (!telefoneInput) {
      alert("O telefone é obrigatório.");
      return;
    }

    if (!cpfInput) {
      alert("O Cpf é obrigatório.");
      return;
    }

    // Remove a formatação e converte para número limpo para enviar ao backend.
    const valorLimpo = parseFloat(
      valorInput.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()
    );

    // Valor deve ser maior que zero
    if (isNaN(valorLimpo) || valorLimpo <= 0) {
      alert("Informe um valor válido maior que zero.");
      return;
    }

    if (idEditando) {
      try {
        const valorLimpo = parseFloat(
          valorInput
            .replace("R$", "")
            .replace(/\./g, "")
            .replace(",", ".")
            .trim()
        );

        const cobrancaAtualizada = {
          nomeCliente: nomeClienteInput.trim(),
          email: emailInput.trim(),
          telefone: telefoneInput.trim(),
          cpf: cpfInput.trim(),
          valor: valorLimpo,
          dataVencimento: dataVencimentoInput,
        };

        const resposta = await api.put(
          `/cobranca/${idEditando}`,
          cobrancaAtualizada
        );

        const listaAtualizada = cobranca.map((item) =>
          item.id === idEditando ? resposta.data : item
        );

        setCobranca(listaAtualizada);
        setIdEditando(null);
        setMostrarFormulario(false);

        alert("Cobrança atualizada com sucesso!");
        return;
      } catch (erro) {
        console.error("Erro ao editar:", erro);
        alert("Erro ao editar cobrança.");
        return;
      }
    }

    try {
      const novaCobranca = {
        nomeCliente: nomeClienteInput.trim(), // O trim() remove espaços extras
        email: emailInput.trim(),
        telefone: telefoneInput.trim(),
        cpf: cpfInput.trim(),
        valor: valorLimpo, // Enviando o número limpo para o backend
        dataVencimento: dataVencimentoInput,
        status: "PENDENTE",
      };

      //Envia os dados para o Backend via POST.
      const resposta = await api.post("/cobranca", novaCobranca);
      setCobranca([...cobranca, resposta.data]);

      //Limpa os campos do formulário para que fiquem vazios para o próximo cadastro.
      setNomeInput("");
      setEmailInput("");
      setTelefoneInput("");
      setCpfInput("");
      setValorInput("");
      setVencimentoInput("");
      setMostrarFormulario(false);

      //Feedback visual para o usuário
      alert("Cobrança salva com sucesso no banco!");
    } catch (erro) {
      console.error("Erro ao salvar:", erro);
      alert("Erro ao salvar. Verifique os valores.");
    }
  };

  const atualizarStatusCobranca = async (id) => {
    const confirmar = window.confirm(
      "Tem certeza que deseja marcar esta cobrança como PAGA?"
    );

    if (!confirmar) return;

    try {
      const resposta = await api.put(`/cobranca/${id}/pagar/`);

      const listaAtualizada = cobranca.map((item) =>
        item.id === id ? resposta.data : item
      );

      setCobranca(listaAtualizada);
    } catch (erro) {
      console.error("Erro ao atualizar status:", erro);
      alert("Não foi possível atualizar o status.");
    }
  };

  const resetarFormulario = () => {
    setNomeInput("");
    setValorInput("");
    setVencimentoInput("");
    setCpfInput("");
    setEmailInput("");
    setTelefoneInput("");
    setPagamentoInput("");
    setIdEditando(null);
  };

  const editarCobranca = (item) => {
    setNomeInput(item.nomeCliente);
    setValorInput(
      item.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })
    );
    setVencimentoInput(item.dataVencimento);
    setCpfInput(item.cpf);
    setEmailInput(item.email);
    setTelefoneInput(item.telefone);

    setIdEditando(item.id); // guarda o id que está sendo editado
    setMostrarFormulario(true); // abre o formulário

    //  FAZ A TELA SUBIR
    setTimeout(() => {
      formularioRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // O Java filtra no banco de dados e envia a lista pronta para o React, e aqui se exibe o que veio do backend sem precisar filtrar nada.
  const clientesFiltrados = cobranca;

  return (
    <>
      <h1>Sistema de Cobrança </h1>

      <div className="card">
        {!mostrarFormulario ? (
          <button
            onClick={() => {
              resetarFormulario();
              setMostrarFormulario(true);
            }}
          >
            ➕ Nova Cobrança
          </button>
        ) : (
          <div ref={formularioRef} className="formulario-container">
            <div className="campo">
              <label>Nome do Cliente</label>
              <input
                type="text"
                value={nomeClienteInput}
                onChange={(e) => setNomeInput(e.target.value)}
                onKeyDown={(e) => pularFoco(e, valorRef)}
              />
            </div>

            <div className="campo">
              <label>Valor</label>
              <input
                ref={valorRef}
                type="text"
                value={valorInput}
                onChange={(e) => setValorInput(formatarMoeda(e.target.value))}
                onKeyDown={(e) => pularFoco(e, dataRef)}
              />
            </div>

            <div className="campo">
              <label>Data de Vencimento</label>
              <input
                ref={dataRef}
                type="date"
                value={dataVencimentoInput}
                onChange={(e) => setVencimentoInput(e.target.value)}
                onKeyDown={(e) => pularFoco(e, cpfRef)}
              />
            </div>

            <div className="campo">
              <label>CPF</label>
              <input
                ref={cpfRef}
                type="text"
                value={cpfInput}
                onChange={(e) => setCpfInput(formatarCpf(e.target.value))}
                onKeyDown={(e) => pularFoco(e, emailRef)}
              />
            </div>

            <div className="campo">
              <label>Email</label>
              <input
                ref={emailRef}
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => pularFoco(e, telefoneRef)}
              />
            </div>

            <div className="campo">
              <label>Telefone</label>
              <input
                ref={telefoneRef}
                type="text"
                value={telefoneInput}
                onChange={(e) =>
                  setTelefoneInput(formatarTelefone(e.target.value))
                }
                onKeyDown={(e) => pularFoco(e, botaoRef)}
              />
            </div>

            <div className="botoes-formulario">
              <button
                ref={botaoRef}
                onClick={criarCobranca}
                className="btn-salvar"
              >
                Salvar Cobrança
              </button>

              <button
                onClick={() => {
                  resetarFormulario();
                  setMostrarFormulario(false);
                }}
                className="btn-cancelar"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Campo de busca */}
      <div style={{ margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Buscar por nome do cliente..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
      </div>
      <table className="tabela-cobranca">
        <thead>
          <tr>
            <th>Nome</th>
            <th>CPF</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Valor</th>
            <th>Vencimento</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>

        <tbody>
          {cobranca.map((item) => (
            <tr key={item.id}>
              <td>{item.nomeCliente}</td>
              <td>{item.cpf}</td>
              <td>{item.email}</td>
              <td>{item.telefone}</td>

              <td>
                {item.valor.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </td>
              <td>{item.dataVencimento}</td>

              <td>
                <span
                  className={
                    item.status === "PENDENTE"
                      ? "status-pendente"
                      : "status-pago"
                  }
                >
                  {item.status}
                </span>
              </td>

              <td>
                <button
                  className="btn-editar"
                  onClick={() => editarCobranca(item)}
                >
                  Editar
                </button>

                {item.status === "PENDENTE" && (
                  <button
                    className="btn-pagar"
                    onClick={() => atualizarStatusCobranca(item.id)}
                  >
                    Pagar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINAÇÃO */}
      <div className="paginacao-controles">
        <button
          disabled={paginaAtual === 0}
          onClick={() => setPaginaAtual(paginaAtual - 1)}
        >
          ⬅️ Anterior
        </button>

        <span>
          Página {paginaAtual + 1} de {totalPaginas || 1}
        </span>

        <button
          disabled={paginaAtual + 1 >= totalPaginas}
          onClick={() => setPaginaAtual(paginaAtual + 1)}
        >
          Próxima ➡️
        </button>
      </div>

      <p className="read-the-docs">
        Sistema de Cobrança | Desenvolvido por Rosa Mendes (React & Spring Boot)
      </p>
    </>
  );
}

export default App;
