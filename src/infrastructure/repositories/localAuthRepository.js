const USER_STORAGE_KEY = 'cocktaildb_user';

export const localAuthRepository = {
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
      return null;
    }
  },

  saveUser(userData) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    return userData;
  },

  clearUser() {
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
