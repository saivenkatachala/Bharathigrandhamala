import React, { useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Sidebar from '../components/Sidebar';

const Refund = () => {
  useEffect(() => { document.title = "Return & Refund Policy"; }, []);

  return (
    <>
      <Breadcrumb title="Return & Refund Policy" />
      <section className="masonary-blog-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-9 col-md-8 order-md-1 ratio_square">
              <div className="row g-4">
                <div className="col-12">
                  <div className="blog-details">
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Eligibility for Returns</h2>
                      <p>Returns are accepted only if the product received is damaged, defective, or incorrect. To be eligible for a return, customers must inform us within 3 days of delivery. Requests made after this period will not be considered.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Return Approval Process</h2>
                      <p>All return requests are subject to verification. Customers may be asked to share clear images or videos of the product to help us assess the issue. Once approved, further return instructions will be communicated via email.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Refund Policy</h2>
                      <p>After the returned product is received and inspected, the refund will be processed to the original mode of payment used during purchase. The refund process may take 7–10 business days, depending on banking and payment gateway timelines.</p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">Conditions for Return & Refund</h2>
                      <p>
                        Products must be unused, unopened, and in their original packaging.<br />
                        Invoice or proof of purchase must be provided.<br />
                        Items damaged due to misuse or mishandling are not eligible.<br />
                        Digital products, eBooks, and downloadable content are strictly non-returnable and non-refundable.
                      </p>
                    </div>
                    <div className="blog-detail-contain">
                      <h2 className="card-title">How to Initiate a Return</h2>
                      <p>
                        To initiate a return request, please email info@bharathigrandhamala.com<br />
                        Your Order ID<br />
                        A brief description of the issue<br />
                        Supporting images or videos of the product
                      </p>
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

export default Refund;