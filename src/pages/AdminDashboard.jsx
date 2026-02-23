import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Icon from 'react-feather';
import { useShop } from '../context/ShopContext'; 
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';

// --- MODERN UI STYLES ---
const dashboardStyles = `
  .admin-dashboard-wrapper {
    background-color: #f4f7fe;
    min-height: calc(100vh - 80px); /* Adjusts for header/footer */
    font-family: 'Inter', 'Rubik', sans-serif;
  }
  .modern-sidebar {
    position: sticky;
    top: 80px; /* Sits below header */
    height: calc(100vh - 80px); /* Leaves room for footer/header */
    overflow-y: auto;
    background: #ffffff;
    border-right: 1px solid #edf2f9;
  }
  .modern-sidebar::-webkit-scrollbar { width: 5px; }
  .modern-sidebar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
  
  .glass-card {
    background: #ffffff;
    border: none;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.03);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .glass-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0,0,0,0.06);
  }
  
  .stat-card-gradient-1 { background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%); color: white; }
  .stat-card-gradient-2 { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; }
  .stat-card-gradient-3 { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; }
  .stat-card-gradient-4 { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: white; }
  .stat-card-gradient-5 { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }

  .custom-table th {
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.8rem;
    letter-spacing: 0.5px;
    color: #64748b;
    border-bottom: 2px solid #f1f5f9;
    padding: 1rem;
  }
  .custom-table td {
    padding: 1rem;
    vertical-align: middle;
    border-bottom: 1px solid #f1f5f9;
  }
  .nav-btn {
    border-radius: 10px;
    margin: 4px 12px;
    transition: all 0.2s ease;
  }
  .nav-btn.active-tab {
    background-color: #ffe6eb !important;
    color: #e22454 !important;
    font-weight: 700;
    transform: scale(1.02);
  }
  .nav-btn:hover:not(.active-tab) {
    background-color: #f8fafc;
  }
  .rupee-icon-large {
    font-size: 2.5rem;
    line-height: 1;
    font-weight: bold;
    opacity: 0.5;
  }
`;

// --- TOAST COMPONENT ---
const Toast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '100px', right: '20px', 
      backgroundColor: isError ? '#dc3545' : '#10b981',
      color: '#fff', padding: '16px 24px', borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      animation: 'fadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    }}>
      {isError ? <Icon.AlertOctagon size={24} /> : <Icon.CheckCircle size={24} />}
      <span style={{ fontSize: '15px', fontWeight: '600' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }`}</style>
    </div>
  );
};

const AdminDashboard = () => {
  const { user, logout, loading: authLoading } = useShop(); 
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('overview'); 
  
  // Data States
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [overview, setOverview] = useState({ orders: 0, earnings: 0, customers: 0, subscribers: 0, products: 0 });
  const [orderStats, setOrderStats] = useState({});
  const [subscribers, setSubscribers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Filters & Pagination
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Forms
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [productForm, setProductForm] = useState({ title: '', price: '', oldPrice: '', category: 'Devotional', img: 'b1.jpg' });

  // Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastError, setIsToastError] = useState(false);

  const triggerToast = (msg, isError = false) => {
    setToastMessage(msg); setIsToastError(isError); setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  useEffect(() => {
    if (!authLoading) {
        if (!user || !user.isAdmin) navigate('/login');
        else fetchAllData();
    }
  }, [user, authLoading, navigate]);

  // --- FETCH LOGIC ---
  const fetchAllData = async () => {
    setDataLoading(true);
    try {
      const [pRes, uRes, oRes, ovRes, statRes, subRes, msgRes] = await Promise.all([
        axios.get('http://localhost:5000/api/products').catch(() => ({data:[]})),
        axios.get('http://localhost:5000/api/users').catch(() => ({data:[]})),
        axios.get('http://localhost:5000/api/orders/all').catch(() => ({data:[]})),
        axios.get('http://localhost:5000/api/admin/stats').catch(() => ({data:null})),
        axios.get('http://localhost:5000/api/admin/order-stats').catch(() => ({data:null})),
        axios.get('http://localhost:5000/api/admin/subscribers').catch(() => ({data:null})),
        axios.get('http://localhost:5000/api/admin/messages').catch(() => ({data:null}))
      ]);
      
      setProducts(pRes.data || []);
      setUsers(uRes.data || []);
      setOrders(oRes.data || []);
      if(ovRes.data) setOverview(ovRes.data);
      if(statRes.data) setOrderStats(statRes.data);
      if(subRes.data) setSubscribers(subRes.data);
      if(msgRes.data) setMessages(msgRes.data);
    } catch (err) { console.error(err); } 
    finally { setDataLoading(false); }
  };

  const fetchFilteredStats = async () => {
      try {
          let url = 'http://localhost:5000/api/admin/order-stats';
          if (dateRange.start && dateRange.end) url += `?startDate=${dateRange.start}&endDate=${dateRange.end}`;
          const res = await axios.get(url);
          setOrderStats(res.data);
      } catch (err) { console.error(err); }
  };

  // --- ACTIONS ---
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
        await axios.put('http://localhost:5000/api/orders/update-status', { orderId, status: newStatus });
        triggerToast(`Order #${orderId} marked as ${newStatus}`);
        fetchAllData();
    } catch (err) { triggerToast("Failed to update status", true); }
  };

  const handleDelete = async (endpoint, id, itemName) => {
    if(!window.confirm(`Delete this ${itemName}?`)) return;
    try { 
        await axios.delete(`http://localhost:5000/api/${endpoint}/${id}`); 
        triggerToast(`${itemName} Deleted Successfully`); 
        fetchAllData(); 
    } catch (e) { triggerToast(`Failed to delete ${itemName}`, true); }
  };

  const handleEditClick = (product) => {
    setProductForm({ title: product.title || product.Title, price: product.price || product.Price, oldPrice: product.oldPrice || product.OldPrice || '', category: product.category || product.Category || 'Devotional', img: product.img || product.Img });
    setEditId(product.id || product.Id);
    setIsEditing(true); setActiveTab('addProduct'); window.scrollTo(0,0);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) { await axios.put('http://localhost:5000/api/products/update', { id: editId, ...productForm }); triggerToast("Product Updated Successfully!"); } 
      else { await axios.post('http://localhost:5000/api/products/add', productForm); triggerToast("Product Added Successfully!"); }
      setProductForm({ title: '', price: '', oldPrice: '', category: 'Devotional', img: 'b1.jpg' });
      setIsEditing(false); setEditId(null); fetchAllData(); setActiveTab('products');
    } catch (e) { triggerToast("Operation failed.", true); }
  };

  // --- FILTERS & PREP ---
  const filteredProducts = products.filter(p => {
      const matchesSearch = (p.title || p.Title || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || (p.category || p.Category) === categoryFilter;
      return matchesSearch && matchesCategory;
  });
  const totalPages = Math.ceil(filteredProducts.length / rowsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  // --- CHART DATA PREP ---
  const chartColors = { 'Placed': '#ff9f43', 'Processing': '#54a0ff', 'Shipped': '#5f27cd', 'Out for Delivery': '#feca57', 'Delivered': '#1dd1a1', 'Cancelled': '#ff6b6b' };
  const pieChartData = Object.keys(orderStats).map(key => ({ name: key, value: orderStats[key] || 0 })).filter(item => item.value > 0);
  
  if (authLoading || dataLoading && !overview.orders) return <div className="d-flex justify-content-center align-items-center vh-100"><div className="spinner-border text-danger" role="status"></div></div>;
  if (!user || !user.isAdmin) return null;

  return (
    <>
      <style>{dashboardStyles}</style>
      <Toast message={toastMessage} visible={showToast} isError={isToastError} />
      
      <div className="container-fluid admin-dashboard-wrapper">
        <div className="row">
          
          {/* SIDEBAR */}
          <div className="col-lg-2 p-0 d-none d-lg-block modern-sidebar shadow-sm">
            <div className="p-4 mb-2 text-center">
               <h5 className="fw-bold mb-0 text-dark" style={{letterSpacing: '1px'}}>ADMIN PANEL</h5>
            </div>
            <div className="list-group list-group-flush pb-4">
              {[ 
                { id: 'overview', icon: Icon.Grid, label: 'Overview' }, 
                { id: 'orders', icon: Icon.ShoppingBag, label: 'Orders' }, 
                { id: 'stats', icon: Icon.PieChart, label: 'Statistics' }, 
                { id: 'products', icon: Icon.Box, label: 'Products' }, 
                { id: 'users', icon: Icon.Users, label: 'Users' }, 
                { id: 'subscribers', icon: Icon.Mail, label: 'Subscribers' }, 
                { id: 'messages', icon: Icon.MessageSquare, label: 'Messages' }
              ].map(item => (
                <button 
                  key={item.id} 
                  className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center nav-btn ${activeTab===item.id ? 'active-tab' : 'text-secondary'}`} 
                  onClick={()=>setActiveTab(item.id)}
                >
                  <item.icon size={20} className="me-3"/> {item.label}
                </button>
              ))}
              <div className="px-3 mt-5">
                <button className="btn btn-light text-danger w-100 fw-bold shadow-sm d-flex align-items-center justify-content-center py-2" onClick={logout}>
                    <Icon.LogOut size={18} className="me-2"/> Logout
                </button>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="col-lg-10 p-4 p-md-5">
            
            {/* --- 1. OVERVIEW --- */}
            {activeTab === 'overview' && (
              <div className="animate__animated animate__fadeIn">
                <h3 className="fw-bold mb-4 text-dark d-flex align-items-center gap-2"><Icon.Grid color="#e22454"/> Dashboard Overview</h3>
                <div className="row g-4">
                    <div className="col-xl-3 col-md-6">
                        <div className="glass-card p-4 stat-card-gradient-1">
                            <div className="d-flex justify-content-between align-items-center">
                                <div><p className="mb-1 text-white-50 fw-bold text-uppercase small">Total Orders</p><h2 className="fw-bold mb-0">{overview.orders || 0}</h2></div>
                                <Icon.ShoppingBag size={48} className="opacity-50"/>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="glass-card p-4 stat-card-gradient-2">
                            <div className="d-flex justify-content-between align-items-center">
                                <div><p className="mb-1 text-white-50 fw-bold text-uppercase small">Total Earnings</p><h2 className="fw-bold mb-0">₹ {(overview.earnings || 0).toLocaleString('en-IN')}</h2></div>
                                <span className="rupee-icon-large">₹</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="glass-card p-4 stat-card-gradient-3">
                            <div className="d-flex justify-content-between align-items-center">
                                <div><p className="mb-1 text-white-50 fw-bold text-uppercase small">Total Customers</p><h2 className="fw-bold mb-0">{overview.customers || 0}</h2></div>
                                <Icon.Users size={48} className="opacity-50"/>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="glass-card p-4 stat-card-gradient-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div><p className="mb-1 text-white-50 fw-bold text-uppercase small">Total Products</p><h2 className="fw-bold mb-0">{overview.products || 0}</h2></div>
                                <Icon.Box size={48} className="opacity-50"/>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            )}

            {/* --- 2. ORDERS --- */}
            {activeTab === 'orders' && (
              <div className="glass-card overflow-hidden">
                <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold text-dark">Recent Orders <span className="badge bg-danger rounded-pill ms-2">{orders.length}</span></h5>
                </div>
                <div className="table-responsive">
                    <table className="table custom-table table-hover mb-0">
                      <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                      <tbody>
                        {orders.map(o => (
                          <tr key={o.Id}>
                            <td className="fw-bold text-dark">#{o.Id}</td>
                            <td><span className="fw-bold d-block text-dark">{o.FullName || 'Guest'}</span><small className="text-muted">{o.Email}</small></td>
                            <td className="fw-bold text-success">₹ {o.TotalAmount?.toLocaleString('en-IN')}</td>
                            <td><span className={`badge rounded-pill px-3 py-2 shadow-sm ${o.Status === 'Delivered' ? 'bg-success' : o.Status === 'Cancelled' ? 'bg-danger' : 'bg-warning text-dark'}`}>{o.Status}</span></td>
                            <td>
                              <select className="form-select form-select-sm shadow-none bg-light" style={{width:'150px', borderRadius:'8px', border:'1px solid #e2e8f0'}} value={o.Status} onChange={(e)=>handleStatusUpdate(o.Id, e.target.value)}>
                                <option value="Placed">Placed</option><option value="Processing">Processing</option><option value="Shipped">Shipped</option><option value="Out for Delivery">Out for Delivery</option><option value="Delivered">Delivered</option><option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                        {orders.length === 0 && <tr><td colSpan="5" className="text-center py-5 text-muted">No orders found.</td></tr>}
                      </tbody>
                    </table>
                </div>
              </div>
            )}

            {/* --- 3. ORDER STATISTICS (GRAPHS INCLUDED) --- */}
            {activeTab === 'stats' && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <h3 className="fw-bold m-0 text-dark d-flex align-items-center gap-2"><Icon.BarChart2 color="#e22454"/> Analytics</h3>
                    <div className="d-flex gap-2 align-items-center bg-white p-2 rounded-pill shadow-sm border">
                        <input type="date" className="form-control form-control-sm border-0 bg-transparent text-muted fw-bold" onChange={(e)=>setDateRange({...dateRange, start: e.target.value})} />
                        <span className="text-muted small fw-bold">TO</span>
                        <input type="date" className="form-control form-control-sm border-0 bg-transparent text-muted fw-bold" onChange={(e)=>setDateRange({...dateRange, end: e.target.value})} />
                        <button className="btn btn-sm text-white px-4 rounded-pill" style={{backgroundColor: '#e22454'}} onClick={fetchFilteredStats}>Filter</button>
                    </div>
                </div>

                {/* Number Cards */}
                <div className="row g-4 mb-4">
                    {Object.keys(chartColors).map(key => (
                        <div className="col-xl-2 col-md-4 col-sm-6" key={key}>
                            <div className="glass-card p-3 border-bottom border-4" style={{borderBottomColor: chartColors[key]}}>
                                <h6 className="text-muted text-uppercase small fw-bold mb-2">{key}</h6>
                                <h3 className="fw-bold text-dark mb-0">{orderStats[key] || 0}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Graph Area */}
                <div className="row g-4">
                    <div className="col-lg-7">
                        <div className="glass-card p-4 h-100">
                            <h5 className="fw-bold mb-4 text-dark">Status Distribution (Bar)</h5>
                            <div style={{height: '300px'}}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={pieChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                                        <RechartsTooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}}/>
                                        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                            {pieChartData.map((entry, index) => (<Cell key={`cell-${index}`} fill={chartColors[entry.name]} />))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="glass-card p-4 h-100">
                            <h5 className="fw-bold mb-4 text-dark">Order Share (Pie)</h5>
                            <div style={{height: '300px', display: 'flex', justifyContent: 'center'}}>
                                {pieChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={pieChartData} innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value">
                                                {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={chartColors[entry.name]} />)}
                                            </Pie>
                                            <RechartsTooltip contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}}/>
                                            <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (<div className="text-muted d-flex align-items-center">No order data available for this range.</div>)}
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            )}

            {/* --- 4. PRODUCTS --- */}
            {activeTab === 'products' && (
              <div className="glass-card overflow-hidden">
                <div className="card-header bg-white p-4 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <h5 className="mb-0 fw-bold text-dark">Inventory</h5>
                    <div className="d-flex gap-3 flex-wrap">
                        <div className="input-group input-group-sm bg-light rounded-pill px-3 border" style={{maxWidth: '250px'}}>
                            <Icon.Search size={16} className="text-muted align-self-center"/>
                            <input type="text" className="form-control border-0 bg-transparent shadow-none" placeholder="Search product..." value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} />
                        </div>
                        <select className="form-select form-select-sm rounded-pill px-3 shadow-none border bg-light" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} style={{maxWidth: '150px'}}>
                            <option value="All">All Categories</option><option>Devotional</option><option>History</option><option>Literature</option><option>Pooja Items</option>
                        </select>
                        <button className="btn btn-sm text-white rounded-pill px-4 shadow-sm" style={{backgroundColor:'#e22454'}} onClick={()=>{setActiveTab('addProduct'); setIsEditing(false); setProductForm({ title: '', price: '', oldPrice: '', category: 'Devotional', img: 'b1.jpg' })}}>
                            + New Product
                        </button>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table custom-table table-hover mb-0">
                      <thead><tr><th className="ps-4">Image</th><th>Product Info</th><th>Price</th><th>Action</th></tr></thead>
                      <tbody>
                        {paginatedProducts.map(p => (
                          <tr key={p.id || p.Id}>
                            <td className="ps-4"><img src={`/images/flower/product/${p.img || p.Img}`} width="50" height="50" style={{objectFit:'cover', borderRadius:'10px', border:'1px solid #eee'}} alt="product"/></td>
                            <td><span className="fw-bold d-block text-dark fs-6">{p.title || p.Title}</span><span className="badge bg-light text-secondary border mt-1">{p.category || p.Category}</span></td>
                            <td className="fw-bold text-success">₹ {p.price || p.Price}</td>
                            <td>
                              <button className="btn btn-sm btn-light text-primary me-2 rounded-circle p-2 shadow-sm" onClick={()=>handleEditClick(p)} title="Edit"><Icon.Edit2 size={16}/></button>
                              <button className="btn btn-sm btn-light text-danger rounded-circle p-2 shadow-sm" onClick={()=>handleDelete('products', p.id||p.Id, 'Product')} title="Delete"><Icon.Trash2 size={16}/></button>
                            </td>
                          </tr>
                        ))}
                        {paginatedProducts.length === 0 && <tr><td colSpan="4" className="text-center py-5 text-muted">No products found matching criteria.</td></tr>}
                      </tbody>
                    </table>
                </div>
                <div className="card-footer bg-white p-4 d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                        <span className="small text-muted fw-bold">Rows:</span>
                        <select className="form-select form-select-sm rounded-pill" value={rowsPerPage} onChange={(e)=>{setRowsPerPage(Number(e.target.value)); setCurrentPage(1);}} style={{width: '80px'}}>
                            <option value="10">10</option><option value="50">50</option><option value="100">100</option><option value="500">500</option>
                        </select>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <button className="btn btn-sm btn-light rounded-pill px-3 fw-bold" disabled={currentPage === 1} onClick={()=>setCurrentPage(prev=>prev-1)}>Prev</button>
                        <span className="small fw-bold text-primary px-2 bg-light rounded px-3 py-1">Page {currentPage} of {totalPages}</span>
                        <button className="btn btn-sm btn-light rounded-pill px-3 fw-bold" disabled={currentPage === totalPages} onClick={()=>setCurrentPage(prev=>prev+1)}>Next</button>
                    </div>
                </div>
              </div>
            )}

            {/* --- 5. USERS TAB --- */}
            {activeTab === 'users' && (
              <div className="glass-card overflow-hidden">
                <div className="card-header bg-white p-4 border-bottom"><h5 className="mb-0 fw-bold text-dark">Registered Users</h5></div>
                <div className="table-responsive">
                    <table className="table custom-table table-hover mb-0">
                      <thead><tr><th className="ps-4">User</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
                      <tbody>
                        {users.map(u => (
                          <tr key={u.Id}>
                            <td className="ps-4 fw-bold text-dark d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle d-flex justify-content-center align-items-center text-primary fw-bold" style={{width: '40px', height: '40px'}}>{u.FullName.charAt(0).toUpperCase()}</div>
                                {u.FullName}
                            </td>
                            <td className="text-muted">{u.Email}</td>
                            <td>{u.IsAdmin ? <span className="badge bg-danger rounded-pill px-3">Admin</span> : <span className="badge bg-secondary rounded-pill px-3">Customer</span>}</td>
                            <td>{!u.IsAdmin && <button className="btn btn-sm btn-light text-danger rounded-circle p-2 shadow-sm" onClick={()=>handleDelete('users', u.Id, 'User')}><Icon.Trash2 size={16}/></button>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                </div>
              </div>
            )}

            {/* --- 6. SUBSCRIBERS --- */}
            {activeTab === 'subscribers' && (
              <div className="glass-card overflow-hidden">
                <div className="card-header bg-white p-4 border-bottom"><h5 className="mb-0 fw-bold text-dark">Newsletter Audience</h5></div>
                <div className="table-responsive">
                    <table className="table custom-table table-hover mb-0">
                      <thead><tr><th className="ps-4">Email Address</th><th>Subscription Date</th></tr></thead>
                      <tbody>
                        {subscribers.map(s => (
                          <tr key={s.Id}>
                            <td className="ps-4 fw-bold text-primary"><Icon.Mail size={16} className="me-2 text-muted"/> {s.Email}</td>
                            <td className="text-muted"><Icon.Calendar size={16} className="me-2 opacity-50"/> {new Date(s.CreatedAt).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</td>
                          </tr>
                        ))}
                        {subscribers.length === 0 && <tr><td colSpan="2" className="text-center py-5 text-muted">No subscribers yet.</td></tr>}
                      </tbody>
                    </table>
                </div>
              </div>
            )}

            {/* --- 7. MESSAGES --- */}
            {activeTab === 'messages' && (
              <div className="glass-card overflow-hidden">
                <div className="card-header bg-white p-4 border-bottom"><h5 className="mb-0 fw-bold text-dark">Support Inbox</h5></div>
                <div className="table-responsive">
                    <table className="table custom-table table-hover mb-0">
                      <thead><tr><th className="ps-4">Sender Details</th><th>Message Content</th><th>Date</th></tr></thead>
                      <tbody>
                        {messages.map(m => (
                          <tr key={m.Id}>
                            <td className="ps-4">
                                <span className="fw-bold d-block text-dark">{m.FullName || m.Name}</span>
                                <a href={`mailto:${m.Email}`} className="small text-decoration-none text-primary">{m.Email}</a>
                            </td>
                            <td style={{maxWidth: '450px'}}>
                                <div className="p-3 bg-light rounded text-dark small" style={{whiteSpace: 'pre-wrap', borderLeft: '3px solid #e22454'}}>{m.Message}</div>
                            </td>
                            <td className="text-muted small fw-bold">{new Date(m.CreatedAt).toLocaleDateString('en-IN')}</td>
                          </tr>
                        ))}
                        {messages.length === 0 && <tr><td colSpan="3" className="text-center py-5 text-muted">Inbox is empty.</td></tr>}
                      </tbody>
                    </table>
                </div>
              </div>
            )}

            {/* --- 8. PRODUCT FORM --- */}
            {activeTab === 'addProduct' && (
              <div className="row justify-content-center animate__animated animate__fadeIn">
                  <div className="col-lg-8 col-xl-7">
                    <div className="glass-card">
                        <div className="card-header bg-white p-4 border-bottom text-center">
                            <h4 className="mb-0 fw-bold text-dark">{isEditing ? 'Edit Product Details' : 'Create New Product'}</h4>
                            <p className="text-muted small mb-0 mt-1">Fill in the information below to update your inventory.</p>
                        </div>
                        <div className="card-body p-4 p-md-5">
                            <form onSubmit={handleFormSubmit}>
                                <div className="mb-4">
                                    <label className="form-label fw-bold small text-muted text-uppercase tracking-wider">Product Title</label>
                                    <input className="form-control form-control-lg bg-light border-0 shadow-none" required value={productForm.title} onChange={e=>setProductForm({...productForm, title: e.target.value})} placeholder="E.g. Bhagavad Gita" />
                                </div>
                                <div className="row g-4 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-muted text-uppercase tracking-wider">Current Price (₹)</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0 fw-bold text-muted">₹</span>
                                            <input type="number" className="form-control form-control-lg bg-light border-0 shadow-none" required value={productForm.price} onChange={e=>setProductForm({...productForm, price: e.target.value})} placeholder="0.00" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-muted text-uppercase tracking-wider">Old Price / MRP (₹)</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0 fw-bold text-muted">₹</span>
                                            <input type="number" className="form-control form-control-lg bg-light border-0 shadow-none" value={productForm.oldPrice} onChange={e=>setProductForm({...productForm, oldPrice: e.target.value})} placeholder="0.00" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold small text-muted text-uppercase tracking-wider">Category</label>
                                    <select className="form-select form-select-lg bg-light border-0 shadow-none" value={productForm.category} onChange={e=>setProductForm({...productForm, category: e.target.value})}>
                                        <option>Devotional</option><option>History</option><option>Literature</option><option>Pooja Items</option>
                                    </select>
                                </div>
                                <div className="mb-5">
                                    <label className="form-label fw-bold small text-muted text-uppercase tracking-wider">Image Filename</label>
                                    <input className="form-control form-control-lg bg-light border-0 shadow-none" placeholder="e.g. b1.jpg" required value={productForm.img} onChange={e=>setProductForm({...productForm, img: e.target.value})} />
                                    <div className="form-text mt-2"><Icon.Info size={14}/> Image must exist in the <code>public/images/flower/product</code> directory.</div>
                                </div>
                                <div className="d-flex gap-3 pt-2 border-top">
                                    <button type="button" className="btn btn-light btn-lg flex-grow-1 fw-bold text-secondary" onClick={()=>setActiveTab('products')}>Cancel</button>
                                    <button type="submit" className="btn btn-lg flex-grow-1 text-white fw-bold shadow" style={{backgroundColor: '#e22454'}}>
                                        {isEditing ? 'Save Changes' : 'Publish Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                  </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;