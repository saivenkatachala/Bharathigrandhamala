import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext'; // Fixed import path

// Import Components
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Disclaimer from './pages/Disclaimer';
import Faq from './pages/Faq';
import Nallakunta from './pages/Nallakunta';
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';
import Sainikpuri from './pages/Sainikpuri';
import Shipping from './pages/Shipping';
import Terms from './pages/Terms';
import Cart from './pages/Cart';       
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';       
import Register from './pages/Register';
import ProductDetails from './pages/ProductDetails';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';

const NotFound = () => <div className="container py-5 text-center"><h2>Page Coming Soon</h2></div>;

function App() {
  // REMOVED: const { user, cartCount } = useShop(); 
  // You cannot use the hook here because App is not wrapped by ShopProvider yet.
  // The pages (Home, Cart, etc.) and Header inside Layout will use the hook instead.

  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="disclaimer" element={<Disclaimer />} />
            <Route path="faqs" element={<Faq />} />
            <Route path="nallakunta" element={<Nallakunta />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="refund" element={<Refund />} />
            <Route path="sainikpuri" element={<Sainikpuri />} />
            <Route path="shipping" element={<Shipping />} />
            <Route path="terms" element={<Terms />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="cart" element={<Cart />} />         
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<MyOrders />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;