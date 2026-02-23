import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  // 1. Load Cart (From DB if User, Else LocalStorage)
  useEffect(() => {
    const fetchCart = async () => {
      if (user) {
        // --- LOGGED IN: FETCH FROM DB ---
        try {
          const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
          const formatted = res.data.map(item => ({
            ...item,
            id: item.ProductId, 
            title: item.Title, 
            price: item.Price, 
            img: item.Img, 
            qty: item.Qty
          }));
          setCartItems(formatted);
        } catch (err) { console.error("DB Cart Error:", err); }
      } else {
        // --- GUEST: LOAD FROM LOCAL STORAGE ---
        const saved = localStorage.getItem('cartItems');
        if (saved) setCartItems(JSON.parse(saved));
      }
    };
    fetchCart();
  }, [user]);

  // 2. Save to LocalStorage (Only for Guests)
  useEffect(() => {
    if (!user) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, user]);

  // --- ACTIONS ---

  const addToCart = async (product) => {
    const productId = product.id || product.Id;

    if (user) {
      // User: Add to DB
      try {
        await axios.post('http://localhost:5000/api/cart/add', { userId: user.id, productId });
        // Refresh State
        const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
        const formatted = res.data.map(item => ({
            ...item,
            id: item.ProductId, 
            title: item.Title, 
            price: item.Price, 
            img: item.Img, 
            qty: item.Qty
        }));
        setCartItems(formatted);
      } catch (err) { console.error(err); }
    } else {
      // Guest: Add to State
      setCartItems(prev => {
        const existing = prev.find(item => item.id === productId);
        if (existing) {
          return prev.map(item => item.id === productId ? { ...item, qty: item.qty + 1 } : item);
        }
        return [...prev, { ...product, id: productId, qty: 1 }];
      });
    }
  };

  const removeFromCart = async (id) => {
    if (user) {
      try {
        await axios.post('http://localhost:5000/api/cart/remove', { userId: user.id, productId: id });
        setCartItems(prev => prev.filter(item => item.id !== id));
      } catch (err) { console.error(err); }
    } else {
      setCartItems(prev => prev.filter(item => item.id !== id));
    }
  };

  // --- NEW: Update Quantity Function ---
  const updateQty = async (id, newQty) => {
    if (newQty < 1) return;

    if (user) {
      // User: Update DB
      try {
        // Assuming you have an update endpoint, or we just re-add/remove logic
        // For simplicity, we update UI optimistically and send request
        // You might need to create this route in backend: router.put('/update', ...)
        await axios.put('http://localhost:5000/api/cart/update', { userId: user.id, productId: id, qty: newQty });
        
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
      } catch (err) { 
        console.error("Failed to update qty DB", err);
        // Fallback: still update UI for smoothness, or revert on error
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
      }
    } else {
      // Guest: Update State
      setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
    }
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((acc, item) => acc + (item.qty || 1), 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + ((item.price || 0) * (item.qty || 1)), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};