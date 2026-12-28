
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  ReceiptText,
  Users,
  ChartColumn,
  Settings,
  Wallet,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import "./Sidebar.css";

// ==========================================
// CHAVE DO LOCALSTORAGE
// ==========================================

const SIDEBAR_STORAGE_KEY =
  "cobranca_sidebar_recolhida";

// ==========================================
// CONFIGURAÇÃO DO MENU
// ==========================================

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    disponivel: false,
  },
  {
    id: "cobrancas",
    label: "Cobranças",
    icon: ReceiptText,
    disponivel: true,
  },
  {
    id: "clientes",
    label: "Clientes",
    icon: Users,
    disponivel: false,
  },
  {
    id: "relatorios",
    label: "Relatórios",
    icon: ChartColumn,
    disponivel: false,
  },
  {
    id: "configuracoes",
    label: "Configurações",
    icon: Settings,
    disponivel: false,
  },
];

// ==========================================
// RECUPERAR PREFERÊNCIA DO USUÁRIO
// ==========================================

function recuperarPreferenciaSidebar() {
  try {
    return (
      localStorage.getItem(
        SIDEBAR_STORAGE_KEY
      ) === "true"
    );
  } catch {
    return false;
  }
}

// ==========================================
// COMPONENTE SIDEBAR
// ==========================================

function Sidebar({
  menuAtivo = "cobrancas",
  onMenuChange,
}) {
  // ==========================================
  // ESTADO DO MENU
  // ==========================================

  const [recolhida, setRecolhida] = useState(
    recuperarPreferenciaSidebar
  );

  // ==========================================
  // SALVAR PREFERÊNCIA
  // ==========================================

  useEffect(() => {
    try {
      localStorage.setItem(
        SIDEBAR_STORAGE_KEY,
        String(recolhida)
      );
    } catch (erro) {
      console.warn(
        "Não foi possível salvar a preferência da Sidebar:",
        erro
      );
    }
  }, [recolhida]);

  // ==========================================
  // ALTERNAR MENU
  // ==========================================

  function alternarSidebar() {
    setRecolhida(
      (estadoAnterior) => !estadoAnterior
    );
  }

  // ==========================================
  // INTERFACE
  // ==========================================

  return (
    <aside
      className={`sidebar ${
        recolhida ? "sidebar-recolhida" : ""
      }`}
      aria-label="Menu lateral"
    >
      {/* IDENTIDADE VISUAL */}

      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Wallet size={24} aria-hidden="true" />
        </div>

        {!recolhida && (
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">
              CobraGestão
            </span>

            <span className="sidebar-brand-description">
              Gestão de cobranças
            </span>
          </div>
        )}
      </div>

      {/* MENU PRINCIPAL */}

      <nav
        id="sidebar-navigation"
        className="sidebar-navigation"
        aria-label="Menu principal"
      >
        {!recolhida && (
          <span className="sidebar-menu-title">
            MENU PRINCIPAL
          </span>
        )}

        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const ativo = menuAtivo === item.id;

            return (
              <li
                key={item.id}
                className="sidebar-menu-item"
              >
                <button
                  type="button"
                  className={`sidebar-menu-button ${
                    ativo
                      ? "sidebar-menu-active"
                      : ""
                  }`}
                  onClick={() =>
                    onMenuChange?.(item.id)
                  }
                  disabled={!item.disponivel}
                  aria-current={
                    ativo ? "page" : undefined
                  }
                  aria-label={
                    item.disponivel
                      ? item.label
                      : `${item.label} - Em breve`
                  }
                  title={
                    item.disponivel
                      ? item.label
                      : `${item.label} - Em breve`
                  }
                >
                  <Icon
                    size={20}
                    aria-hidden="true"
                  />

                  {!recolhida && (
                    <>
                      <span className="sidebar-menu-label">
                        {item.label}
                      </span>

                      {!item.disponivel && (
                        <span className="sidebar-menu-badge">
                          Em breve
                        </span>
                      )}
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* RODAPÉ DA SIDEBAR */}

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={alternarSidebar}
          aria-label={
            recolhida
              ? "Expandir menu"
              : "Recolher menu"
          }
          title={
            recolhida
              ? "Expandir menu"
              : "Recolher menu"
          }
        >
          {recolhida ? (
            <ChevronsRight
              size={20}
              aria-hidden="true"
            />
          ) : (
            <ChevronsLeft
              size={20}
              aria-hidden="true"
            />
          )}

          {!recolhida && (
            <span>Recolher menu</span>
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
