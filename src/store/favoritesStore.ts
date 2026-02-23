import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favorites: string[];
  toggleFavorite: (codigo: string) => void;
  isFavorite: (codigo: string) => boolean;
  showOnlyFavorites: boolean;
  setShowOnlyFavorites: (value: boolean) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (codigo) => {
        const { favorites } = get();
        const newFavorites = favorites.includes(codigo)
          ? favorites.filter((c) => c !== codigo)
          : [...favorites, codigo];
        set({ favorites: newFavorites });
      },
      isFavorite: (codigo) => get().favorites.includes(codigo),
      showOnlyFavorites: false,
      setShowOnlyFavorites: (value) => set({ showOnlyFavorites: value }),
    }),
    { name: 'favorites-storage' }
  )
);