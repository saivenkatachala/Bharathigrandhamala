import React, { useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';

const Sainikpuri = () => {
  useEffect(() => { document.title = "Sainikpuri Branch"; }, []);

  return (
    <>
      <Breadcrumb title="Sainikpuri Branch" />
      <section className="faq-section pt-0">
        <div className="container">
            <div className="row g-lg-5 g-4">
                <div className="col-md-4 zi-1">
                   <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/address.png" className="img-fluid" alt="" />
                        </div>
                        <h2>Address</h2>
                        <h5>Vijaya Ganapati Temple, High Tension Road, Sainikpuri, Hyderabad, Telangana, 500056</h5>
                    </div>
                </div>
                <div className="col-md-4 zi-1">
                    <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/phone.png" className="img-fluid" alt="" />
                        </div>
                        <h2>Phone Number</h2>
                        <h5>+91 9246606666</h5>
                    </div>
                </div>
                <div className="col-md-4 zi-1">
                    <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/mail.png" className="img-fluid" alt="" />
                        </div>
                        <h2>Email Address</h2>
                        <h5>info@bharathigrandhamala.com</h5>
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
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2148109994173!2d78.53980427516747!3d17.497256283408802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b14c37d2883%3A0xed6a5c1dfd56c467!2sSainikpuri%20Sringeri%20Shankar%20Matt%20Sri%20Vijaya%20Ganapathi%20Devalayam!5e0!3m2!1sen!2sin!4v1765608416529!5m2!1sen!2sin" 
                          width="600" 
                          height="450" 
                          style={{ border: 0 }}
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

export default Sainikpuri;