
import { useState, useEffect, useRef } from "react";

import {
  LayoutDashboard,
  ReceiptText,
  Users,
  ChartColumn,
  Settings,
  Wallet,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  X,
} from "lucide-react";

import useMediaQuery from "../../hooks/useMediaQuery";

import "./Sidebar.css";

// ==========================================
// CONSTANTES
// ==========================================

const SIDEBAR_STORAGE_KEY =
  "cobranca_sidebar_recolhida";

const MOBILE_QUERY = "(max-width: 768px)";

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
  // RESPONSIVIDADE
  // ==========================================

  const isMobile = useMediaQuery(MOBILE_QUERY);

  // ==========================================
  // ESTADOS
  // ==========================================

  const [recolhida, setRecolhida] = useState(
    recuperarPreferenciaSidebar
  );

  const [menuMobileAberto, setMenuMobileAberto] =
    useState(false);

  const dialogRef = useRef(null);
  const botaoAbrirRef = useRef(null);

  const modoRecolhido = !isMobile && recolhida;

  // ==========================================
  // SALVAR PREFERÊNCIA DO DESKTOP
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
  // MONITORAR MUDANÇAS DE RESOLUÇÃO
  // ==========================================

  useEffect(() => {
    const mediaQuery =
      window.matchMedia(MOBILE_QUERY);

    function handleMediaChange(event) {
      if (!event.matches) {
        setMenuMobileAberto(false);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleMediaChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleMediaChange
      );
    };
  }, []);

  // ==========================================
  // CONTROLAR MENU MOBILE
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;
    const botaoAbrir = botaoAbrirRef.current;

    if (!isMobile || !menuMobileAberto || !dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        overflowAnterior;

      if (
        botaoAbrir?.isConnected &&
        window.matchMedia(MOBILE_QUERY).matches
      ) {
        botaoAbrir.focus();
      }
    };
  }, [isMobile, menuMobileAberto]);

  // ==========================================
  // ABRIR MENU MOBILE
  // ==========================================

  function abrirMenuMobile() {
    setMenuMobileAberto(true);
  }

  // ==========================================
  // FECHAR MENU MOBILE
  // ==========================================

  function fecharMenuMobile() {
    setMenuMobileAberto(false);
  }

  // ==========================================
  // ALTERNAR MENU DESKTOP
  // ==========================================

  function alternarSidebar() {
    setRecolhida(
      (estadoAnterior) => !estadoAnterior
    );
  }

  // ==========================================
  // SELECIONAR ITEM DO MENU
  // ==========================================

  function selecionarMenu(item) {
    if (!item.disponivel) {
      return;
    }

    onMenuChange?.(item.id);

    if (isMobile) {
      fecharMenuMobile();
    }
  }

  // ==========================================
  // CONTEÚDO DA SIDEBAR
  // ==========================================

  const conteudoSidebar = (
    <>
      {/* IDENTIDADE VISUAL */}

      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Wallet size={24} aria-hidden="true" />
        </div>

        {!modoRecolhido && (
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">
              CobraGestão
            </span>

            <span className="sidebar-brand-description">
              Gestão de cobranças
            </span>
          </div>
        )}

        {isMobile && (
          <button
            type="button"
            className="sidebar-mobile-close"
            onClick={fecharMenuMobile}
            aria-label="Fechar menu"
            autoFocus
          >
            <X size={22} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* MENU PRINCIPAL */}

      <nav
        id="sidebar-navigation"
        className="sidebar-navigation"
        aria-label="Menu principal"
      >
        {!modoRecolhido && (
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
                    selecionarMenu(item)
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

                  {!modoRecolhido && (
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

      {/* RODAPÉ DA SIDEBAR DESKTOP */}

      {!isMobile && (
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
      )}
    </>
  );

  // ==========================================
  // INTERFACE MOBILE
  // ==========================================

  if (isMobile) {
    return (
      <>
        <button
          ref={botaoAbrirRef}
          type="button"
          className="sidebar-mobile-trigger"
          onClick={abrirMenuMobile}
          aria-label="Abrir menu"
          aria-haspopup="dialog"
          aria-expanded={menuMobileAberto}
          aria-controls="sidebar-mobile-dialog"
        >
          <Menu size={24} aria-hidden="true" />
        </button>

        <dialog
          ref={dialogRef}
          id="sidebar-mobile-dialog"
          className="sidebar-mobile-dialog"
          aria-label="Menu lateral"
          onCancel={(event) => {
            event.preventDefault();
            fecharMenuMobile();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              fecharMenuMobile();
            }
          }}
        >
          <aside className="sidebar sidebar-mobile">
            {conteudoSidebar}
          </aside>
        </dialog>
      </>
    );
  }

  // ==========================================
  // INTERFACE DESKTOP E TABLET
  // ==========================================

  return (
    <aside
      className={`sidebar ${
        modoRecolhido
          ? "sidebar-recolhida"
          : ""
      }`}
      aria-label="Menu lateral"
    >
      {conteudoSidebar}
    </aside>
  );
}

export default Sidebar;
