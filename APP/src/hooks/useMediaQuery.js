
import { useState, useEffect } from "react";

// ==========================================
// HOOK PARA DETECTAR O TAMANHO DA TELA
// ==========================================

function useMediaQuery(query) {
  // ==========================================
  // ESTADO INICIAL
  // ==========================================

  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia(query).matches;
  });

  // ==========================================
  // MONITORAMENTO DA RESOLUÇÃO
  // ==========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    function handleChange(event) {
      setMatches(event.matches);
    }

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    // Sincroniza o estado com a resolução atual
    setMatches(mediaQuery.matches);

    // ==========================================
    // LIMPEZA DO EVENTO
    // ==========================================

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, [query]);

  return matches;
}

export default useMediaQuery;
