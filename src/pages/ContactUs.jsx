import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icon from 'react-feather';
import axios from 'axios';

// --- SUCCESS TOAST COMPONENT ---
const SuccessToast = ({ message, visible }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      backgroundColor: '#198754',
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
      <Icon.CheckCircle size={22} color="white" />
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

const ContactUs = () => {
  useEffect(() => { document.title = "Contact us"; }, []);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const res = await axios.post('http://localhost:5000/api/contact', {
            fullName: formData.fullName, // Make sure IDs match state keys
            email: formData.email,
            message: formData.message
        });

        if(res.data.success) {
            setToastMessage("Message Sent Successfully!");
            setShowToast(true);
            setFormData({ fullName: '', email: '', message: '' }); // Reset Form
            setTimeout(() => setShowToast(false), 3000);
        }

    } catch (err) {
        console.error(err);
        alert("Failed to send message. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <>
      <SuccessToast message={toastMessage} visible={showToast} />

      <section className="breadcrumb-section section-b-space">
        <ul className="circles">
           <li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li>
        </ul>
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h3>Contact Us</h3>
                    <nav>
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/"><i className="fas fa-home"></i></Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">Contact us</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
            <div className="row g-4">
                {/* --- CONTACT FORM --- */}
                <div className="col-lg-7">
                    <div className="materialContainer">
                        <div className="material-details">
                            <div className="title title1 title-effect mb-1 title-left">
                                <h2>Contact Us</h2>
                            </div>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="row g-4 mt-md-1 mt-2">
                                <div className="col-md-6">
                                    <label htmlFor="fullName" className="form-label">Full Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        id="fullName" 
                                        placeholder="Enter Your Name" 
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input 
                                        type="email" 
                                        className="form-control" 
                                        id="email" 
                                        placeholder="Enter Your Email Address" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="col-12">
                                    <label htmlFor="message" className="form-label">Comment</label>
                                    <textarea 
                                        className="form-control" 
                                        id="message" 
                                        rows="5" 
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <div className="col-auto">
                                    <button className="btn btn-solid-default" type="submit" disabled={loading}>
                                        {loading ? 'Sending...' : 'Submit'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* --- CONTACT INFO --- */}
                <div className="col-lg-5">
                    <div className="contact-details">
                        <div>
                            <h2>Let's get in touch</h2>
                            <h5 className="font-light">We’d love to hear from you!</h5>
                            <div className="contact-box">
                                <div className="contact-icon"><Icon.MapPin /></div>
                                <div className="contact-title">
                                    <h4>Address :</h4>
                                    <p>Sivarama Krishna Kshetram (Ramakoti), BRTS Road, Vijayawada, Andhra Pradesh - 520011</p>
                                </div>
                            </div>
                            <div className="contact-box">
                                <div className="contact-icon"><Icon.Phone /></div>
                                <div className="contact-title">
                                    <h4>Phone Number :</h4>
                                    <p>+91 9246606666</p>
                                </div>
                            </div>
                            <div className="contact-box">
                                <div className="contact-icon"><Icon.Mail /></div>
                                <div className="contact-title">
                                    <h4>Email Address :</h4>
                                    <p>info@bharathigrandhamala.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container-fluid">
            <div className="row gy-4">
                <div className="col-12 p-0">
                    <div className="location-map">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.295717462054!2d80.6276!3d16.5147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzUzLjAiTiA4MMKwMzcnMzkuNCJF!5e0!3m2!1sen!2sin!4v1614749300000!5m2!1sen!2sin" 
                            style={{ border: 0, width: '100%', height: '450px' }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;