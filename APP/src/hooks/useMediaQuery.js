
import {
  useCallback,
  useSyncExternalStore,
} from "react";

// ==========================================
// HOOK PARA DETECTAR O TAMANHO DA TELA
// ==========================================

function useMediaQuery(query) {
  // ==========================================
  // MONITORAMENTO DA RESOLUÇÃO
  // ==========================================

  const subscribe = useCallback(
    (callback) => {
      const mediaQuery = window.matchMedia(query);

      mediaQuery.addEventListener(
        "change",
        callback
      );

      // Remove o evento quando necessário
      return () => {
        mediaQuery.removeEventListener(
          "change",
          callback
        );
      };
    },
    [query]
  );

  // ==========================================
  // OBTER O ESTADO ATUAL DA RESOLUÇÃO
  // ==========================================

  const getSnapshot = useCallback(() => {
    return window.matchMedia(query).matches;
  }, [query]);

  // ==========================================
  // SINCRONIZAÇÃO COM O NAVEGADOR
  // ==========================================

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => false
  );
}

export default useMediaQuery;
