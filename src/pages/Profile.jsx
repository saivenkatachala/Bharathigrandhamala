import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// --- TOAST COMPONENT ---
const Toast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '20px', right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754',
      color: '#fff', padding: '15px 25px', borderRadius: '8px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)', zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={22} color="white" /> : <Icon.CheckCircle size={22} color="white" />}
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

// --- INVOICE MODAL ---
const InvoiceModal = ({ order, onClose, user, userPhone }) => {
  const invoiceRef = useRef();

  const handleDownload = async () => {
    const element = invoiceRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const data = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProp = pdf.getImageProperties(data);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProp.height * pdfWidth) / imgProp.width;
    pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${order.Id}.pdf`);
  };

  if (!order) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 10000,
      display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(3px)'
    }}>
      <div className="bg-white rounded-3 overflow-hidden shadow-lg" style={{ width: '500px', maxWidth: '95%', maxHeight: '90vh', display:'flex', flexDirection:'column' }}>
        
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-light">
          <h6 className="m-0 fw-bold"><Icon.FileText size={16} className="me-2"/>Invoice Preview</h6>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-dark" onClick={handleDownload}><Icon.Download size={14}/> PDF</button>
            <button className="btn btn-sm btn-outline-danger" onClick={onClose}><Icon.X size={14}/></button>
          </div>
        </div>

        <div className="overflow-auto p-4" ref={invoiceRef} style={{ backgroundColor: '#fff', color: '#333' }}>
          <div className="text-center mb-4">
            <h4 className="fw-bold text-uppercase mb-1" style={{color: '#e22454', letterSpacing:'1px'}}>Bharathi Grandhamala</h4>
            <p className="small text-muted mb-0">
              Sivarama krishna kshetram (Ramakoti),<br/>
              BRTS Rd, Vijayawada, Andhra Pradesh 520011<br/>
              Phone: +91 92466 06666
            </p>
          </div>

          <div className="border-top border-bottom border-dashed py-3 d-flex justify-content-between small">
            <div>
              <span className="text-muted d-block">Order ID</span>
              <span className="fw-bold">#{order.Id}</span>
            </div>
            <div className="text-end">
              <span className="text-muted d-block">Date</span>
              <span className="fw-bold">{new Date(order.OrderDate).toLocaleDateString()}</span>
            </div>
          </div>

          <table className="table table-sm table-borderless mt-3 small">
            <thead className="text-muted border-bottom">
              <tr>
                <th>Item</th>
                <th className="text-center">Qty</th>
                <th className="text-end">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.items && order.items.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.Title}</td>
                  <td className="text-center">{item.Qty}</td>
                  <td className="text-end">₹{item.Price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-top border-dashed pt-3 mt-2">
            <div className="d-flex justify-content-between small mb-1">
              <span>Subtotal</span>
              <span>₹{order.TotalAmount.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between small mb-1">
              <span>Shipping</span>
              <span className="text-success">Free</span>
            </div>
            <div className="d-flex justify-content-between fw-bold fs-6 mt-2 pt-2 border-top">
              <span>Total Paid</span>
              <span style={{color: '#e22454'}}>₹{order.TotalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-light p-3 rounded mt-4 small">
             <div className="d-flex mb-1"><span className="w-25 text-muted">Customer:</span> <span className="fw-bold">{user.name}</span></div>
             <div className="d-flex mb-1"><span className="w-25 text-muted">Phone:</span> <span>{userPhone || 'N/A'}</span></div>
             <div className="d-flex"><span className="w-25 text-muted">Address:</span> <span>{order.ShippingAddress}</span></div>
          </div>

          <div className="text-center mt-4 pt-2">
             <p className="fw-bold mb-0">Thank You!</p>
             <small className="text-muted">Visit us again at Bharathi Grandhamala</small>
          </div>
        </div>
      </div>
    </div>
  );
};

const Profile = () => {
  // 1. Get Loading from Context
  const { user, logout, loading: authLoading } = useShop();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [dataLoading, setDataLoading] = useState(true);

  // Real Data State
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [profilePhone, setProfilePhone] = useState('');
  
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Forms State
  const [addressForm, setAddressForm] = useState({ fullName: '', phone: '', street: '', city: '', state: '', zip: '' });
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [isEditAddr, setIsEditAddr] = useState(null);

  // Toast
  const [toast, setToast] = useState({ show: false, msg: '', error: false });
  const showMsg = (msg, error = false) => {
    setToast({ show: true, msg, error });
    setTimeout(() => setToast({ show: false, msg: '', error: false }), 3000);
  };

  // --- 1. FETCH REAL DATA ---
  useEffect(() => {
    // If Auth is still loading, do nothing yet
    if (authLoading) return;

    // If no user after loading finished, redirect
    if (!user) {
      navigate('/login');
      return;
    }
    
    // User exists, fetch data
    const fetchData = async () => {
      try {
        setDataLoading(true);
        const [orderRes, addrRes, userRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/orders/user/${user.id}`),
          axios.get(`http://localhost:5000/api/users/address/${user.id}`),
          axios.get(`http://localhost:5000/api/users/${user.id}`)
        ]);
        
        setOrders(orderRes.data);
        setAddresses(addrRes.data);
        setProfilePhone(userRes.data.Phone || ''); 
        
      } catch (err) {
        console.error("Data fetch error:", err);
      } finally {
        setDataLoading(false);
      }
    };
    fetchData();
  }, [user, navigate, authLoading]);


  // --- HANDLERS ---

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/users/update/${user.id}`, { phone: profilePhone });
      showMsg("Phone number updated successfully!");
    } catch (err) {
      showMsg("Failed to update profile", true);
    }
  };

  const handleAddressSave = async (e) => {
    e.preventDefault();
    try {
      if (isEditAddr) {
        await axios.put('http://localhost:5000/api/users/address/update', { addressId: isEditAddr, ...addressForm });
        showMsg("Address updated!");
      } else {
        await axios.post('http://localhost:5000/api/users/address/add', { userId: user.id, ...addressForm });
        showMsg("Address added!");
      }
      const res = await axios.get(`http://localhost:5000/api/users/address/${user.id}`);
      setAddresses(res.data);
      setShowAddrForm(false);
      setIsEditAddr(null);
      setAddressForm({ fullName: user.name, phone: '', street: '', city: '', state: '', zip: '' });
    } catch (err) {
      showMsg("Failed to save address", true);
    }
  };

  const deleteAddress = async (id) => {
    if(!window.confirm("Delete this address?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/address/${id}`);
      showMsg("Address deleted");
      setAddresses(prev => prev.filter(a => a.Id !== id));
    } catch(err) { showMsg("Error deleting", true); }
  };

  const loadEditAddress = (addr) => {
    setAddressForm({
        fullName: addr.FullName, phone: addr.Phone, street: addr.Street,
        city: addr.City, state: addr.State, zip: addr.ZipCode
    });
    setIsEditAddr(addr.Id);
    setShowAddrForm(true);
  };

  // --- RENDER COMPONENTS ---

  const Overview = () => (
    <div className="row g-4">
      <div className="col-md-4">
        <div className="p-4 rounded-3 text-white shadow-sm d-flex align-items-center justify-content-between" style={{ background: 'linear-gradient(45deg, #FF5370, #ff869a)' }}>
          <div>
            <h2 className="mb-0 fw-bold">{orders.length}</h2>
            <p className="mb-0 opacity-75">Total Orders</p>
          </div>
          <Icon.ShoppingBag size={40} className="opacity-50"/>
        </div>
      </div>
      <div className="col-md-4">
        <div className="p-4 rounded-3 text-white shadow-sm d-flex align-items-center justify-content-between" style={{ background: 'linear-gradient(45deg, #26c6da, #00acc1)' }}>
          <div>
            <h2 className="mb-0 fw-bold">{orders.filter(o => o.Status === 'Delivered').length}</h2>
            <p className="mb-0 opacity-75">Completed</p>
          </div>
          <Icon.CheckCircle size={40} className="opacity-50"/>
        </div>
      </div>
      <div className="col-md-4">
        <div className="p-4 rounded-3 text-white shadow-sm d-flex align-items-center justify-content-between" style={{ background: 'linear-gradient(45deg, #FFA726, #FB8C00)' }}>
          <div>
            <h2 className="mb-0 fw-bold">₹0</h2>
            <p className="mb-0 opacity-75">Wallet Balance</p>
          </div>
          <Icon.CreditCard size={40} className="opacity-50"/>
        </div>
      </div>
    </div>
  );

  // --- PREVENT RENDER IF LOADING ---
  if (authLoading) return <div className="text-center py-5" style={{marginTop:'100px'}}><div className="spinner-border text-danger"></div></div>;
  if (!user) return null; // Will redirect via useEffect

  return (
    <>
      <Toast message={toast.msg} visible={toast.show} isError={toast.error} />
      {selectedOrder && <InvoiceModal order={selectedOrder} user={user} userPhone={profilePhone} onClose={() => setSelectedOrder(null)} />}

      <section className="section-b-space bg-light" style={{ minHeight: '85vh' }}>
        <div className="container">
          <div className="row g-4">
            
            {/* SIDEBAR */}
            <div className="col-lg-3">
              <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
                <div className="card-body text-center p-4 bg-white border-bottom">
                  <div className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle text-white fw-bold shadow" 
                       style={{ width: '80px', height: '80px', fontSize: '32px', backgroundColor: '#e22454' }}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <h5 className="fw-bold mb-1">{user?.name}</h5>
                  <p className="text-muted small mb-0">{user?.email}</p>
                </div>
                <div className="list-group list-group-flush">
                  {['overview', 'account', 'address', 'orders'].map(tab => (
                    <button key={tab}
                      className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center ${activeTab === tab ? 'active-tab' : ''}`}
                      onClick={() => setActiveTab(tab)}
                      style={activeTab === tab ? { color: '#e22454', fontWeight: 'bold', backgroundColor: '#fff5f7', borderLeft: '4px solid #e22454' } : {}}
                    >
                      {tab === 'overview' && <Icon.Grid size={18} className="me-3"/>}
                      {tab === 'account' && <Icon.User size={18} className="me-3"/>}
                      {tab === 'address' && <Icon.MapPin size={18} className="me-3"/>}
                      {tab === 'orders' && <Icon.ShoppingBag size={18} className="me-3"/>}
                      {tab.charAt(0).toUpperCase() + tab.slice(1)} {tab === 'orders' && 'History'}
                    </button>
                  ))}
                  <button className="list-group-item list-group-item-action border-0 py-3 text-danger d-flex align-items-center" onClick={logout}>
                    <Icon.LogOut size={18} className="me-3"/> Logout
                  </button>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="col-lg-9">
              {dataLoading ? (
                 <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
              ) : (
                <div className="card border-0 shadow-sm rounded-3 p-4">
                  
                  {/* OVERVIEW TAB */}
                  {activeTab === 'overview' && (
                    <div>
                      <h4 className="fw-bold mb-4">Dashboard Overview</h4>
                      <Overview />
                    </div>
                  )}

                  {/* ACCOUNT TAB */}
                  {activeTab === 'account' && (
                    <div>
                      <h4 className="fw-bold mb-4">Account Information</h4>
                      <form onSubmit={handleUpdateProfile}>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Full Name</label>
                            <input type="text" className="form-control bg-light" value={user.name} disabled />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Email Address</label>
                            <input type="email" className="form-control bg-light" value={user.email} disabled />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label fw-bold">Mobile Number</label>
                            <div className="input-group">
                              <span className="input-group-text bg-white"><Icon.Phone size={16}/></span>
                              <input 
                                type="tel" 
                                className="form-control" 
                                placeholder="Add mobile number" 
                                value={profilePhone} 
                                onChange={e => setProfilePhone(e.target.value)} 
                                required 
                              />
                            </div>
                            <small className="text-muted">You can add or update your phone number here.</small>
                          </div>
                          <div className="col-12 mt-4">
                            <button className="btn text-white px-4 fw-bold" style={{backgroundColor: '#e22454'}}>Save Changes</button>
                          </div>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* ADDRESS TAB */}
                  {activeTab === 'address' && (
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold m-0">Saved Addresses</h4>
                        <button className="btn btn-outline-primary btn-sm" onClick={() => { setShowAddrForm(!showAddrForm); setIsEditAddr(null); setAddressForm({ fullName: user.name, phone: profilePhone, street: '', city: '', state: '', zip: '' }); }}>
                          {showAddrForm ? 'Cancel' : '+ Add New'}
                        </button>
                      </div>

                      {showAddrForm && (
                        <div className="bg-light p-4 rounded mb-4">
                          <h6 className="fw-bold mb-3">{isEditAddr ? 'Edit Address' : 'New Address'}</h6>
                          <form onSubmit={handleAddressSave} className="row g-3">
                            <div className="col-md-6"><input className="form-control" placeholder="Full Name" value={addressForm.fullName} onChange={e=>setAddressForm({...addressForm, fullName: e.target.value})} required/></div>
                            <div className="col-md-6"><input className="form-control" placeholder="Phone" value={addressForm.phone} onChange={e=>setAddressForm({...addressForm, phone: e.target.value})} required/></div>
                            <div className="col-12"><input className="form-control" placeholder="Street Address" value={addressForm.street} onChange={e=>setAddressForm({...addressForm, street: e.target.value})} required/></div>
                            <div className="col-md-4"><input className="form-control" placeholder="City" value={addressForm.city} onChange={e=>setAddressForm({...addressForm, city: e.target.value})} required/></div>
                            <div className="col-md-4"><input className="form-control" placeholder="State" value={addressForm.state} onChange={e=>setAddressForm({...addressForm, state: e.target.value})} required/></div>
                            <div className="col-md-4"><input className="form-control" placeholder="Zip Code" value={addressForm.zip} onChange={e=>setAddressForm({...addressForm, zip: e.target.value})} required/></div>
                            <div className="col-12"><button className="btn btn-dark btn-sm">Save Address</button></div>
                          </form>
                        </div>
                      )}

                      <div className="row g-3">
                        {addresses.map(addr => (
                          <div className="col-md-6" key={addr.Id}>
                            <div className="border rounded p-3 position-relative h-100" style={{borderLeft: '4px solid #e22454'}}>
                              <div className="position-absolute top-0 end-0 p-2 d-flex gap-2">
                                <Icon.Edit2 size={16} className="text-primary cursor-pointer" style={{cursor:'pointer'}} onClick={() => loadEditAddress(addr)} />
                                <Icon.Trash2 size={16} className="text-danger cursor-pointer" style={{cursor:'pointer'}} onClick={() => deleteAddress(addr.Id)} />
                              </div>
                              <h6 className="fw-bold">{addr.FullName}</h6>
                              <p className="small text-muted mb-1">{addr.Street}, {addr.City}, {addr.State} - {addr.ZipCode}</p>
                              <p className="small mb-0"><Icon.Phone size={12}/> {addr.Phone}</p>
                            </div>
                          </div>
                        ))}
                        {addresses.length === 0 && !showAddrForm && <p className="text-muted text-center py-4">No addresses saved.</p>}
                      </div>
                    </div>
                  )}

                  {/* ORDERS TAB */}
                  {activeTab === 'orders' && (
                    <div>
                       <h4 className="fw-bold mb-4">Order History</h4>
                       <div className="table-responsive">
                         <table className="table table-hover align-middle">
                           <thead className="table-light">
                             <tr>
                               <th>Order ID</th>
                               <th>Date</th>
                               <th>Status</th>
                               <th>Total</th>
                               <th>Action</th>
                             </tr>
                           </thead>
                           <tbody>
                             {orders.map(order => (
                               <tr key={order.Id}>
                                 <td className="fw-bold">#{order.Id}</td>
                                 <td className="small text-muted">{new Date(order.OrderDate).toLocaleDateString()}</td>
                                 <td>
                                   <span className={`badge ${order.Status === 'Delivered' ? 'bg-success' : order.Status === 'Cancelled' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                     {order.Status}
                                   </span>
                                 </td>
                                 <td className="fw-bold">₹{order.TotalAmount}</td>
                                 <td>
                                   <div className="btn-group">
                                     <button className="btn btn-sm btn-outline-primary" onClick={() => navigate('/orders')} title="View"><Icon.Eye size={14}/></button>
                                     <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedOrder(order)} title="Invoice"><Icon.FileText size={14}/></button>
                                   </div>
                                 </td>
                               </tr>
                             ))}
                             {orders.length === 0 && <tr><td colSpan="5" className="text-center py-4">No orders found</td></tr>}
                           </tbody>
                         </table>
                       </div>
                    </div>
                  )}

                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profile;