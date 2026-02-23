import React, { useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Sidebar from '../components/Sidebar';

const Terms = () => {
  useEffect(() => { document.title = "Terms & Conditions"; }, []);

  return (
    <>
      <Breadcrumb title="Terms & Conditions" />
      <section className="masonary-blog-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-9 col-md-8 order-md-1 ratio_square">
              <div className="row g-4">
                <div className="col-12">
                  <div className="blog-details">
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Terms and conditions:</h2>
                      <p>By accessing this website, you agree to be bound by these terms and conditions:</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Website Usage</h2>
                      <p>This website is intended for personal and non-commercial use only.<br />
                      Unauthorized copying, resale, modification, or misuse of content is strictly prohibited</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Orders & Payments</h2>
                      <p>Orders will be processed only after successful payment.<br />
                      We reserve the right to cancel any suspicious or fraudulent transactions.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Product Information</h2>
                      <p>We make every effort to display accurate product descriptions and images. However, slight variations may occur due to photography, printing, or manufacturing differences.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Limitation of Liability</h2>
                      <p>Bharathi Grandhamala shall not be liable for any direct, indirect, or incidental damages arising from the use of this website or the products purchased through it.</p>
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

export default Terms;