import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import * as Icon from 'react-feather';
import axios from 'axios';
import { useShop } from '../context/ShopContext';

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// --- CUSTOM ARROWS ---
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

// --- TOAST NOTIFICATION ---
const SuccessToast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754', // Red for duplicate/error, Green for success
      color: '#fff',
      padding: '15px 25px',
      borderRadius: '5px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontFamily: '"Rubik", sans-serif',
      animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={22} color="white" /> : <Icon.CheckCircle size={22} color="white" />}
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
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
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastError, setIsToastError] = useState(false); 

  // Subscribe State
  const [subEmail, setSubEmail] = useState('');

  useEffect(() => {
    setNav1(slider1.current);
    setNav2(slider2.current);
    
    // FIX: Force a resize event after a short delay to make the Right Slider appear on reload
    const timer = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // --- HANDLERS ---
  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`${product.title} added to cart successfully!`);
    setIsToastError(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); 
  };

  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    setToastMessage(`${product.title} added to wishlist!`);
    setIsToastError(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // --- SUBSCRIBE HANDLER (UPDATED: Clears input always) ---
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if(!subEmail) return;

    try {
      await axios.post('http://localhost:5000/api/subscribe', {
        email: subEmail,
        userName: user ? user.name : 'Guest'
      });
      
      setToastMessage("Successfully Subscribed to Newsletter!");
      setIsToastError(false);
      setShowToast(true);
      setSubEmail(''); // Clear input on success
      setTimeout(() => setShowToast(false), 3000);

    } catch (err) {
      // Catch duplicate email or server error
      const msg = err.response?.data?.message || "Subscription failed. Please try again.";
      setToastMessage(msg);
      setIsToastError(true); // Red Warning Toast
      setShowToast(true);
      setSubEmail(''); // Clear input even on error/duplicate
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

  const productSliderSettings = {
    dots: true, 
    infinite: true, 
    speed: 500, 
    slidesToShow: 5, 
    slidesToScroll: 1,
    arrows: true, 
    responsive: [{ breakpoint: 1200, settings: { slidesToShow: 4 } }, { breakpoint: 992, settings: { slidesToShow: 3 } }, { breakpoint: 767, settings: { slidesToShow: 2 } }, { breakpoint: 480, settings: { slidesToShow: 1 } }]
  };

  // const brandSliderSettings = {
  //     dots: false, infinite: true, speed: 500, slidesToShow: 6, slidesToScroll: 1, arrows: false, autoplay: true, autoplaySpeed: 3000,
  //     responsive: [{ breakpoint: 1200, settings: { slidesToShow: 5 } }, { breakpoint: 992, settings: { slidesToShow: 4 } }, { breakpoint: 576, settings: { slidesToShow: 2 } }]
  // };

  // --- PRODUCT DATA ---
  const products = [
      { id: 1, img: "b1.jpg", title: "108 Vishnava Divya Shektralu", price: 400.00, old: "500.00" },
      { id: 2, img: "b2.jpg", title: "33 Vratamulu", price: 150.00, old: "200.00" },
      { id: 3, img: "b3.jpg", title: "Aarya Chankya", price: 300.00, old: "450.00" },
      { id: 4, img: "b4.jpg", title: "5000 Vemana Padyalu", price: 600.00, old: "652.00" },
      { id: 5, img: "b5.jpg", title: "120 Devatala Nnitya Prardana", price: 60.00, old: "72.00" },
      { id: 6, img: "b6.jpg", title: "Aditya Hrudyam Suryaradna", price: 250.00, old: "280.00" },
      { id: 7, img: "b7.jpg", title: "Antararda Ramayanam", price: 150.00, old: "162.00" },
  ];

  return (
    <>
      <SuccessToast message={toastMessage} visible={showToast} isError={isToastError} />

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
        {/* <div className="left-side-contain">
            <div className="banner-left mb-0">
                <h4>Sale <span className="theme-color">35% Off</span></h4>
                <h1>New Fresh <span>Books</span></h1>
                <p>BUY ONE GET ONE <span className="theme-color">FREE</span></p>
                <h2>₹79.00 <span className="theme-color"><del>₹65.00</del></span></h2>
                <p className="poster-details">Bharathi Grandhamala</p>
            </div>
        </div> */}
      </section>

      <section className="ratio_asos" style={{ paddingTop: '30px' }}>
        <div className="container p-sm-0" style={{ marginBottom: '30px' }}>
          <div className="row m-0">
            <div className="col-sm-12 p-0">
              <div className="title title-2 text-center" style={{ paddingBottom: '0px', marginBottom: '0px' }}>
                <h2>Latest Books</h2>
                <h5>Our Collection</h5>
              </div>
              <div className="product-wrapper slide-5_1">
                <Slider {...productSliderSettings}>
                    {products.map(product => (
                        <div key={product.id}>
                            <div className="product-box">
                                <div className="img-wrapper">
                                    <Link to={`/product/${product.id || product.Id}`}> 
                                         <img src={`/images/flower/product/${product.img || product.Img}`} className="img-fluid" alt={product.title} />
                                    </Link>
                                    <div className="label-block"></div>
                                    <div className="cart-wrap">
                                        <ul>
                                            <li>
                                                <a href="javascript:void(0)" className="addtocart-btn" onClick={() => handleAddToCart(product)} title="Add to Cart">
                                                    <Icon.ShoppingBag />
                                                </a>
                                            </li>
                                            <li><a href="javascript:void(0)"><Icon.Eye /></a></li>
                                            <li>
                                                <a href="javascript:void(0)" className="wishlist" onClick={() => handleAddToWishlist(product)} title="Add to Wishlist">
                                                    <Icon.Heart />
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-details text-center">
                                    <h3 className="theme-color">₹{product.price} <span className="font-light ml-1">₹{product.old}</span></h3>
                                    <Link to={`/product/${product.id || product.Id}`} className="font-default">
                                             <h5>{product.title}</h5>
                                    </Link>
                                    {/* <ul className="rating">
                                        {[...Array(5)].map((e, i) => <li key={i}><i className="fas fa-star theme-color"></i></li>)}
                                    </ul> */}
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OFFERS SECTION --- */}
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
                                <div className="banner-content">
                                    {/* <span className="span-top">New <span className="theme-color">Collections</span></span>
                                    <h2>Karungini Malas from <span className="theme-color">₹500</span></h2>
                                    <button className="btn btn-solid-default">Shop Now</button> */}
                                </div>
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
                                            {/* <h3>New Rudraksha from <span className="theme-color">₹300</span></h3> */}
                                            <h3>Rudraksha Malas</h3>
                                            
                                            <button className="btn btn-solid-default">Shop Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-6 ratio2_3">
                                <div className="collection-banner p-center text-center">
                                    <Link to="#" className="banner-img"><img src="/images/flower/product/i3.jpg" className="bg-img" alt="" /></Link>
                                    <Link to="#" className="contain-banner">
                                        {/* <div className="banner-content with-bg with-white"><h3 className="mb-1">Rudraksha</h3></div> */}
                                    </Link>
                                </div>
                            </div>
                            <div className="col-sm-6 ratio2_3">
                                <div className="collection-banner p-center text-center">
                                    <Link to="#" className="banner-img"><img src="/images/flower/product/i4.jpg" className="bg-img" alt="" /></Link>
                                    <Link to="#" className="contain-banner">
                                        {/* <div className="banner-content with-bg with-white"><h3 className="mb-1">White Metal Karungali</h3></div> */}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
      </section>

      {/* --- SUBSCRIBE SECTION --- */}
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

      {/* <section className="section-b-space">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="brand-slider">
                            <Slider {...brandSliderSettings}>
                                <div><div className="brand-image"><img src="/images/brand/1.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/2.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/3.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/4.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/5.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/6.png" className="img-fluid" alt="" /></div></div>
                                <div><div className="brand-image"><img src="/images/brand/4.png" className="img-fluid" alt="" /></div></div>
                            </Slider>
                        </div>
                    </div>
                </div>
            </div>
      </section> */}
    </>
  );
};

export default Home;