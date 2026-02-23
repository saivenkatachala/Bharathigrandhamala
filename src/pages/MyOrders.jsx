import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext';

const MyOrders = () => {
  const { user } = useShop();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- ICONS (Using Reliable Flaticon CDN) ---
  const stepIcons = {
    "Placed": "https://cdn-icons-png.flaticon.com/512/2897/2897858.png",
    "Processing": "https://cdn-icons-png.flaticon.com/512/2897/2897858.png", // Reusing box for processing
    "Shipped": "https://img.icons8.com/liquid-glass-color/32/cargo-ship.png", 
    "Out for Delivery": "https://cdn-icons-png.flaticon.com/512/2830/2830305.png",
    "Delivered": "https://cdn-icons-png.flaticon.com/512/4315/4315445.png"
  };

  const cancelledIcon = "https://cdn-icons-png.flaticon.com/512/1828/1828843.png";

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:5000/api/orders/user/${user.id}`)
        .then(res => {
          setOrders(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  const steps = ["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

  const getStepStatus = (currentStatus, stepName) => {
    if (currentStatus === 'Cancelled') return 'cancelled';
    const currentIndex = steps.indexOf(currentStatus);
    const stepIndex = steps.indexOf(stepName);
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'inactive';
  };

  if (!user) return <div className="text-center py-5 mt-5"><h3>Please Login to view orders</h3></div>;

  return (
    <section className="bg-light py-5" style={{ minHeight: '85vh' }}>
      <div className="container">
        <h3 className="mb-4 fw-bold text-dark">My Orders</h3>
        
        {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
        ) : orders.length > 0 ? (
          <div className="row">
            {orders.map(order => (
              <div key={order.Id} className="col-12 mb-4">
                <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                  
                  {/* HEADER */}
                  <div className="card-header bg-white d-flex justify-content-between align-items-center py-3 px-4 border-bottom">
                    <div>
                        <h6 className="mb-1 fw-bold text-uppercase text-secondary" style={{fontSize: '0.9rem', letterSpacing: '1px'}}>Order #{order.Id}</h6>
                        <small className="text-muted">Placed on {new Date(order.OrderDate).toLocaleDateString()}</small>
                    </div>
                    <div>
                        <h5 className="theme-color mb-0 fw-bold" style={{color: '#e22454'}}>₹{order.TotalAmount}</h5>
                    </div>
                  </div>
                  
                  <div className="card-body p-4">
                    
                    {/* ITEMS LIST */}
                    <div className="mb-5">
                        {order.items && order.items.map((item, index) => (
                            <div key={index} className="d-flex align-items-center mb-3">
                                <div style={{ width: '70px', height: '70px', flexShrink: 0, borderRadius: '10px', overflow: 'hidden', border: '1px solid #eee' }}>
                                    <img 
                                        src={`/images/flower/product/${item.Img}`} 
                                        alt={item.Title} 
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/70?text=No+Img" }} 
                                    />
                                </div>
                                <div className="ms-3 flex-grow-1">
                                    <h6 className="mb-1 fw-bold text-dark">{item.Title}</h6>
                                    <p className="mb-0 text-muted small">Qty: {item.Qty} x ₹{item.Price}</p>
                                </div>
                                <div className="text-end">
                                    <h6 className="fw-bold text-dark">₹{item.Qty * item.Price}</h6>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* TRACKING BAR */}
                    {order.Status === 'Cancelled' ? (
                        <div className="alert alert-danger d-flex align-items-center justify-content-center p-3 rounded-3 border-danger bg-danger-subtle">
                            <img src={cancelledIcon} width="24" height="24" alt="Cancelled" className="me-2" />
                            <span className="fw-bold">Order Cancelled</span>
                        </div>
                    ) : (
                        <div className="position-relative py-2 mx-3">
                            {/* Progress Line Container */}
                            <div className="position-absolute" style={{ 
                                top: '25px', left: '10%', right: '10%', height: '4px', backgroundColor: '#e9ecef', zIndex: 0 
                            }}>
                                {/* Active Progress Line */}
                                <div style={{ 
                                    height: '100%', 
                                    backgroundColor: '#198754', 
                                    width: `${(steps.indexOf(order.Status) / (steps.length - 1)) * 100}%`,
                                    transition: 'width 0.5s ease'
                                }}></div>
                            </div>

                            {/* Steps Container */}
                            <div className="d-flex justify-content-between position-relative" style={{ zIndex: 1 }}>
                                {steps.map((step, index) => {
                                    const statusState = getStepStatus(order.Status, step);
                                    const isActive = statusState === 'active';
                                    const isCompleted = statusState === 'completed';
                                    
                                    return (
                                        <div key={index} className="text-center" style={{ width: '20%' }}>
                                            {/* Icon Circle */}
                                            <div 
                                                className="d-flex align-items-center justify-content-center mx-auto"
                                                style={{
                                                    width: '50px', height: '50px',
                                                    backgroundColor: '#fff',
                                                    borderRadius: '50%',
                                                    border: isActive || isCompleted ? '2px solid #198754' : '2px solid #e9ecef',
                                                    boxShadow: isActive ? '0 0 10px rgba(25, 135, 84, 0.3)' : 'none',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                <img 
                                                    src={stepIcons[step]} 
                                                    alt={step} 
                                                    style={{ 
                                                        width: '28px', height: '28px', 
                                                        filter: isActive || isCompleted ? 'none' : 'grayscale(100%) opacity(0.5)'
                                                    }} 
                                                />
                                            </div>
                                            
                                            {/* Label */}
                                            <p className={`mt-2 mb-0 small fw-bold ${isActive || isCompleted ? 'text-success' : 'text-muted'}`} style={{ fontSize: '12px' }}>
                                                {step}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <Icon.Package size={64} className="text-muted mb-3 opacity-50"/>
            <h4 className="text-muted">No orders found</h4>
            <a href="/shop" className="btn btn-primary mt-3 px-4 rounded-pill" style={{backgroundColor:'#e22454', border:'none'}}>Start Shopping</a>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyOrders;