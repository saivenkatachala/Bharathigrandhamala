import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import * as Icon from 'react-feather';
import axios from 'axios';
import { useShop } from '../context/ShopContext';

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// --- CUSTOM ARROWS FOR HERO SECTION (Vertical) ---
const SlickArrowPrev = ({ className, style, onClick, currentSlide }) => (
  <button
    type="button"
    className={`${className} slick-arrow`}
    style={{ ...style, display: "block", zIndex: 10, left: '50%', transform: 'translateX(-50%)', top: '-20px' }}
    onClick={onClick}
    disabled={currentSlide === 0}
  >
    <i className="fas fa-chevron-up"></i>
  </button>
);

const SlickArrowNext = ({ className, style, onClick, currentSlide, slideCount }) => (
  <button
    type="button"
    className={`${className} slick-arrow`}
    style={{ ...style, display: "block", zIndex: 10, left: '50%', transform: 'translateX(-50%)', bottom: '-20px', top: 'auto' }}
    onClick={onClick}
    disabled={currentSlide === slideCount - 1}
  >
    <i className="fas fa-chevron-down"></i>
  </button>
);

// --- NEW: CUSTOM ARROWS FOR PRODUCT SLIDER (Side Arrows) ---
const ProductArrowPrev = ({ onClick }) => (
  <div 
    className="custom-arrow-prev"
    onClick={onClick}
    style={{
      position: 'absolute', top: '40%', left: '-20px', zIndex: 5,
      cursor: 'pointer', backgroundColor: '#e22454', color: '#fff',
      width: '30px', height: '30px', borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
    }}
  >
    <Icon.ChevronLeft size={18} />
  </div>
);

const ProductArrowNext = ({ onClick }) => (
  <div 
    className="custom-arrow-next"
    onClick={onClick}
    style={{
      position: 'absolute', top: '40%', right: '-20px', zIndex: 5,
      cursor: 'pointer', backgroundColor: '#e22454', color: '#fff',
      width: '30px', height: '30px', borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
    }}
  >
    <Icon.ChevronRight size={18} />
  </div>
);

// --- TOAST NOTIFICATION ---
const SuccessToast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '20px', right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754',
      color: '#fff', padding: '15px 25px', borderRadius: '5px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)', zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: '"Rubik", sans-serif', animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={22} color="white" /> : <Icon.CheckCircle size={22} color="white" />}
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

const Home = () => {
  useEffect(() => { document.title = "Bharathi Grandhamala"; }, []);
  const navigate = useNavigate();

  // --- GLOBAL STATE HOOK ---
  const { addToCart, addToWishlist, user } = useShop();

  // --- LOCAL STATE ---
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  const slider1 = useRef(null);
  const slider2 = useRef(null);
  
  // REAL PRODUCT STATE
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastError, setIsToastError] = useState(false); 

  // Subscribe State
  const [subEmail, setSubEmail] = useState('');

  useEffect(() => {
    setNav1(slider1.current);
    setNav2(slider2.current);
    
    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products:", err);
        } finally {
            setLoading(false);
        }
    };
    fetchProducts();

    const timer = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`${product.title || product.Title} added to cart!`);
    setIsToastError(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); 
  };

  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    setToastMessage(`${product.title || product.Title} added to wishlist!`);
    setIsToastError(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if(!subEmail) return;

    try {
      await axios.post('http://localhost:5000/api/subscribe', {
        email: subEmail,
        userName: user ? user.name : 'Guest'
      });
      setToastMessage("Successfully Subscribed!");
      setIsToastError(false);
      setShowToast(true);
      setSubEmail(''); 
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      const msg = err.response?.data?.message || "Subscription failed.";
      setToastMessage(msg);
      setIsToastError(true); 
      setShowToast(true);
      setSubEmail(''); 
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  // --- SLIDER SETTINGS ---
  const mainSliderSettings = { dots: false, infinite: true, speed: 500, slidesToShow: 1, slidesToScroll: 1, arrows: false, fade: true, asNavFor: nav2 };
  
  const navSliderSettings = {
    slidesToShow: 2, slidesToScroll: 1, dots: false, vertical: true, verticalSwiping: true, focusOnSelect: true,
    asNavFor: nav1, arrows: true, prevArrow: <SlickArrowPrev />, nextArrow: <SlickArrowNext />, infinite: true,
    responsive: [{ breakpoint: 991, settings: { vertical: false, slidesToShow: 2 } }]
  };

  // --- UPDATED PRODUCT SLIDER SETTINGS (With Visible Arrows) ---
  const productSliderSettings = {
    dots: true, 
    infinite: true, // Forces scrolling even if items are few
    speed: 500, 
    slidesToShow: 5, 
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <ProductArrowNext />, // Use new Visible Arrow
    prevArrow: <ProductArrowPrev />, // Use new Visible Arrow
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 4 } }, 
        { breakpoint: 992, settings: { slidesToShow: 3 } }, 
        { breakpoint: 767, settings: { slidesToShow: 2 } }, 
        { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <>
      <SuccessToast message={toastMessage} visible={showToast} isError={isToastError} />

      {/* HERO SECTION */}
      <section className="pt-0 poster-section-5">
        <div className="poster-image slider-for custome-arrow classic-arrow-1">
           <Slider {...mainSliderSettings} ref={slider1}>
              <div><img src="/images/flower/poster/1.png" className="img-fluid" alt="" /></div>
              <div><img src="/images/flower/poster/2.png" className="img-fluid" alt="" /></div>
              <div><img src="/images/flower/poster/3.png" className="img-fluid" alt="" /></div>
              <div><img src="/images/flower/poster/4.png" className="img-fluid" alt="" /></div>
           </Slider>
        </div>
        <div className="background-circle"><img src="/images/flower/back-cirlce.png" className="img-fluid" alt="" /></div>
        <div className="flower-image">
            <img src="/images/flower/poster/a1.png" className="flower-1" alt="" />
            <img src="/images/flower/poster/a1.png" className="flower-2" alt="" />
        </div>
        <div className="slider-nav image-show custome-arrow">
            <Slider {...navSliderSettings} ref={slider2}>
                <div><div className="poster-img"><img src="/images/flower/poster/t1.png" className="img-fluid" alt="" /><div className="overlay-color"><p className="theme-color">1</p></div></div></div>
                <div><div className="poster-img"><img src="/images/flower/poster/t2.png" className="img-fluid" alt="" /><div className="overlay-color"><p className="theme-color">2</p></div></div></div>
            </Slider>
        </div>
      </section>

      {/* LATEST BOOKS SECTION */}
      <section className="ratio_asos" style={{ paddingTop: '30px' }}>
        <div className="container p-sm-0" style={{ marginBottom: '30px' }}>
          <div className="row m-0">
            <div className="col-sm-12 p-0">
              <div className="title title-2 text-center" style={{ paddingBottom: '0px', marginBottom: '0px' }}>
                <h2>Latest Books</h2>
                <h5>Our Collection</h5>
              </div>
              <div className="product-wrapper slide-5_1">
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-danger" role="status"></div>
                        <p className="mt-2">Loading books...</p>
                    </div>
                ) : products.length > 0 ? (
                    <div style={{ margin: '0 20px' }}> {/* Add margin for arrows */}
                        <Slider {...productSliderSettings}>
                            {products.map(product => {
                                const prodId = product.id || product.Id;
                                const prodImg = product.img || product.Img;
                                const prodTitle = product.title || product.Title;
                                const prodPrice = product.price || product.Price;
                                const prodOld = product.oldPrice || product.OldPrice;

                                return (
                                    <div key={prodId} className="px-2"> {/* Padding between items */}
                                        <div className="product-box">
                                            <div className="img-wrapper">
                                                <Link to={`/product/${prodId}`}> 
                                                    <img 
                                                        src={`/images/flower/product/${prodImg}`} 
                                                        className="img-fluid" 
                                                        alt={prodTitle}
                                                        style={{ height: '300px', objectFit: 'cover', width:'100%' }}
                                                        onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=No+Image" }}
                                                    />
                                                </Link>
                                                <div className="label-block"></div>
                                                <div className="cart-wrap">
                                                    <ul>
                                                        <li>
                                                            <a href="#" className="addtocart-btn" onClick={(e) => { e.preventDefault(); handleAddToCart(product); }} title="Add to Cart">
                                                                <Icon.ShoppingBag />
                                                            </a>
                                                        </li>
                                                        <li>
                                                            <Link to={`/product/${prodId}`}>
                                                                <Icon.Eye />
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <a href="#" className="wishlist" onClick={(e) => { e.preventDefault(); handleAddToWishlist(product); }} title="Add to Wishlist">
                                                                <Icon.Heart />
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="product-details text-center">
                                                <h3 className="theme-color">
                                                    ₹{prodPrice} 
                                                    {prodOld && <span className="font-light ml-1">₹{prodOld}</span>}
                                                </h3>
                                                <Link to={`/product/${prodId}`} className="font-default">
                                                    <h5>{prodTitle}</h5>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </Slider>
                    </div>
                ) : (
                    <div className="text-center py-5">
                        <h5>No products found</h5>
                    </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFERS SECTION */}
      <section className="banner-style-2 offer-banner">
            <div className="container" style={{ marginBottom: '30px' }}>
                <div className="row">
                    <div className="col"><div className="title title-2 text-center"><h2>Karungini Malalu</h2><h5>Malalu</h5></div></div>
                </div>
                <div className="row gy-4">
                    <div className="col-lg-6 ratio2_1">
                        <div className="collection-banner p-right text-right">
                            <Link to="#" className="banner-img"><img src="/images/flower/product/i1.jpg" className="bg-img" alt="" /></Link>
                            <div className="banner-text">
                                <div className="banner-content"></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="row gy-4">
                            <div className="col-lg-12 ratio_40">
                                <div className="collection-banner p-left banner-title">
                                    <Link to="#" className="banner-img"><img src="/images/flower/product/i2.jpg" className="bg-img" alt="" /></Link>
                                    <div className="banner-text">
                                        <div className="banner-content t-top">
                                            <h3>Rudraksha Malas</h3>
                                            <button className="btn btn-solid-default">Shop Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-6 ratio2_3">
                                <div className="collection-banner p-center text-center">
                                    <Link to="#" className="banner-img"><img src="/images/flower/product/i3.jpg" className="bg-img" alt="" /></Link>
                                </div>
                            </div>
                            <div className="col-sm-6 ratio2_3">
                                <div className="collection-banner p-center text-center">
                                    <Link to="#" className="banner-img"><img src="/images/flower/product/i4.jpg" className="bg-img" alt="" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
      </section>

      {/* SUBSCRIBE SECTION */}
      <section className="subscribe-section section-b-space">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 col-md-6">
                        <div className="subscribe-details">
                            <h2 className="mb-3">Subscribe Our News</h2>
                            <h6>Subscribe and receive our newsletters to follow the news about our Books.</h6>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mt-md-0 mt-3">
                        <div className="subsribe-input">
                            <form onSubmit={handleSubscribe}>
                                <div className="input-group">
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        placeholder="Your Email Address" 
                                        value={subEmail}
                                        onChange={(e) => setSubEmail(e.target.value)}
                                        required
                                    />
                                    <button className="btn btn-solid-default" type="submit" style={{ color: 'black', fontFamily: 'Verdana' }}>
                                        Subscribe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
      </section>
    </>
  );
};

export default Home;