import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  // 1. Load Wishlist
  useEffect(() => {
    const fetchWishlist = async () => {
      if (user) {
        // DB
        try {
          const res = await axios.get(`http://localhost:5000/api/wishlist/${user.id}`);
          const formatted = res.data.map(item => ({
            ...item,
            id: item.ProductId,
            title: item.Title,
            price: item.Price,
            img: item.Img
          }));
          setWishlistItems(formatted);
        } catch (err) { console.error("DB Wishlist Error:", err); }
      } else {
        // LocalStorage
        const saved = localStorage.getItem('wishlistItems');
        if (saved) setWishlistItems(JSON.parse(saved));
      }
    };
    fetchWishlist();
  }, [user]);

  // 2. Save LocalStorage (Guest)
  useEffect(() => {
    if (!user) {
      localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, user]);

  // --- ACTIONS ---

  const addToWishlist = async (product) => {
    const productId = product.id || product.Id;

    if (user) {
      try {
        await axios.post('http://localhost:5000/api/wishlist/add', { userId: user.id, productId });
        // Optimistic UI update (add immediately without waiting for re-fetch)
        setWishlistItems(prev => {
            if (prev.find(item => item.id === productId)) return prev;
            return [...prev, { ...product, id: productId }];
        });
      } catch (err) { console.error(err); }
    } else {
      setWishlistItems(prev => {
        if (prev.find(item => item.id === productId)) return prev;
        return [...prev, { ...product, id: productId }];
      });
    }
  };

  const removeFromWishlist = async (id) => {
    if (user) {
      try {
        await axios.post('http://localhost:5000/api/wishlist/remove', { userId: user.id, productId: id });
        setWishlistItems(prev => prev.filter(item => item.id !== id));
      } catch (err) { console.error(err); }
    } else {
      setWishlistItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, wishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
};