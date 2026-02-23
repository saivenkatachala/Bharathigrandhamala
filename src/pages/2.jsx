import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  // --- STATE ---
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  
  // Cart & Wishlist State (Load from LocalStorage so they persist)
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('wishlistItems');
    return saved ? JSON.parse(saved) : [];
  });

  // --- EFFECTS ---

  // 1. Fetch Products from SQL Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
    
    // 2. Load User from LocalStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 3. Save Cart/Wishlist to LocalStorage whenever they change
  useEffect(() => { localStorage.setItem('cartItems', JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems)); }, [wishlistItems]);


  // --- AUTH ACTIONS ---

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      return { success: true, message: "Login Successful!" };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Login failed." };
    }
  };

  const register = async (fullName, email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/register', { fullName, email, password });
      return { success: true, message: res.data.message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Registration failed." };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    window.location.href = "/login"; 
  };


  // --- CART ACTIONS ---

  const addToCart = (product) => {
    setCartItems(prev => {
      // Note: SQL products usually use 'Id' (capital I), make sure to handle both
      const prodId = product.id || product.Id; 
      const existing = prev.find(item => (item.id || item.Id) === prodId);
      
      if (existing) {
        return prev.map(item => (item.id || item.Id) === prodId ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, id: prodId, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => (item.id || item.Id) !== id));
  };

  const updateQty = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if ((item.id || item.Id) === id) {
        const newQty = item.qty + delta;
        return { ...item, qty: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const clearCart = () => setCartItems([]);


  // --- WISHLIST ACTIONS ---

  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      const prodId = product.id || product.Id;
      if (prev.find(item => (item.id || item.Id) === prodId)) return prev;
      return [...prev, { ...product, id: prodId, stock: 'In Stock' }];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(item => (item.id || item.Id) !== id));
  };


  // --- CALCULATIONS (Fixes the "toFixed" error) ---
  
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const wishlistCount = wishlistItems.length;
  // Use product.Price (from SQL) or product.price (if from local data)
  const cartTotal = cartItems.reduce((acc, item) => acc + ((item.Price || item.price) * item.qty), 0);

  return (
    <ShopContext.Provider value={{ 
      // State
      products, user, cartItems, wishlistItems, 
      // Calculated Values
      cartCount, wishlistCount, cartTotal,
      // Functions
      login, register, logout,
      addToCart, removeFromCart, updateQty, clearCart,
      addToWishlist, removeFromWishlist
    }}>
      {children}
    </ShopContext.Provider>
  );
};