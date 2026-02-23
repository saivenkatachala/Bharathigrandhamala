import React from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { ProductProvider, useProduct } from './ProductContext';
import { CartProvider, useCart } from './CartContext';
import { WishlistProvider, useWishlist } from './WishlistContext';
import { ContactProvider, useContact } from './ContactContext';

export const ShopProvider = ({ children }) => {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <WishlistProvider>
            <ContactProvider>
               {children}
            </ContactProvider>
          </WishlistProvider>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
};

export const useShop = () => {
  const auth = useAuth();
  const product = useProduct();
  const cart = useCart();
  const wishlist = useWishlist();
  const contact = useContact();

  return {
    ...auth,
    ...product,
    ...cart,
    ...wishlist,
    ...contact
  };
};