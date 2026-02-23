import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import axios from 'axios'; 
import * as Icon from 'react-feather'; 
import { useShop } from '../context/ShopContext'; 

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// --- SUCCESS TOAST COMPONENT ---
const SuccessToast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754', // Red for error, Green for success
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

const AboutUs = () => {
  useEffect(() => {
    document.title = "About us";
  }, []);

  const navigate = useNavigate();

  const { user } = useShop();
  const [subEmail, setSubEmail] = useState('');

  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastError, setIsToastError] = useState(false);

  // --- SUBSCRIBE HANDLER (UPDATED: Clears input always) ---
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if(!subEmail) return;

    try {
        await axios.post('http://localhost:5000/api/subscribe', {
            email: subEmail,
            userName: user ? user.name : 'Guest'
        });

        setToastMessage("Thank you! You have successfully subscribed to our newsletter.");
        setIsToastError(false);
        setShowToast(true);
        setSubEmail(''); // Clear input on success
        setTimeout(() => setShowToast(false), 3000);

    } catch (err) {
        // Show specific backend message
        const msg = err.response?.data?.message || "Subscription failed.";
        setToastMessage(msg);
        setIsToastError(true);
        setShowToast(true);
        setSubEmail(''); // Clear input even on error/duplicate
        setTimeout(() => setShowToast(false), 3000);
    }
  };

  const testimonialSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1,
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 3 } },
        { breakpoint: 991, settings: { slidesToShow: 2 } },
        { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <>
      <SuccessToast message={toastMessage} visible={showToast} isError={isToastError} />

      <section className="breadcrumb-section section-b-space">
        <ul className="circles">
            <li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li>
        </ul>
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h3>About Us</h3>
                    <nav>
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/"><i className="fas fa-home"></i></Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">About Us</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
      </section>

      <section className="overflow-hidden">
        <div className="container">
            <div className="row g-5">
                <div className="col-xl-5 offset-xl-1">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <img src="/images/inner-page/review-image/6.jpg" className="img-fluid rounded-3 about-image" alt="" />
                        </div>
                        <div className="col-md-6">
                            <img src="/images/inner-page/review-image/7.jpg" className="img-fluid rounded-3 about-image" alt="" />
                        </div>
                        <div className="col-12 ratio_40">
                            <div>
                                <img src="/images/inner-page/review-image/8.jpg" className="img-fluid rounded-3 team-image bg-img" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-5">
                    <div className="about-details">
                        <div>
                            <h2>WHO WE ARE</h2>
                            <h3>The Online Destination for Spiritual Essentials</h3>
                            <p>
                                Bharathi Grandhamala is a humble effort to bring the richness of Indian tradition, devotion, and spiritual wisdom to every household.
                                Rooted in the sacred city of Vijayawada, we are devoted to curating and delivering authentic spiritual books, pooja essentials, and traditional items that nurture your soul and uplift your daily rituals.
                            </p>
                            <p>
                                We believe that spirituality should be accessible, authentic, and meaningful. 
                                Whether you are searching for rare Telugu devotional books, pooja items like Rudraksha malas and brass diyas, or simple guidance to enrich your spiritual path — we are here to serve with devotion and care.
                            </p>
                            <button 
                                type="button" 
                                className="btn btn-solid-default"
                                onClick={() => navigate('/shop')} 
                            >
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="testimonial-section section-b-space">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <div className="title title1 text-center">
                        <h2>Testimonial</h2>
                        <p>Our Book Shop brings the essence of Indian tradition and devotion to your home. Based in Vijayawada, we offer authentic spiritual books, pooja essentials, and traditional items to enrich your daily rituals.</p>
                    </div>
                </div>
            </div>
            <div className="testimonial-slider product-wrapper slide-3-1 slick-lg-space">
                 <Slider {...testimonialSettings}>
                    <div>
                        <div className="testimonial-contain">
                            <div className="textimonial-image">
                                <img src="/images/inner-page/review-image/1.jpg" className="img-fluid" alt="" />
                            </div>
                            <div className="testimonial-details">
                                <ul className="rating">
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                </ul>
                                <h5 className="details-images">
                                    <i className="fas fa-quote-left"></i>
                                    Our Book Shop brings the essence of Indian tradition and devotion to your home. Based in Vijayawada, we offer authentic spiritual books, pooja essentials, and traditional items to enrich your daily rituals.
                                    <i className="fas fa-quote-right"></i>
                                </h5>
                                <h5><strong>Ganduri</strong> Mahesh</h5>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="testimonial-contain">
                             <div className="textimonial-image">
                                <img src="/images/inner-page/review-image/2.jpg" className="img-fluid" alt="" />
                            </div>
                            <div className="testimonial-details">
                                <ul className="rating">
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                </ul>
                                <h5 className="details-images">
                                    <i className="fas fa-quote-left"></i>
                                    Our Book Shop brings the essence of Indian tradition and devotion to your home. Based in Vijayawada, we offer authentic spiritual books, pooja essentials, and traditional items to enrich your daily rituals.
                                    <i className="fas fa-quote-right"></i>
                                </h5>
                                <h5><strong>Ganduri</strong> Mahesh</h5>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="testimonial-contain">
                            <div className="textimonial-image">
                                <img src="/images/inner-page/review-image/1.jpg" className="img-fluid" alt="" />
                            </div>
                            <div className="testimonial-details">
                                <ul className="rating">
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star theme-color"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                    <li><i className="fas fa-star"></i></li>
                                </ul>
                                <h5 className="details-images">
                                    <i className="fas fa-quote-left"></i>
                                    Our Book Shop brings the essence of Indian tradition and devotion to your home. Based in Vijayawada, we offer authentic spiritual books, pooja essentials, and traditional items to enrich your daily rituals.
                                    <i className="fas fa-quote-right"></i>
                                </h5>
                                <h5><strong>Ganduri</strong> Mahesh</h5>
                            </div>
                        </div>
                    </div>
                 </Slider>
            </div>
        </div>
      </section>

      <section className="subscribe-section section-b-space">
        <div className="container">
            <div className="row">
                <div className="col-lg-8 col-md-6">
                    <div className="subscribe-details">
                        <h2 className="mb-3">Subscribe Our News</h2>
                        <h6 className="font-light">Subscribe and receive our newsletters to follow the news about our Books.</h6>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 mt-md-0 mt-3">
                    <div className="subsribe-input">
                        <form onSubmit={handleSubscribe}>
                            <div className="input-group">
                                <input 
                                    type="email" 
                                    className="form-control subscribe-input" 
                                    placeholder="Your Email Address" 
                                    value={subEmail}
                                    onChange={(e) => setSubEmail(e.target.value)}
                                    required
                                />
                                <button className="btn btn-solid-default" type="submit">Subscribe</button>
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

export default AboutUs;