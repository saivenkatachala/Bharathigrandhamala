import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import TapToTop from './TapToTop'; // Import the new component

const Layout = () => {
  return (
    // "theme-color5 light ltr" class from your master page 
    <div className="theme-color5 light ltr">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <TapToTop /> {/* Adds the scroll-to-top arrow */}
      <div className="bg-overlay"></div>
    </div>
  );
};

export default Layout;