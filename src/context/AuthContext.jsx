import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      return null;
    }
  });

  const [loading, setLoading] = useState(false); 

  // --- 1. SEND OTP ---
  const sendOtp = async (email) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/send-otp', { email });
      return { success: true, message: res.data.message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to send OTP" };
    }
  };

  // --- 2. REGISTER (Updated with OTP) ---
  const register = async (fullName, email, password, phone, otp) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', { 
        fullName, email, password, phone, otp 
      });
      return { success: true, message: res.data.message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Registration failed." };
    }
  };

  // --- 3. LOGIN ---
  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { email, password });
      
      if (res.data.success) {
        const userData = res.data.user;
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true, message: "Login Successful!" };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Login failed." };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('cartItems');
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, sendOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};