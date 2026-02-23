import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext';

// --- SUCCESS TOAST COMPONENT ---
const SuccessToast = ({ message, visible }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '20px', right: '20px', backgroundColor: '#198754', color: '#fff',
      padding: '15px 25px', borderRadius: '5px', zIndex: 99999, display: 'flex', alignItems: 'center', gap: '12px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)', animation: 'fadeIn 0.5s ease-in-out'
    }}>
      <Icon.CheckCircle size={22} color="white" />
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useShop();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Fetch Product Data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
        document.title = res.data.Title + " | Bharathi Grandhamala";
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    // Add product multiple times based on quantity
    for(let i=0; i<quantity; i++) {
        addToCart(product);
    }
    setToastMessage(`${product.Title} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleWishlist = () => {
    addToWishlist(product);
    setToastMessage("Added to Wishlist!");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (loading) return <div className="text-center py-5"><h2>Loading...</h2></div>;
  if (!product) return <div className="text-center py-5"><h2>Product not found</h2></div>;

  return (
    <>
      <SuccessToast message={toastMessage} visible={showToast} />

      {/* Breadcrumb */}
      {/* <section className="breadcrumb-section section-b-space">
        <ul className="circles"><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li></ul>
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h3>{product.Title}</h3>
                    <nav>
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link to="/"><i className="fas fa-home"></i></Link></li>
                            <li className="breadcrumb-item"><Link to="/">Shop</Link></li>
                            <li className="breadcrumb-item active">{product.Title}</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
      </section> */}

      {/* Product Details Section */}
      <section className="section-b-space">
        <div className="container">
            <div className="row g-4">
                
                {/* LEFT COLUMN: IMAGE */}
                <div className="col-lg-6">
                    <div className="product-image-slider p-4 border rounded-3 text-center bg-white shadow-sm">
                        <img 
                            src={`/images/flower/product/${product.Img}`} 
                            alt={product.Title} 
                            className="img-fluid" 
                            style={{ maxHeight: '500px', objectFit: 'contain' }} 
                        />
                    </div>
                </div>

                {/* RIGHT COLUMN: DETAILS */}
                <div className="col-lg-6">
                    <div className="product-details-box">
                        <h2 className="mb-3">{product.Title}</h2>
                        <div className="product-price mb-3">
                            <h3 className="theme-color">
                                ₹{product.Price} 
                                {product.OldPrice && <del className="text-muted ms-2 fs-5">₹{product.OldPrice}</del>}
                                <span className="text-success ms-3 fs-6">In Stock</span>
                            </h3>
                        </div>

                        <div className="product-description border-top border-bottom py-3 mb-4">
                            <h5 className="fw-bold">Description:</h5>
                            <p style={{ lineHeight: '1.8', color: '#777' }}>
                                This is a premium spiritual book available exclusively at Bharathi Grandhamala. 
                                It provides deep insights and is printed on high-quality paper. 
                                Perfect for your daily devotional reading or as a gift for loved ones.
                            </p>
                        </div>

                        <div className="product-actions">
                            
                            {/* UPDATED: Smaller & Cleaner Quantity Selector */}
                            <div className="d-flex align-items-center mb-4">
                                <h6 className="me-3 mb-0 fw-bold">Quantity:</h6>
                                <div className="input-group input-group-sm" style={{ maxWidth: '110px' }}>
                                    <button 
                                        className="btn btn-outline-secondary" 
                                        type="button" 
                                        onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}
                                    >
                                        -
                                    </button>
                                    <input 
                                        type="text" 
                                        className="form-control text-center" 
                                        value={quantity} 
                                        readOnly 
                                        style={{ backgroundColor: '#fff' }}
                                    />
                                    <button 
                                        className="btn btn-outline-secondary" 
                                        type="button" 
                                        onClick={() => setQuantity(q => q + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="d-flex gap-3">
                                <button className="btn btn-solid-default btn-lg" onClick={handleAddToCart}>
                                    <Icon.ShoppingBag className="me-2" size={20}/> Add to Cart
                                </button>
                                <button className="btn btn-outline-danger btn-lg" onClick={handleWishlist}>
                                    <Icon.Heart className="me-2" size={20}/> Wishlist
                                </button>
                            </div>
                        </div>

                        {/* Extra Info */}
                        {/* <div className="mt-4 pt-3 border-top">
                            <ul className="list-unstyled text-muted" style={{ fontSize: '0.95rem' }}>
                                <li className="mb-2"><strong>Category:</strong> {product.Category || 'Devotional'}</li>
                                <li className="mb-2"><strong>Shipping:</strong> Free shipping on orders over ₹500</li>
                                <li className="mb-2"><strong>Payment:</strong> Secure Transaction</li>
                            </ul>
                        </div> */}

                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;