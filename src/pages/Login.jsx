import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icon from 'react-feather'; 
import { useShop } from '../context/ShopContext';

// --- TOAST COMPONENT (Green for Success, Red for Error) ---
const Toast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '20px', right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754', // RED if error, GREEN if success
      color: '#fff',
      padding: '15px 25px',
      borderRadius: '5px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
      zIndex: 99999,
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: '"Rubik", sans-serif', animation: 'fadeIn 0.5s ease-in-out'
    }}>
      {isError ? <Icon.AlertCircle size={22} color="white" /> : <Icon.CheckCircle size={22} color="white" />}
      <span style={{ fontSize: '15px', fontWeight: '500' }}>{message}</span>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

const Login = () => {
  useEffect(() => { document.title = "Login"; }, []);
  const navigate = useNavigate();
  const { login, user } = useShop();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Redirect to Home if already logged in
  useEffect(() => {
    if (user && !isSubmitting) {
        navigate('/'); 
    }
  }, [user, navigate, isSubmitting]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setIsSubmitting(true);
    
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      // SUCCESS: Green Toast
      setIsError(false);
      setToastMessage("Login Successful! Redirecting...");
      setShowToast(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        navigate('/'); // ALWAYS redirect to Home
      }, 1500);
    } else {
      // ERROR: Red Toast (Instead of Alert)
      setIsSubmitting(false);
      setIsError(true);
      setToastMessage(result.message); // e.g., "Invalid Email or Password"
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <>
      <Toast message={toastMessage} visible={showToast} isError={isError} />
      
      <section className="login-section section-b-space">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="login-image">
                <img src="/images/flower/poster/t1.png" className="img-fluid rounded-3 shadow-sm" alt="Login" style={{ width: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="materialContainer p-4 rounded-3 border bg-white">
                <div className="box-title mb-4">
                  <h2 className="mb-2">Login</h2>
                  <h6 className="font-light">Welcome back! Log in to your account.</h6>
                </div>
                <form className="row g-4" onSubmit={handleSubmit}>
                  <div className="col-12">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Password</label>
                    <div className="position-relative">
                      <input 
                        type={showPassword ? "text" : "password"} 
                        className="form-control" 
                        value={password} onChange={(e) => setPassword(e.target.value)} 
                        required style={{ paddingRight: '40px' }}
                      />
                      <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#777' }}>
                        {showPassword ? <Icon.Eye size={18} /> : <Icon.EyeOff size={18} />}
                      </span>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-solid-default btn-block w-100" type="submit" disabled={loading}>
                      {loading ? 'Logging in...' : 'Login'}
                    </button>
                  </div>
                  <div className="col-12 text-center mt-3">
                    <p className="mb-0">Don't have an account? <Link to="/register" className="theme-color fw-bold">Register Now</Link></p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;