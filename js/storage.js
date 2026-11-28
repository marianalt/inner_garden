/* ==========================================================
   Jardim Interior — guardar dados no dispositivo (localStorage)
   As estrelas nunca são apagadas pela aplicação.
   ========================================================== */

window.Store = (function () {
  const KEY = 'jardim-interior:v1';
  let available = true;

  function emptyState() {
    return { version: 1, achievements: [], seenUnlocks: [] };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return emptyState();
      const data = JSON.parse(raw);
      return {
        version: 1,
        achievements: Array.isArray(data.achievements) ? data.achievements : [],
        seenUnlocks: Array.isArray(data.seenUnlocks) ? data.seenUnlocks : []
      };
    } catch (e) {
      available = false;
      return emptyState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      available = false;
      return false;
    }
  }

  /* Pede ao navegador para não limpar estes dados automaticamente */
  function requestPersistence() {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
  }

  return { load, save, requestPersistence, isAvailable: () => available };
})();
