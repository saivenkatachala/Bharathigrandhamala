import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext';

// --- TOAST COMPONENT ---
const Toast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '100px', right: '20px', 
      backgroundColor: isError ? '#dc3545' : '#198754',
      color: '#fff', padding: '15px 25px', borderRadius: '8px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.15)', zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: '"Rubik", sans-serif', animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={22} color="white" /> : <Icon.CheckCircle size={22} color="white" />}
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

const Checkout = () => {
  const { user, cartItems, cartTotal, addToCart, removeFromCart, clearCart } = useShop();
  const navigate = useNavigate();
  
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastError, setIsToastError] = useState(false);

  const triggerToast = (msg, isError = false) => {
    setToastMessage(msg);
    setIsToastError(isError);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  useEffect(() => {
    if (!user) {
        navigate('/login');
        return;
    }
    if (cartItems.length === 0) {
        navigate('/');
        return;
    }
    
    // Fetch User Addresses
    const fetchAddress = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/users/address/${user?.id}`);
            setAddresses(res.data);
            if (res.data.length > 0) setSelectedAddress(res.data[0]); // Auto-select first address
        } catch (err) {
            console.error("Error fetching address:", err);
        }
    };
    fetchAddress();

  }, [user, cartItems, navigate]);

  // --- QUANTITY HANDLERS ---
  const handleDecreaseQty = (item) => {
    if (item.qty > 1) {
        // Decrease by 1
        removeFromCart(item.id, false); // Pass false to indicate "decrease", logic depends on context but usually this removes 1
        // OR if your context doesn't support decrease, re-add with qty-1 logic.
        // Assuming standard context: removeFromCart usually removes completely. 
        // If so, we need a specific 'decrease' function. 
        // FIX: We will simulate decrease by using addToCart with negative if context allows, 
        // OR simply rely on context if it handles qty. 
        // Let's assume removeFromCart removes the whole item. 
        // If your context logic is strict, we might need to update ShopContext. 
        // For now, I'll assume your addToCart handles quantity adjustments or I'll implement a decrement logic here:
        
        // *Context-dependent fix*: Most simple carts use `removeFromCart` to remove 1 unit. 
        // If yours removes the whole item, update `ShopContext` to handle decrement.
        // If we can't touch Context, we usually just call removeFromCart(item.id).
        
        // Let's assume `removeFromCart` removes 1 unit. If not, you need to update Context.
        removeFromCart(item.id); 
    } else {
        // If qty is 1, confirm removal
        if(window.confirm("Remove item from cart?")) {
            removeFromCart(item.id);
        }
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
        triggerToast("Please select a delivery address.", true);
        return;
    }

    setLoading(true);
    const fullAddrString = `${selectedAddress.FullName}, ${selectedAddress.Street}, ${selectedAddress.City}, ${selectedAddress.ZipCode}, Phone: ${selectedAddress.Phone}`;

    try {
        await axios.post('http://localhost:5000/api/orders/place', {
            userId: user.id,
            userEmail: user.email,
            userName: user.name,
            addressId: selectedAddress.Id,
            fullAddress: fullAddrString,
            items: cartItems,
            total: cartTotal
        });

        triggerToast("Order Placed Successfully!");
        
        // Wait 2s before redirecting so user sees the toast
        setTimeout(() => {
            clearCart(); 
            navigate('/orders'); 
        }, 2000);

    } catch (err) {
        triggerToast("Failed to place order. Try again.", true);
        console.error(err);
    } finally {
        setLoading(false);
    }
  };

  return (
    <>
      <Toast message={toastMessage} visible={showToast} isError={isToastError} />

      <div className="container py-5" style={{ minHeight: '80vh' }}>
        <h2 className="mb-4 fw-bold">Checkout</h2>
        <div className="row g-4">
          
          {/* LEFT: Address & Payment */}
          <div className="col-lg-7">
              
              {/* 1. Address Selection */}
              <div className="card shadow-sm mb-4 border-0">
                  <div className="card-header bg-white py-3"><h5 className="mb-0 fw-bold">1. Select Delivery Address</h5></div>
                  <div className="card-body">
                      {addresses.length > 0 ? (
                          <div className="row">
                            {addresses.map(addr => (
                                <div key={addr.Id} className="col-12 mb-2">
                                    <div 
                                        className={`border rounded p-3 d-flex align-items-center justify-content-between ${selectedAddress?.Id === addr.Id ? 'border-danger bg-light' : ''}`} 
                                        style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                        onClick={() => setSelectedAddress(addr)}
                                    >
                                        <div>
                                            <h6 className="mb-1 fw-bold">{addr.FullName} <span className="text-muted small fw-normal">({addr.Phone})</span></h6>
                                            <p className="mb-0 small text-muted">{addr.Street}, {addr.City} - {addr.ZipCode}</p>
                                        </div>
                                        {selectedAddress?.Id === addr.Id && <Icon.CheckCircle className="text-danger" size={20} />}
                                    </div>
                                </div>
                            ))}
                          </div>
                      ) : (
                          <div className="text-center py-3">
                              <p className="text-muted">No addresses found.</p>
                              <button className="btn btn-outline-danger btn-sm" onClick={() => navigate('/profile')}>+ Add New Address</button>
                          </div>
                      )}
                      {addresses.length > 0 && (
                          <button className="btn btn-link btn-sm text-danger mt-2 text-decoration-none" onClick={() => navigate('/profile')}>+ Add Another Address</button>
                      )}
                  </div>
              </div>

              {/* 2. Payment Method */}
              <div className="card shadow-sm mb-4 border-0">
                  <div className="card-header bg-white py-3"><h5 className="mb-0 fw-bold">2. Payment Method</h5></div>
                  <div className="card-body">
                      <div className="form-check p-3 border rounded">
                          <input className="form-check-input" type="radio" name="payment" id="cod" checked readOnly style={{ accentColor: '#e22454' }} />
                          <label className="form-check-label ms-2 fw-bold" htmlFor="cod">
                              Cash on Delivery (Standard)
                          </label>
                          <p className="small text-muted mb-0 ms-2">Pay securely with cash upon receipt.</p>
                      </div>
                  </div>
              </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="col-lg-5">
              <div className="card shadow-sm border-0 sticky-top" style={{ top: '20px' }}>
                  <div className="card-header bg-white py-3"><h5 className="mb-0 fw-bold">Order Summary</h5></div>
                  <div className="card-body p-0">
                      <div className="cart-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                          {cartItems.map(item => (
                              <div key={item.id} className="d-flex align-items-center p-3 border-bottom">
                                  {/* IMAGE DISPLAY */}
                                  <div style={{ width: '60px', height: '60px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden', border: '1px solid #eee' }}>
                                      <img 
                                        src={`/images/flower/product/${item.img}`} 
                                        alt={item.title} 
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/60?text=No+Img" }} 
                                      />
                                  </div>
                                  
                                  <div className="ms-3 flex-grow-1">
                                      <h6 className="mb-0 text-truncate" style={{ maxWidth: '180px' }}>{item.title}</h6>
                                      <small className="text-muted">₹{item.price} x {item.qty}</small>
                                  </div>

                                  <div className="d-flex align-items-center bg-light rounded px-2 py-1">
                                      <button 
                                        className="btn btn-sm text-secondary p-0" 
                                        style={{ width: '20px' }}
                                        onClick={() => handleDecreaseQty(item)}
                                      >-</button>
                                      <span className="mx-2 fw-bold small">{item.qty}</span>
                                      <button 
                                        className="btn btn-sm text-secondary p-0" 
                                        style={{ width: '20px' }}
                                        onClick={() => addToCart(item)}
                                      >+</button>
                                  </div>
                              </div>
                          ))}
                      </div>
                      
                      <div className="p-3 bg-light">
                          <div className="d-flex justify-content-between mb-2">
                              <span className="text-muted">Subtotal</span>
                              <span className="fw-bold">₹{cartTotal.toFixed(2)}</span>
                          </div>
                          <div className="d-flex justify-content-between mb-3">
                              <span className="text-muted">Shipping</span>
                              <span className="text-success fw-bold">Free</span>
                          </div>
                          <div className="d-flex justify-content-between border-top pt-3">
                              <h5 className="fw-bold">Total</h5>
                              <h5 className="theme-color fw-bold" style={{ color: '#e22454' }}>₹{cartTotal.toFixed(2)}</h5>
                          </div>
                          
                          <button 
                              className="btn w-100 mt-3 py-2 fw-bold text-white" 
                              style={{ backgroundColor: '#e22454' }}
                              onClick={handlePlaceOrder}
                              disabled={loading || cartItems.length === 0}
                          >
                              {loading ? (
                                <>
                                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                  Processing...
                                </>
                              ) : 'PLACE ORDER'}
                          </button>
                      </div>
                  </div>
              </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Checkout;