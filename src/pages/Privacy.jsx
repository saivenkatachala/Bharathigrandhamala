import React, { useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Sidebar from '../components/Sidebar';

const Privacy = () => {
  useEffect(() => { document.title = "Privacy Policy"; }, []);

  return (
    <>
      <Breadcrumb title="Privacy Policy" />
      <section className="masonary-blog-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-9 col-md-8 order-md-1 ratio_square">
              <div className="row g-4">
                <div className="col-12">
                  <div className="blog-details">
                    <div className="blog-detail-contain">
                      <h2>Privacy Policy</h2>
                      <p>At Bharathi Grandhamala, we respect your privacy and are committed to safeguarding your personal information. This Privacy Policy explains how we collect, use, and protect your data when you use our website.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Information We Collect</h2>
                      <p>Name, email address, and contact number<br />
                      Shipping and billing addresses<br />
                      Order details, purchase history, and preferences</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Why We Collect It</h2>
                      <p>To process your orders and deliver products.<br />
                      To provide customer service and order updates.<br />
                      To improve our services and website experience.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Data Security</h2>
                      <p>We follow industry-standard security practices to protect your personal information. All online payments are processed securely through trusted third-party payment gateways. We do not store your complete payment card details.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Sharing of Information</h2>
                      <p>We do not sell, rent, or trade your personal information. Data is shared only with logistics partners and payment service providers strictly for order fulfillment and transaction processing.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Contact</h2>
                      <p>For privacy-related concerns, Email: info@bharathigrandhamala.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;