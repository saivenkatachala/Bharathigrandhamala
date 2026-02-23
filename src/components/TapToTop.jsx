import React, { useState, useEffect } from 'react';
import * as Icon from 'react-feather'; // Or use font-awesome if preferred

const TapToTop = () => {
  const [visible, setVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300) {
      setVisible(true);
    } else if (scrolled <= 300) {
      setVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <div className={`tap-to-top ${visible ? 'show' : ''}`} style={{ display: visible ? 'block' : 'none' }}>
      <a href="#home" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
        <i className="fas fa-chevron-up"></i>
      </a>
    </div>
  );
};

export default TapToTop;