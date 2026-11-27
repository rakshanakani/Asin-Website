/**
 * WearVibe — Favorites / Wishlist Context
 * Syncs with MySQL `/api/favorites` when signed in via Supabase,
 * and falls back to localStorage for guests.
 */
import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user, session } = useAuth();
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('wearvibe_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('wearvibe_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user && session) {
      api
        .getFavorites()
        .then((res) => {
          if (Array.isArray(res.items)) {
            setWishlist(res.items);
          }
        })
        .catch(() => null);
    }
  }, [user, session]);

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images?.[0] || product.image,
          slug: product.slug,
          category: product.category,
          collection: product.collection,
        },
      ];
    });
    if (user && session) {
      api.addFavorite(product.id).catch(() => null);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
    if (user && session) {
      api.removeFavorite(productId).catch(() => null);
    }
  };

  const isInWishlist = (productId) =>
    wishlist.some((item) => item.id === productId);

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        favorites: wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context)
    throw new Error('useWishlist must be used within WishlistProvider');
  return context;
}

export default WishlistContext;
