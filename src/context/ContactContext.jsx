import React, { createContext, useContext } from 'react';
import axios from 'axios';

const ContactContext = createContext();

export const useContact = () => useContext(ContactContext);

export const ContactProvider = ({ children }) => {
  const submitContact = async (fullName, email, message) => {
    try {
      const res = await axios.post('http://localhost:5000/api/contact', {
        fullName, email, message
      });
      return { success: res.data.success, message: res.data.message };
    } catch (err) {
      return { success: false, message: "Failed to send message" };
    }
  };

  return (
    <ContactContext.Provider value={{ submitContact }}>
      {children}
    </ContactContext.Provider>
  );
};