const FAVORITES_STORAGE_KEY = 'cocktaildb_favorites';

export const localFavoritesRepository = {
  getAll() {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      localStorage.removeItem(FAVORITES_STORAGE_KEY);
      return [];
    }
  },

  saveAll(items) {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(items));
    return items;
  },
};
