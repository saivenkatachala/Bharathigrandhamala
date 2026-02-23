import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icon from 'react-feather';
import Breadcrumb from '../components/Breadcrumb';
import { useShop } from '../context/ShopContext';

// --- TOAST NOTIFICATION (Matches Admin & Product Pages) ---
const Toast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '100px', right: '20px', 
      backgroundColor: isError ? '#dc3545' : '#198754',
      color: '#fff', padding: '12px 25px', borderRadius: '8px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.15)', zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: '"Rubik", sans-serif', animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={20} color="white" /> : <Icon.CheckCircle size={20} color="white" />}
      <span style={{ fontSize: '14px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

const Cart = () => {
  useEffect(() => { document.title = "Your Cart | Bharathi Grandhamala"; }, []);

  // Use Global State
  const { cartItems, updateQty, removeFromCart, clearCart, cartTotal } = useShop();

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

  // --- LOGIC HANDLERS ---

  const handleIncrement = (item) => {
    // We pass the NEW quantity (Current + 1)
    updateQty(item.id, item.qty + 1);
  };

  const handleDecrement = (item) => {
    if (item.qty > 1) {
        // We pass the NEW quantity (Current - 1)
        updateQty(item.id, item.qty - 1);
    } else {
        // If qty is 1, ask before removing
        if(window.confirm("Remove this item from cart?")) {
            handleRemove(item.id);
        }
    }
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    triggerToast("Item removed successfully", true);
  };

  const handleClearCart = () => {
    if(window.confirm("Are you sure you want to clear your cart?")) {
        clearCart();
        triggerToast("Cart cleared", true);
    }
  };

  return (
    <>
      <Toast message={toastMessage} visible={showToast} isError={isToastError} />
      <Breadcrumb title="Cart" />
      
      <section className="cart-section section-b-space bg-light">
        <div className="container" style={{ minHeight: '80vh' }}>
          
          {cartItems.length > 0 ? (
            <div className="row">
              
              {/* CART TABLE */}
              <div className="col-sm-12 table-responsive mt-4">
                <table className="table cart-table bg-white shadow-sm rounded-3 overflow-hidden align-middle">
                  <thead className="table-light">
                    <tr className="table-head">
                      <th scope="col">Image</th>
                      <th scope="col">Product Name</th>
                      <th scope="col">Price</th>
                      <th scope="col" className="text-center">Quantity</th>
                      <th scope="col" className="text-center">Action</th>
                      <th scope="col" className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                        {/* IMAGE */}
                        <td style={{ width: '100px' }}>
                          <Link to={`/product/${item.id}`}>
                            <div style={{ width: '70px', height: '70px', overflow: 'hidden', borderRadius: '6px', border: '1px solid #eee' }}>
                                <img 
                                    src={`/images/flower/product/${item.img}`} 
                                    className="img-fluid" 
                                    alt={item.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                />
                            </div>
                          </Link>
                        </td>
                        
                        {/* NAME */}
                        <td>
                          <Link to={`/product/${item.id}`} className="fw-bold text-dark text-decoration-none">
                            {item.title}
                          </Link>
                        </td>
                        
                        {/* PRICE */}
                        <td>
                          <h6 className="fw-bold text-muted mb-0">₹{item.price}</h6>
                        </td>
                        
                        {/* QUANTITY - FIXED COMPACT SIZE */}
                        <td className="text-center">
                          <div className="d-flex justify-content-center">
                            <div className="input-group input-group-sm" style={{ width: '100px', height: '32px' }}>
                              <button 
                                className="btn btn-outline-secondary d-flex align-items-center justify-content-center" 
                                type="button"
                                onClick={() => handleDecrement(item)}
                                style={{ width: '28px' }}
                              >
                                <Icon.Minus size={14} />
                              </button>
                              
                              <input 
                                type="text" 
                                className="form-control text-center fw-bold bg-white" 
                                value={item.qty} 
                                readOnly 
                                style={{ height: '32px', fontSize: '13px', padding: '0' }}
                              />
                              
                              <button 
                                className="btn btn-outline-secondary d-flex align-items-center justify-content-center" 
                                type="button"
                                onClick={() => handleIncrement(item)}
                                style={{ width: '28px' }}
                              >
                                <Icon.Plus size={14} />
                              </button>
                            </div>
                          </div>
                        </td>
                        
                        {/* REMOVE ACTION */}
                        <td className="text-center">
                          <button 
                            className="btn btn-link text-danger p-0" 
                            onClick={() => handleRemove(item.id)} 
                            title="Remove Item"
                          >
                            <Icon.Trash2 size={18} />
                          </button>
                        </td>
                        
                        {/* TOTAL */}
                        <td className="text-end">
                          <h5 className="td-color theme-color fw-bold mb-0">₹{(item.price * item.qty).toFixed(2)}</h5>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ACTION BUTTONS */}
              <div className="col-12 mt-4">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <Link to="/" className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-bold" style={{ fontSize: '14px' }}>
                        <Icon.ArrowLeft size={16} className="me-2"/> Continue Shopping
                    </Link>
                    <button onClick={handleClearCart} className="btn btn-outline-danger rounded-pill px-4 py-2 fw-bold" style={{ fontSize: '14px' }}>
                        Clear Cart
                    </button>
                </div>
              </div>

              {/* CART TOTALS BOX */}
              <div className="cart-checkout-section mt-5">
                <div className="row g-4 justify-content-end">
                  <div className="col-lg-4 col-md-6">
                    <div className="cart-box bg-white shadow-sm p-4 rounded-3 border">
                      <div className="cart-box-details">
                        <div className="total-details">
                          <div className="top-details mb-4">
                            <h5 className="fw-bold mb-3 pb-2 border-bottom">Cart Totals</h5>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Sub Total</span>
                                <span className="fw-bold">₹{cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Tax</span>
                                <span className="fw-bold">₹0.00</span>
                            </div>
                            <div className="d-flex justify-content-between border-top pt-3 mt-3">
                                <h5 className="fw-bold">Total</h5>
                                <h5 className="theme-color fw-bold" style={{color: '#e22454'}}>₹{cartTotal.toFixed(2)}</h5>
                            </div>
                          </div>
                          <div className="bottom-details">
                            <Link to="/checkout" className="btn btn-solid-default btn-block w-100 fw-bold py-2 rounded-2 text-white" style={{backgroundColor: '#e22454', border: 'none'}}>
                                Process Checkout
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            // EMPTY STATE
            <div className="text-center py-5">
              <div className="mb-4">
                  <Icon.ShoppingCart size={80} className="text-muted opacity-25"/>
              </div>
              <h2 className="fw-bold text-muted">Your cart is empty!</h2>
              <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
              <Link to="/" className="btn btn-primary px-5 py-2 rounded-pill fw-bold" style={{backgroundColor: '#e22454', border: 'none'}}>
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;