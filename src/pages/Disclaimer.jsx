import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const Disclaimer = () => {
  useEffect(() => { document.title = "Disclaimer"; }, []);

  return (
    <>
      <Breadcrumb title="Disclaimer" />

      <section className="masonary-blog-section">
        <div className="container">
            <div className="row g-4">
                <div className="col-lg-9 col-md-8 order-md-1 ratio_square">
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="blog-details">
                                <div className="blog-detail-contain">
                                    <h2 className="card-title">Spiritual & Cultural Content</h2>
                                    <p>
                                        All content, products, and materials provided on this website — including religious books, pooja items, and information — are intended for spiritual and cultural enrichment.
                                        Interpretations and practices may vary based on individual beliefs, customs, and traditions.
                                        We do not claim to provide professional religious, medical, or psychological advice.
                                        Please consult qualified professionals or religious authorities for specific guidance.
                                    </p>
                                </div>
                                <div className="blog-detail-contain">
                                    <h2 className="card-title">Product Descriptions & Usage</h2>
                                    <p>
                                        We strive to ensure that product descriptions and images are accurate, but minor variations may occur.
                                        Bharathi Grandhamala is not responsible for any results or outcomes from the use of our spiritual or pooja items, as these depend on personal faith and rituals.
                                    </p>
                                </div>
                                <div className="blog-detail-contain">
                                    <h2 className="card-title">External Links</h2>
                                    <p>
                                        Our website may contain links to third-party websites for informational purposes.
                                        We do not control or endorse the content of these external sites and are not responsible for their accuracy or policies.
                                    </p>
                                </div>
                                <div className="blog-detail-contain">
                                    <h2 className="card-title">Limitation of Liability</h2>
                                    <p>
                                        Bharathi Grandhamala is not liable for any direct, indirect, incidental, or consequential damages arising from the use of our website 
                                        or products. All purchases and usage are at your own discretion.
                                    </p>
                                </div>
                                <div className="blog-detail-contain">
                                    <h2 className="card-title">Changes to the Disclaimer</h2>
                                    <p>
                                        We reserve the right to update or modify this disclaimer at any time without prior notice.
                                        Please review this page periodically for changes.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4">
                    <div className="left-side">
                        <div className="category-section popular-post mt-4">
                            <div className="popular-title">
                                <h3>Category</h3>
                            </div>
                            <ul>
                                <li className="category-box">
                                    <Link to="/privacy">
                                        <div className="category-product">
                                            <div className="cate-shape">
                                                <i className="fas fa-user-shield text-color"></i>
                                            </div>
                                            <div className="cate-contain">
                                                <h5 className="text-color">Privacy Policy</h5>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li className="category-box">
                                    <Link to="/terms">
                                        <div className="category-product">
                                            <div className="cate-shape">
                                                <i className="fas fa-file-contract text-color"></i>
                                            </div>
                                            <div className="cate-contain">
                                                <h5 className="text-color">Terms & Conditions</h5>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li className="category-box">
                                    <Link to="/refund">
                                        <div className="category-product">
                                            <div className="cate-shape">
                                                <i className="fas fa-undo-alt text-color"></i>
                                            </div>
                                            <div className="cate-contain">
                                                <h5 className="text-color">Return & Refund Policy</h5>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li className="category-box">
                                    <Link to="/shipping">
                                        <div className="category-product">
                                            <div className="cate-shape">
                                                <i className="fas fa-shipping-fast text-color"></i>
                                            </div>
                                            <div className="cate-contain">
                                                <h5 className="text-color">Shipping Policy</h5>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
};

export default Disclaimer;