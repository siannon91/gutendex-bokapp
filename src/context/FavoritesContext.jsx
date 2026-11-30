import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function addFavorite(book) {
    if (favorites.some((fav) => fav.id === book.id)) {
        return;
    }
    setFavorites([...favorites, book]);
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  }

  function isFavorite(id) {
    return favorites.some((fav) => fav.id === id);
  }

  return (
    <FavoritesContext.Provider
        value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
        {children}
    </FavoritesContext.Provider>
  );
}