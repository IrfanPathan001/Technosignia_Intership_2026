
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Save favorites in localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove a destination from favorites
  const toggleFavorite = (destinationId) => {
    setFavorites((previousFavorites) => {
      if (previousFavorites.includes(destinationId)) {
        return previousFavorites.filter((id) => id !== destinationId);
      }

      return [...previousFavorites, destinationId];
    });
  };

  // Check whether a destination is already a favorite
  const isFavorite = (destinationId) => {
    return favorites.includes(destinationId);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// Custom hook to access favorites
export function useFavorites() {
  return useContext(FavoritesContext);
}
