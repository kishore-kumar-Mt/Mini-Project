import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  getUsers, 
  saveUsers, 
  getCurrentUser, 
  hashPassword, 
  createUser, 
  authenticateUser, 
  setCurrentUser 
} from '../utils/userUtils';
import './Login.css';

// Check for redirect after login
const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const Login = ({ onLogin }) => {
  const query = useQuery();
  const redirectTo = query.get('redirect') || '/';
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Redirect if already logged in
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      navigate(redirectTo);
    }
  }, [navigate, redirectTo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Login logic
        if (!formData.email || !formData.password) {
          setError('Please fill in all fields');
          setLoading(false);
          return;
        }
        
        // Authenticate user using our utility
        const result = authenticateUser(formData.email, formData.password);
        
        if (!result.success) {
          setError(result.message || 'Invalid email or password');
          setLoading(false);
          return;
        }
        
        // Set current user in localStorage and app state
        setCurrentUser(result.user);
        onLogin(result.user.token);
        
        // Show success message
        setSuccess('Login successful! Redirecting...');
        
        // Redirect after a short delay
        setTimeout(() => {
          navigate(redirectTo);
        }, 1000);
      } else {
        // Signup logic
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
          setError('Please fill in all fields');
          setLoading(false);
          return;
        }
        
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long');
          setLoading(false);
          return;
        }
        
        // Check if user already exists
        const users = getUsers();
        const userExists = users.some(user => user.email === formData.email);
        
        if (userExists) {
          setError('An account with this email already exists');
          setLoading(false);
          return;
        }
        
        // Create new user using our utility
        const newUser = await createUser({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        
        // Set current user and login
        setCurrentUser({
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          token: newUser.token,
          role: newUser.role
        });
        
        onLogin(newUser.token);
        
        // Show success message
        setSuccess('Account created successfully! Redirecting...');
        
        // Redirect after a short delay
        setTimeout(() => {
          navigate(redirectTo);
        }, 1500);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">{isLogin ? 'Login' : 'Create Account'}</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                disabled={loading}
              />
            </div>
          )}
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              disabled={loading}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              disabled={loading}
              required
            />
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="form-input"
                disabled={loading}
                required={!isLogin}
              />
            </div>
          )}
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        
        <div className="toggle-auth">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button 
            type="button"
            className="toggle-btn"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            disabled={loading}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
