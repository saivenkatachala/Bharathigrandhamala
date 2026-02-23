import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const navigate = useNavigate();

  // Get 'user' and 'logout' from Global State
  const { cartCount, wishlistCount, cartTotal, cartItems, user, logout } = useShop();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleCategory = () => setIsCategoryOpen(!isCategoryOpen);

  return (
    <header id="home">
      <div className="header-style-3">
        <div className="main-header navbar-searchbar">
          <div className="container-fluid-lg">
            <div className="row">
              <div className="col-lg-12">
                <div className="main-menu common-menu" style={{ padding: '0px', margin: '0px', height: '80px' }}>
                  
                  {/* --- 1. LOGO SECTION --- */}
                  <div className="top-header top-comman-header text-center ms-0">
                    <div className="brand-logo">
                      <Link to="/">
                        <img src="/images/logo-.png" className="img-fluid" alt="logo" />
                      </Link>
                    </div>
                  </div>

                  {/* --- 2. LEFT CATEGORY SIDEBAR --- */}
                  <div className="menu-left">
                    <div className="category-menu">
                      <button 
                        type="button" 
                        className="btn btn-solid-default toggle-category d-sm-block d-none" 
                        onClick={toggleCategory}
                      >
                        All categories <i className="fas fa-chevron-down d-xl-inline-block d-none"></i>
                      </button>
                      
                      <div className={`category-dropdown ${isCategoryOpen ? 'open' : ''}`}>
                         <div className="close-btn d-xl-none" onClick={toggleCategory}>
                              Category List <span className="back-category"><i className="fa fa-angle-left"></i></span>
                         </div>
                        <ul>
                          <li className="submenu">
                            <Link to="#">Books</Link>
                            <ul className="category-mega-menu">
                              <li>
                                <div className="row">
                                  <div className="col-xl-3">
                                    <div className="category-childmenu">
                                      <ul>
                                        <li><Link to="#">Devotional Books</Link></li>
                                        <li><Link to="#">Stothrams</Link></li>
                                        <li><Link to="#">Ritual & Vidhi Books</Link></li>
                                        <li><Link to="#">Health Tips & Wellness</Link></li>
                                        <li><Link to="#">Spiritual & Self-Development</Link></li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="col-xl-3">
                                    <div className="category-childmenu">
                                      <ul>
                                        <li><Link to="#">Astrology & Vastu</Link></li>
                                        <li><Link to="#">Mythology & Puranas</Link></li>
                                        <li><Link to="#">Children’s Devotional</Link></li>
                                        <li><Link to="#">Moral Stories</Link></li>
                                        <li><Link to="#">Temple & Vratha Guides</Link></li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="col-xl-3">
                                    <div className="category-banner">
                                      <img src="/images/electronics/banner/4.jpg" className="img-fluid" alt="" />
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </li>

                          <li><Link to="#">Pooja Items</Link></li>

                          <li className="submenu">
                            <Link to="#">Malas</Link>
                            <ul className="category-mega-menu">
                              <li>
                                <div className="row">
                                  <div className="col-xl-3">
                                    <div className="category-childmenu">
                                      <ul>
                                        <li><Link to="#">Rudraksha Malas</Link></li>
                                        <li><Link to="#">Karungini Malas</Link></li>
                                        <li><Link to="#">Spatic Malas</Link></li>
                                        <li><Link to="#">Tulasi Malas</Link></li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="col-xl-3">
                                    <div className="category-banner">
                                      <img src="/images/banner/1.jpg" className="img-fluid" alt="" />
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* --- 3. MAIN NAVIGATION MENU --- */}
                  <nav className={`navigationbar ${isMenuOpen ? 'open' : ''}`}>
                    <div className="main-navbar">
                      <div id="mainnav">
                        <div className="toggle-nav ms-sm-3 ms-0" onClick={toggleMenu}>
                          <i className="fa fa-bars sidebar-bar"></i>
                        </div>
                        <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
                          <li className="back-btn d-xl-none" onClick={toggleMenu}>
                            <div className="close-btn">
                              Menu <span className="mobile-back"><i className="fa fa-angle-left"></i></span>
                            </div>
                          </li>
                          
                          <li className="home-menu">
                            <Link to="/" className="nav-link menu-title">Home</Link>
                          </li>

                          <li className="dropdown">
                            <Link to="#" className="nav-link menu-title">About us</Link>
                            <ul className="nav-submenu menu-content">
                              <li><Link to="/about-us">Bharathi Grandhamala</Link></li>
                            </ul>
                          </li>

                          <li className="dropdown">
                            <Link to="#" className="nav-link menu-title">Books</Link>
                            <ul className="nav-submenu menu-content">
                              <li><Link to="#">Devotional Books</Link></li>
                              <li><Link to="#">Stothrams</Link></li>
                              <li><Link to="#">Pooja Procedures</Link></li>
                              <li><Link to="#">Health Tips & Wellness</Link></li>
                              <li><Link to="#">Spiritual & Self-Development</Link></li>
                              <li><Link to="#">Astrology & Vastu</Link></li>
                              <li><Link to="#">Mythology & Puranas</Link></li>
                              <li><Link to="#">Children’s Devotional & Moral Stories</Link></li>
                              <li><Link to="#">Temple & Vratha Guides</Link></li>
                              <li><Link to="#">Religious Songs & Bhajans</Link></li>
                            </ul>
                          </li>

                          <li className="dropdown">
                            <Link to="#" className="nav-link menu-title">Contact us</Link>
                            <ul className="nav-submenu menu-content">
                              <li><Link to="/contact-us">Head Office</Link></li>
                              <li><Link to="/sainikpuri">Sainikpuri Branch</Link></li>
                              <li><Link to="/nallakunta">Nallakunta Branch</Link></li>
                            </ul>
                          </li>

                          <li className="mobile-poster d-flex d-xl-none">
                            <img src="/images/bgmala.png" className="img-fluid" alt="mobile poster" />
                          </li>
                        </ul>
                      </div>
                    </div>
                  </nav>

                  {/* --- 4. RIGHT ICONS (User, Wishlist, Cart) --- */}
                  <div className="menu-right">
                    <ul>
                      {/* --- USER PROFILE SECTION --- */}
                      <li className="onhover-dropdown">
                        <div className="cart-media">
                          <Icon.User />
                        </div>
                        <div className="onhover-div profile-dropdown">
                          <ul>
                            {user ? (
                              // IF LOGGED IN
                              <>
                                <li className="d-block border-bottom mb-2 pb-2">
                                  <h6 className="fw-bold mb-0">Hello, {user.name}</h6>
                                  {/* THIS IS THE LINE THAT SHOWS THE EMAIL */}
                                  <small className="text-muted" style={{ fontSize: '12px', display: 'block' }}>{user.email}</small>
                                  {user.isAdmin && <span className="badge bg-warning text-dark mt-1">Admin</span>}
                                </li>
                                
                                {user.isAdmin ? (
                                    // ADMIN: Show Dashboard Link
                                    <li>
                                        <Link to="/admin/dashboard" className="d-block">
                                            <Icon.Grid size={14} className="me-2"/> Dashboard
                                        </Link>
                                    </li>
                                ) : (
                                    // NORMAL USER: Show Profile/Orders
                                    <>
                                        <li><Link to="/profile" className="d-block">My Profile</Link></li>
                                        <li><Link to="/orders" className="d-block">My Orders</Link></li>
                                    </>
                                )}
                                
                                <li className="mt-2 border-top pt-2">
                                  <button 
                                    onClick={logout} 
                                    className="btn btn-solid-default btn-sm w-100"
                                    style={{ padding: '6px' }}
                                  >
                                    Log Out
                                  </button>
                                </li>
                              </>
                            ) : (
                              // IF LOGGED OUT
                              <>
                                <li><Link to="/login" className="d-block">Login</Link></li>
                                <li><Link to="/register" className="d-block">Register</Link></li>
                              </>
                            )}
                          </ul>
                        </div>
                      </li>
                      
                      {/* Wishlist Icon */}
                      <li className="onhover-dropdown wislist-dropdown">
                        <div className="cart-media">
                          <Link to="/wishlist">
                            <Icon.Heart />
                            <span className="label label-theme rounded-pill">{wishlistCount}</span>
                          </Link>
                        </div>
                        <div className="onhover-div">
                          <div className="wislist-empty">
                            <i className="fab fa-gratipay"></i>
                            <h6 className="mb-1">{wishlistCount > 0 ? `${wishlistCount} Items in Wishlist` : "Your wishlist empty !!"}</h6>
                            <p className="font-light mb-0">explore more and shortlist items.</p>
                          </div>
                        </div>
                      </li>

                      {/* Cart Icon & Dropdown */}
                      <li className="onhover-dropdown cart-dropdown">
                        <button type="button" className="btn btn-solid-default btn-spacing" onClick={() => navigate('/cart')}>
                          <Icon.ShoppingCart className="pe-2" />
                          <span>₹{cartTotal.toFixed(2)}</span>
                        </button>
                        <div className="onhover-div">
                           <div className="cart-menu">
                                <div className="cart-title">
                                    <h6><Icon.ShoppingBag /> <span className="label label-theme rounded-pill">{cartCount}</span></h6>
                                </div>
                                <ul className="custom-scroll">
                                    {cartItems.length > 0 ? (
                                      cartItems.slice(0, 3).map((item) => (
                                        <li key={item.id}>
                                          <div className="media">
                                              <img src={`/images/flower/product/${item.img}`} className="img-fluid" alt={item.title} />
                                              <div className="media-body">
                                                  <h6>{item.title}</h6>
                                                  <div className="qty-with-price"><span>₹{item.price}</span></div>
                                              </div>
                                          </div>
                                        </li>
                                      ))
                                    ) : (
                                      <li><p className="text-center mt-2">Your cart is empty</p></li>
                                    )}
                                </ul>
                                <div className="cart-btn">
                                    <h6 className="cart-total"><span className="font-light">Total:</span> ₹{cartTotal.toFixed(2)}</h6>
                                    <button onClick={() => navigate('/cart')} className="btn btn-solid-default btn-block">View Cart</button>
                                </div>
                           </div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* --- 5. SEARCH BAR --- */}
                  <div className="search-full">
                    <div className="input-group">
                      <span className="input-group-text"><Icon.Search className="font-light" /></span>
                      <input type="text" className="form-control" placeholder="Search..." />
                      <span className="input-group-text close-search"><Icon.X className="font-light" /></span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;