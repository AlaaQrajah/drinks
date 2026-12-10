import { useState, useCallback, useMemo } from 'react';
import { localFavoritesRepository } from '../../infrastructure/repositories/localFavoritesRepository';
import { FavoritesContext } from './favoritesContextInstance';

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() =>
    localFavoritesRepository.getAll()
  );

  const toggleFavorite = useCallback((drink) => {
    if (!drink?.id) return;
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === drink.id);
      const next = exists
        ? prev.filter((item) => item.id !== drink.id)
        : [drink, ...prev];
      return localFavoritesRepository.saveAll(next);
    });
  }, []);

  const isFavorite = useCallback(
    (id) => favorites.some((item) => item.id === id),
    [favorites]
  );

  const clearFavorites = useCallback(() => {
    localFavoritesRepository.saveAll([]);
    setFavorites([]);
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite,
      clearFavorites,
    }),
    [favorites, toggleFavorite, isFavorite, clearFavorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
