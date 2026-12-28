
import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  listarCobrancas,
  cadastrarCobranca,
  atualizarCobranca,
  pagarCobranca,
} from "./services/cobrancaService.js";

import Sidebar from "./components/Sidebar/Sidebar";
import CobrancaForm from "./components/cobrancaForm";
import CobrancaTable from "./components/cobrancaTable";
import Pagination from "./components/pagination";

import "./App.css";

function App() {
  // ==========================================
  // ESTADOS
  // ==========================================

  const [menuAtivo, setMenuAtivo] =
    useState("cobrancas");

  const [cobrancas, setCobrancas] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [cobrancaEditando, setCobrancaEditando] =
    useState(null);

  const [loading, setLoading] = useState(false);

  const topoRef = useRef(null);

  // ==========================================
  // LISTAGEM DE COBRANÇAS
  // ==========================================

  const buscarCobrancas = useCallback(async () => {
    try {
      const dados = await listarCobrancas(
        paginaAtual,
        pesquisa
      );

      setCobrancas(dados.content);
      setTotalPaginas(dados.totalPages);
    } catch (erro) {
      console.error(
        "Erro ao buscar cobranças:",
        erro
      );
    }
  }, [paginaAtual, pesquisa]);

  useEffect(() => {
    buscarCobrancas();
  }, [buscarCobrancas]);

  // ==========================================
  // POSICIONAMENTO DO FORMULÁRIO
  // ==========================================

  useEffect(() => {
    if (mostrarFormulario) {
      topoRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [mostrarFormulario]);

  // ==========================================
  // NOVA COBRANÇA
  // ==========================================

  const novaCobranca = () => {
    setCobrancaEditando(null);
    setMostrarFormulario(true);
  };

  // ==========================================
  // EDITAR COBRANÇA
  // ==========================================

  const editarCobranca = (item) => {
    setCobrancaEditando(item);
    setMostrarFormulario(true);
  };

  // ==========================================
  // CANCELAR FORMULÁRIO
  // ==========================================

  const cancelarFormulario = () => {
    setMostrarFormulario(false);
    setCobrancaEditando(null);
  };

  // ==========================================
  // SALVAR COBRANÇA
  // ==========================================

  const salvar = async (dados) => {
    setLoading(true);

    try {
      if (cobrancaEditando) {
        await atualizarCobranca(
          cobrancaEditando.id,
          dados
        );

        alert("Cobrança atualizada com sucesso!");
      } else {
        await cadastrarCobranca(dados);

        alert("Nova cobrança cadastrada com sucesso!");
      }

      cancelarFormulario();

      await buscarCobrancas();
    } catch (erro) {
      console.error(
        "Erro ao salvar cobrança:",
        erro
      );

      alert("Erro ao salvar cobrança.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // REGISTRAR PAGAMENTO
  // ==========================================

  const pagar = async (id) => {
    if (!window.confirm("Confirmar pagamento?")) {
      return;
    }

    try {
      await pagarCobranca(id);

      await buscarCobrancas();
    } catch (erro) {
      console.error(
        "Erro ao pagar cobrança:",
        erro.response || erro
      );

      alert("Erro ao pagar cobrança.");
    }
  };

  // ==========================================
  // PESQUISA
  // ==========================================

  const alterarPesquisa = (valor) => {
    setPesquisa(valor);
    setPaginaAtual(0);
  };

  // ==========================================
  // INTERFACE
  // ==========================================

  return (
    <div className="app-layout">

      {/* MENU LATERAL */}

      <Sidebar
        menuAtivo={menuAtivo}
        onMenuChange={setMenuAtivo}
      />

      {/* CONTEÚDO PRINCIPAL */}

      <main className="app-main">

        {menuAtivo === "cobrancas" && (
          <section
            className="cobrancas-page"
            aria-labelledby="titulo-cobrancas"
          >
            <div ref={topoRef}></div>

            <div className="page-heading">
              <div>
                <h1 id="titulo-cobrancas">
                  Cobranças
                </h1>

                <p className="page-description">
                  Gerencie suas cobranças em um só lugar.
                </p>
              </div>

              {!mostrarFormulario && (
                <button
                  type="button"
                  className="btn-novaCobranca"
                  onClick={novaCobranca}
                >
                  ➕ Nova Cobrança
                </button>
              )}
            </div>

            {mostrarFormulario && (
              <CobrancaForm
                key={
                  cobrancaEditando?.id ??
                  "nova-cobranca"
                }
                onSalvar={salvar}
                onCancelar={cancelarFormulario}
                cobrancaEditando={cobrancaEditando}
                loading={loading}
              />
            )}

            <div className="busca-container">
              <input
                placeholder="Buscar por nome..."
                aria-label="Buscar cobrança por nome"
                value={pesquisa}
                onChange={(e) =>
                  alterarPesquisa(e.target.value)
                }
              />
            </div>

            <div className="cobrancas-table-wrapper">
              <CobrancaTable
                cobrancas={cobrancas}
                onEditar={editarCobranca}
                onPagar={pagar}
              />
            </div>

            <Pagination
              paginaAtual={paginaAtual}
              totalPaginas={totalPaginas}
              onChange={setPaginaAtual}
            />
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
