import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { validateEmail, validatePassword, validateName } from '../utils/validation';
import './LoginSignup.css';

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
    setSuccessMessage('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!isLogin && !validateName(formData.firstName)) {
      newErrors.firstName = 'First name must be at least 2 characters long';
    }
    if (!isLogin && !validateName(formData.lastName)) {
      newErrors.lastName = 'Last name must be at least 2 characters long';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
    }
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const loginUser = async ({ email, password, rememberMe }) => {
    const response = await axios.post(
      'https://ecomm-backend-latest-syi6.onrender.com/login',
      { email, password, rememberMe }
    );
    return response.data;
  };

  const signupUser = async ({ firstName, lastName, email, password, referralCode }) => {
    const response = await axios.post(
      'https://ecomm-backend-latest-syi6.onrender.com/register',
      { firstName, lastName, email, password, referralCode }
    );
    return response.data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      const response = isLogin
        ? await loginUser({ email: formData.email, password: formData.password, rememberMe })
        : await signupUser({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            referralCode: formData.referralCode,
          });

      if (response.accessToken && response.refreshToken) {
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
      }

      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      // ✅ Notify Navbar about login
      window.dispatchEvent(new Event('user-logged-in'));

      setSuccessMessage(isLogin ? 'Login successful!' : 'Signup successful! Welcome aboard.');

      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (error) {
      setApiError(error.response?.data?.message || error.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      referralCode: '',
    });
    setErrors({});
    setApiError('');
    setSuccessMessage('');
  };

  return (
    <div className="login-signup-container">
      <div className="login-signup-card">
        <div className="card-container">
          <div className="card-header">
            <div className="logo-container">
              <svg className="logo-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h1 className="card-title">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p className="card-subtitle">
              {isLogin ? 'Sign in to your account' : 'Join us today and get started'}
            </p>
          </div>

          <div className="card-body">
            {apiError && <div className="error-message"><p className="error-text">{apiError}</p></div>}
            {successMessage && <div className="success-message"><p className="success-text">{successMessage}</p></div>}

            <form onSubmit={handleSubmit} className="form">
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`form-input ${errors.firstName ? 'error' : ''}`}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && <p className="field-error">{errors.firstName}</p>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`form-input ${errors.lastName ? 'error' : ''}`}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && <p className="field-error">{errors.lastName}</p>}
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="Enter your email"
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                />
                {errors.password && <p className="field-error">{errors.password}</p>}
              </div>

              {!isLogin && (
                <>
                  <div className="form-group">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                      placeholder="Confirm your password"
                    />
                    {errors.confirmPassword && <p className="field-error">{errors.confirmPassword}</p>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="referralCode" className="form-label">Referral Code (optional)</label>
                    <input
                      type="text"
                      id="referralCode"
                      name="referralCode"
                      value={formData.referralCode}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter referral code if you have one"
                    />
                  </div>
                </>
              )}

              {isLogin && (
                <div className="login-options">
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="checkbox"
                    />
                    <span className="checkbox-label">Remember me</span>
                  </label>
                  <button type="button" className="forgot-password">Forgot password?</button>
                </div>
              )}

              <button type="submit" disabled={loading} className="submit-button">
                {loading ? (
                  <div className="button-content">
                    <svg className="loading-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="spinner-path" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </div>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <div className="toggle-section">
              <p className="toggle-text">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button type="button" onClick={toggleMode} className="toggle-button">
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
