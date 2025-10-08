import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Account.css';

// Reuse the same helper functions from Login.js
const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users));
};

const Account = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [location, setLocation] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Ensure address structure exists with all required fields
    const userAddress = currentUser.address || {};
    const defaultAddress = {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    };
    
    setUser(currentUser);
    setFormData({
      name: currentUser.name || '',
      email: currentUser.email || '',
      phone: currentUser.phone || '',
      address: {
        ...defaultAddress,
        ...userAddress
      },
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setLocation(currentUser.location || null);
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('address.')) {
      const addressField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };
  
  const handleLocationClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
          setSuccess('Location updated successfully!');
        },
        (error) => {
          console.error('Error getting location:', error);
          setError('Unable to retrieve your location. Please check your browser permissions.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === user.id);
      
      if (userIndex === -1) {
        setError('User not found');
        return;
      }

      // Prepare address object with all fields
      const updatedAddress = {
        street: formData.address.street || '',
        city: formData.address.city || '',
        state: formData.address.state || '',
        zipCode: formData.address.zipCode || '',
        country: formData.address.country || ''
      };

      // Update user profile data
      const updatedUser = {
        ...users[userIndex],
        name: formData.name,
        phone: formData.phone,
        address: updatedAddress,
        location: location || null
      };

      // Save updates
      users[userIndex] = updatedUser;
      saveUsers(users);
      
      // Update current user in both localStorage and state
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      
      // Clear any previous errors
      setError('');
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error('Update error:', err);
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === user.id);
      
      if (userIndex === -1) {
        setError('User not found');
        return;
      }

      // In a real app, verify current password first
      // For now, we'll just update the password
      users[userIndex] = {
        ...users[userIndex],
        password: formData.newPassword
      };

      // Save updates
      saveUsers(users);
      
      // Update current user in localStorage
      localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
      setUser(users[userIndex]);
      
      // Reset form
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      
      setSuccess('Password updated successfully!');
    } catch (err) {
      setError('Failed to update password. Please try again.');
      console.error('Password update error:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  if (!user) {
    return <div className="auth-container">Loading...</div>;
  }

  return (
    <div className="auth-container">
      <div className="auth-box account-box">
        <h2 className="auth-title">My Account</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="account-section">
          <div className="section-header">
            <h3>Profile Information</h3>
            {!isEditing ? (
              <button 
                className="edit-button"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
            ) : (
              <button 
                className="cancel-button"
                onClick={() => {
                  setIsEditing(false);
                  setError('');
                  setSuccess('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
          
          <form onSubmit={handleUpdateProfile} className="account-form">
            <div className="form-row">
              <div className="form-group half-width">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  disabled={!isEditing}
                  required
                />
              </div>
              <div className="form-group half-width">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  disabled={!isEditing}
                  placeholder="+1234567890"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <div className="email-display">
                {formData.email}
              </div>
              <div className="email-note">
                <i className="fas fa-info-circle"></i> Email address cannot be changed
              </div>
            </div>
            
            <div className="form-section">
              <h4>Address</h4>
              <div className="form-group">
                <label>Street Address</label>
                <input
                  type="text"
                  name="address.street"
                  value={formData.address.street}
                  onChange={handleChange}
                  className="form-input"
                  disabled={!isEditing}
                  placeholder="123 Main St"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group half-width">
                  <label>City</label>
                  <input
                    type="text"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    className="form-input"
                    disabled={!isEditing}
                    placeholder="New York"
                  />
                </div>
                <div className="form-group half-width">
                  <label>State/Province</label>
                  <input
                    type="text"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleChange}
                    className="form-input"
                    disabled={!isEditing}
                    placeholder="NY"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group half-width">
                  <label>ZIP/Postal Code</label>
                  <input
                    type="text"
                    name="address.zipCode"
                    value={formData.address.zipCode}
                    onChange={handleChange}
                    className="form-input"
                    disabled={!isEditing}
                    placeholder="10001"
                  />
                </div>
                <div className="form-group half-width">
                  <label>Country</label>
                  <input
                    type="text"
                    name="address.country"
                    value={formData.address.country}
                    onChange={handleChange}
                    className="form-input"
                    disabled={!isEditing}
                    placeholder="United States"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Your Location</label>
                <div className="location-container">
                  {location ? (
                    <div className="location-display">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>Lat: {location.latitude.toFixed(4)}, Lng: {location.longitude.toFixed(4)}</span>
                    </div>
                  ) : (
                    <div className="no-location">No location set</div>
                  )}
                  {isEditing && (
                    <button 
                      type="button" 
                      className="location-button"
                      onClick={handleLocationClick}
                    >
                      <i className="fas fa-location-arrow"></i> {location ? 'Update' : 'Set'} My Location
                    </button>
                  )}
                </div>
                <div className="location-note">
                  <i className="fas fa-info-circle"></i> Used for delivery and store locator
                </div>
              </div>
            </div>
            
            {isEditing && (
              <button type="submit" className="submit-btn">
                Save Changes
              </button>
            )}
          </form>
        </div>
        
        <div className="account-section">
          <div className="section-header">
            <h3>Password</h3>
            <button 
              type="button"
              className={`toggle-password-btn ${showChangePassword ? 'active' : ''}`}
              onClick={() => setShowChangePassword(!showChangePassword)}
            >
              {showChangePassword ? 'Hide' : 'Change Password'}
            </button>
          </div>
          
          {showChangePassword && (
            <form onSubmit={handleChangePassword} className="account-form">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="form-input"
                  required
                  minLength="6"
                />
              </div>
              
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-input"
                  required
                  minLength="6"
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Update Password
              </button>
            </form>
          )}
        </div>
        
        <div className="account-actions">
          <button 
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
