import React, { useEffect } from 'react';
import * as Icon from 'react-feather';
import Breadcrumb from '../components/Breadcrumb';

const Faq = () => {
  useEffect(() => { document.title = "FAQs"; }, []);

  return (
    <>
      <Breadcrumb title="Frequently Asked Questions (FAQs)" />

      <section className="faq-section pt-0">
        <div className="container">
            <div className="row g-lg-5 g-4">
                <div className="col-md-4 zi-1">
                    <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/faq/guides.png" className="img-fluid" alt="" />
                        </div>
                        <h2>Guides</h2>
                        <h5>Guides related to buying products, latest trends, upcoming products.</h5>
                    </div>
                </div>
                <div className="col-md-4 zi-1">
                    <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/faq/faq.png" className="img-fluid" alt="" />
                        </div>
                        <h2>FAQ</h2>
                        <h5>Need some help with your order or got a question that you need answered.</h5>
                    </div>
                </div>
                <div className="col-md-4 zi-1">
                    <div className="faq-contain">
                        <div className="faq-image">
                            <img src="/images/inner-page/faq/community.png" className="img-fluid" alt="" />
                        </div>
                        <h2>Community</h2>
                        <h5>Join our large community who will help you in any query.</h5>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="faq-details section-b-space">
        <div className="container">
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="faq-link-box">
                        <ul>
                            <li><a href="#1"><h4>1.</h4><h5>How do I place an order?</h5></a></li>
                            <li><a href="#2"><h4>2.</h4><h5>Do you sell only books?</h5></a></li>
                            <li><a href="#3"><h4>3.</h4><h5>Are all your books in Telugu?</h5></a></li>
                            <li><a href="#4"><h4>4.</h4><h5>What payment methods do you accept?</h5></a></li>
                            <li><a href="#5"><h4>5.</h4><h5>Is Cash on Delivery (COD) available?</h5></a></li>
                            <li><a href="#6"><h4>6.</h4><h5>How long will it take to receive my order?</h5></a></li>
                            <li><a href="#7"><h4>7.</h4><h5>Do you ship internationally?</h5></a></li>
                            <li><a href="#8"><h4>8.</h4><h5>Can I return or exchange a product?</h5></a></li>
                            <li><a href="#9"><h4>9.</h4><h5>How do I cancel an order?</h5></a></li>
                            <li><a href="#10"><h4>10.</h4><h5>How can I track my order?</h5></a></li>
                            <li><a href="#11"><h4>11.</h4><h5>What if I need help?</h5></a></li>
                            <li><a href="#12"><h4>12.</h4><h5>Do you accept bulk or temple orders?</h5></a></li>
                            <li><a href="#13"><h4>13.</h4><h5>Do you offer spiritual guidance?</h5></a></li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-7 col-md-8">
                    <div className="faq-heading" id="1">
                        <Icon.HelpCircle className="theme-color" />
                        <div className="faq-option">
                            <h3>How do I place an order?</h3>
                            <h6 className="font-light">Simply browse our products, add your favorite items to the cart, and proceed to checkout. Enter your delivery details, choose a payment method, and confirm your order.</h6>
                        </div>
                    </div>
                    <div className="faq-heading" id="2">
                        <Icon.HelpCircle className="theme-color" />
                        <div className="faq-option">
                            <h3>Do you sell only books?</h3>
                            <h6 className="font-light">No, we also offer pooja samagri, devotional accessories, spiritual decor, and other traditional items.</h6>
                        </div>
                    </div>
                    {/* Add remaining FAQs similarly matching ID 3 to 13 from aspx source */}
                    <div className="faq-heading" id="3">
                        <Icon.HelpCircle className="theme-color" />
                        <div className="faq-option">
                            <h3>Are all your books in Telugu?</h3>
                            <h6 className="font-light">The majority of our books are in Telugu, but we may offer select items in Sanskrit or other Indian languages depending on availability.</h6>
                        </div>
                    </div>
                    {/* ... Continue for other IDs ... */}
                    <div className="faq-heading" id="13">
                        <Icon.HelpCircle className="theme-color" />
                        <div className="faq-option">
                            <h3>Do you offer spiritual guidance or consultations?</h3>
                            <h6 className="font-light">While we do not provide formal spiritual consultations, our team can guide you to the right books or items based on your devotional needs.</h6>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default Faq;