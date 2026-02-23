import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <footer className="footer-sm-space">
      {/* FULL FOOTER - Only shows on Home Page */}
      {isHomePage && (
        <div className="main-footer">
          <div className="container">
            <div className="row gy-4">
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="footer-contact">
                  <div className="brand-logo">
                    <Link to="/" className="footer-logo">
                      <img src="/images/logo-.png" className="img-fluid" loading="lazy" alt="logo" />
                    </Link>
                  </div>
                  <ul className="contact-lists">
                    <li><span><b>phone:</b> <span className="font-dark-30">+91 92466 06666</span></span></li>
                    <li>
                      <span><b>Address:</b><span className="font-dark-30"><br />
                        Sivarama Krishna Kshetram<br />
                        (Ramakoti) BRTS Road,<br />
                        Vijayawada-520011<br />
                        Andhra Pradesh
                      </span></span>
                    </li>
                    <li><span><b>Email:</b><span className="font-dark-30" style={{ textTransform: 'none' }}>info@bharathigrandhamala.com</span></span></li>
                  </ul>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                <div className="footer-links">
                  <div className="footer-title">
                    <h3>Spot Light</h3>
                  </div>
                  <div className="footer-content">
                    <ul>
                      <li><Link to="#" className="font-default">Track your Order</Link></li>
                      <li><Link to="/faqs" className="font-default">FAQs</Link></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                <div className="footer-links">
                  <div className="footer-title">
                    <h3>Get Help</h3>
                  </div>
                  <div className="footer-content">
                    <ul>
                      <li><Link to="/privacy" className="font-default">Privacy Policy</Link></li>
                      <li><Link to="/terms" className="font-default">Terms & Conditions</Link></li>
                      <li><Link to="/refund" className="font-default">Return & Refund Policy</Link></li>
                      <li><Link to="/shipping" className="font-default">Shipping Policy</Link></li>
                      <li><Link to="/disclaimer" className="font-default">Disclaimer</Link></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-4 col-sm-6 d-none d-sm-block">
                <div className="footer-newsletter">
                  <h3>Got Question? Call Us 24/7</h3>
                  <div className="footer-number">
                    <div className="footer-number-image">
                      <img src="/images/shoes/other/headphone.png" className="img-fluid" loading="lazy" alt="" />
                    </div>
                    <div className="footer-number-container">
                      <h3>+91 92466 06666</h3>
                    </div>
                  </div>
                  <div className="footer-details">
                    <p style={{ fontFamily: 'Verdana', color: 'black', textAlign: 'justify' }}>
                      Our Book Shop brings the essence of Indian tradition and devotion to your home. Based in Vijayawada, we offer authentic spiritual books, pooja essentials, and traditional items.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB FOOTER - Shows on ALL Pages */}
      <div className="sub-footer" style={{ backgroundColor: '#ffecf2' }}>
        <div className="container">
          <div className="row gy-3">
            <div className="col-md-6">
              <ul>
                <li>
                  <Link to="#">
                    <img src="/images/sinfo.png" className="img-fluid" loading="lazy" alt="payment icon" />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-md-6">
              <p className="mb-0 font-dark-30">© 2025, Bharathi Grandhamala. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;