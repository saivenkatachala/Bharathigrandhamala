import React, { useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Sidebar from '../components/Sidebar';

const Shipping = () => {
  useEffect(() => { document.title = "Shipping Policy"; }, []);

  return (
    <>
      <Breadcrumb title="Shipping Policy" />
      <section className="masonary-blog-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-9 col-md-8 order-md-1 ratio_square">
              <div className="row g-4">
                <div className="col-12">
                  <div className="blog-details">
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Shipping Policy</h2>
                      <h4>At Bharathi Grandhamala, we ensure safe and timely delivery of your orders through reliable courier partners across India.</h4>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Order Processing & Dispatch</h2>
                      <p>Orders are generally processed and dispatched within 2–3 business days after successful payment confirmation.<br />
                      Orders placed on weekends or public holidays will be processed on the next working day.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Delivery Timeline</h2>
                      <p>Standard delivery usually takes 5–7 business days, depending on your location.<br />
                      Delivery timelines may vary for remote or non-metro areas.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Shipping Charges</h2>
                      <p>Shipping charges are calculated automatically at checkout<br />
                      Free shipping is available on orders above ₹499</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Tracking Information</h2>
                      <p>Once your order is dispatched, tracking details will be shared via email or SMS to help you monitor your shipment.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Delivery Delays</h2>
                      <p>While we strive to deliver orders on time, Bharathi Grandhamala is not responsible for delays caused by Courier partner issues, Natural events, strikes, or government restrictions, Incorrect or incomplete delivery addresses provided by the customer.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Customer Responsibility</h2>
                      <p>Please ensure that the shipping address and contact details provided during checkout are accurate to avoid delivery issues.</p>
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

export default Shipping;