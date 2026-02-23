import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icon from 'react-feather'; 
import { useShop } from '../context/ShopContext';

// --- TOAST COMPONENT ---
const SuccessToast = ({ message, visible, isError }) => {
  if (!visible) return null;
  return (
    <div className="notify-box" style={{
      position: 'fixed', top: '20px', right: '20px',
      backgroundColor: isError ? '#dc3545' : '#198754',
      color: '#fff', padding: '15px 25px', borderRadius: '5px',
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

const Register = () => {
  useEffect(() => { document.title = "Create Account | Bharathi Grandhamala"; }, []);
  const navigate = useNavigate();
  
  const { register, sendOtp, user } = useShop();

  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '', otp: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false); // Track if OTP is sent
  
  const [toast, setToast] = useState({ show: false, msg: '', isError: false });

  useEffect(() => { if (user) navigate('/'); }, [user, navigate]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const showMsg = (msg, isError = false) => {
    setToast({ show: true, msg, isError });
    setTimeout(() => setToast({ show: false, msg: '', isError: false }), 3000);
  };

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showMsg("Passwords do not match!", true);
      return;
    }
    
    setLoading(true);
    const res = await sendOtp(formData.email);
    setLoading(false);

    if (res.success) {
      setOtpSent(true);
      showMsg(`OTP sent to ${formData.email}`);
    } else {
      showMsg(res.message, true);
    }
  };

  // Step 2: Verify & Register
  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const res = await register(
        formData.fullName, 
        formData.email, 
        formData.password, 
        formData.phone,
        formData.otp // Pass OTP
    );
    
    setLoading(false);

    if (res.success) {
      showMsg("Registration Successful! Redirecting...");
      setTimeout(() => navigate('/login'), 2000);
    } else {
      showMsg(res.message, true);
    }
  };

  return (
    <>
      <SuccessToast message={toast.msg} visible={toast.show} isError={toast.isError} />

      <section className="login-section section-b-space bg-light">
        <div className="container">
          <div className="row justify-content-center">
            
            {/* LEFT IMAGE (Optional) */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="login-image">
                <img src="/images/flower/poster/t1.png" className="img-fluid rounded-3 shadow-sm" alt="Register" style={{ width: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="col-lg-6">
              <div className="materialContainer p-5 rounded-3 border bg-white shadow-sm">
                <div className="box-title mb-4 text-center">
                  <h2 className="mb-2 fw-bold">Create Account</h2>
                  <p className="text-muted">Join Bharathi Grandhamala today</p>
                </div>

                <form className="row g-3" onSubmit={otpSent ? handleVerifyAndRegister : handleSendOtp}>
                  
                  {/* Common Fields */}
                  <div className="col-12">
                    <label className="form-label fw-bold small">Full Name</label>
                    <input type="text" name="fullName" className="form-control" value={formData.fullName} onChange={handleChange} required disabled={otpSent} />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-bold small">Mobile Number</label>
                    <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required disabled={otpSent} placeholder="+91" />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-bold small">Email Address</label>
                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required disabled={otpSent} />
                  </div>

                  {/* Password Fields (Hide if OTP sent to declutter UI) */}
                  {!otpSent && (
                    <>
                      <div className="col-12">
                        <label className="form-label fw-bold small">Password</label>
                        <div className="position-relative">
                          <input type={showPassword ? "text" : "password"} name="password" className="form-control" value={formData.password} onChange={handleChange} required style={{ paddingRight: '40px' }} />
                          <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#777' }}>
                            {showPassword ? <Icon.Eye size={18} /> : <Icon.EyeOff size={18} />}
                          </span>
                        </div>
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold small">Confirm Password</label>
                        <div className="position-relative">
                          <input type={showConfirm ? "text" : "password"} name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} required style={{ paddingRight: '40px' }} />
                          <span onClick={() => setShowConfirm(!showConfirm)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#777' }}>
                            {showConfirm ? <Icon.Eye size={18} /> : <Icon.EyeOff size={18} />}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* OTP Input (Only shows after sending) */}
                  {otpSent && (
                    <div className="col-12 bg-light p-3 rounded border border-warning mt-2">
                        <label className="form-label fw-bold text-dark">Enter Verification Code</label>
                        <input 
                            type="text" 
                            name="otp" 
                            className="form-control text-center fw-bold text-primary" 
                            style={{ fontSize: '20px', letterSpacing: '5px' }}
                            value={formData.otp} 
                            onChange={handleChange} 
                            maxLength={6}
                            required 
                            placeholder="XXXXXX"
                            autoFocus
                        />
                        <div className="text-end mt-1">
                            <small className="text-muted cursor-pointer" onClick={() => setOtpSent(false)} style={{cursor:'pointer', textDecoration:'underline'}}>
                                Change Email/Details?
                            </small>
                        </div>
                    </div>
                  )}

                  <div className="col-12 mt-4">
                    <button className="btn w-100 py-2 fw-bold text-white shadow-sm" type="submit" disabled={loading} style={{ backgroundColor: '#e22454', border: 'none' }}>
                      {loading ? 'Processing...' : (otpSent ? 'Verify & Register' : 'Send OTP')}
                    </button>
                  </div>

                  <div className="col-12 text-center mt-3">
                    <p className="mb-0 text-muted">Already have an account? <Link to="/login" className="fw-bold" style={{color: '#e22454'}}>Login Here</Link></p>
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

export default Register;