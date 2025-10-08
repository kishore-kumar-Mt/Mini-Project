import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaSearch, 
  FaShoppingCart, 
  FaUserAlt, 
  FaSignInAlt, 
  FaSignOutAlt, 
  FaBars, 
  FaTimes, 
  FaGamepad, 
  FaChartLine 
} from 'react-icons/fa';
import { getCurrentUser, logoutUser } from '../utils/userUtils';
import './Header.css';

function Header({ cartCount, search = '', onSearch, onCartClick, isSearching = false, isAuthenticated: propIsAuthenticated, onLogout }) {
  const [isAuthenticated, setIsAuthenticated] = useState(propIsAuthenticated || false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState(search || '');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Handle logout functionality
  const handleLogout = async (e) => {
    if (e) e.preventDefault();
    
    try {
      // Clear user data from localStorage
      logoutUser();
      
      // Update local state
      setIsAuthenticated(false);
      setCurrentUser(null);
      
      // Close mobile menu if open
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
      
      // Call the provided onLogout function if it exists
      if (typeof onLogout === 'function') {
        onLogout();
      }
      
      // Redirect to home page
      navigate('/');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  // Check authentication status when component mounts or prop changes
  useEffect(() => {
    const checkAuth = () => {
      const user = getCurrentUser();
      setIsAuthenticated(!!user);
      setCurrentUser(user);
    };
    
    checkAuth();
    
    // Set up storage event listener to detect auth changes in other tabs
    const handleStorageChange = () => {
      checkAuth();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [propIsAuthenticated]);
  // Sync search query with parent component
  useEffect(() => {
    setSearchQuery(search || '');
  }, [search]);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    // If input is cleared, clear the search
    if (!value.trim()) {
      onSearch('');
    }
  };
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  const clearSearch = (e) => {
    e.preventDefault();
    setSearchQuery('');
    onSearch('');
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Mobile Menu Button */}
        <button 
          className="menu-toggle" 
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/" className="logo" onClick={() => window.scrollTo(0, 0)}>
          <FaGamepad className="logo-icon" />
          <span>Nexus</span>Gaming
        </Link>

        {/* Navigation */}
        <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={toggleMenu}>
            Home
          </Link>
          <Link to="/compare" className="nav-link" onClick={toggleMenu}>
            <FaChartLine className="nav-icon" /> Compare
          </Link>
        </nav>

        {/* Search Bar */}
        <form 
          className={`search-container ${searchQuery ? 'has-value' : ''} ${isSearching ? 'searching' : ''}`} 
          onSubmit={handleSearch}
        >
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search GPUs..."
              value={searchQuery}
              onChange={handleInputChange}
              className="search-bar"
              disabled={isSearching}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
            />
            {isSearching ? (
              <div className="search-spinner"></div>
            ) : searchQuery ? (
              <button 
                type="button"
                className="clear-search" 
                onClick={(e) => {
                  e.stopPropagation();
                  setSearchQuery('');
                  onSearch('');
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            ) : null}
          </div>
        </form>

        {/* User Actions */}
        <div className="header-actions">
          {/* Always show profile button with consistent icon */}
          <Link 
            to={isAuthenticated ? "/account" : "/login"} 
            className="account-button" 
            aria-label="Profile" 
            title={isAuthenticated ? "My Profile" : "Login / Sign Up"}
            onClick={() => isMenuOpen && setIsMenuOpen(false)}
          >
            <FaUserAlt />
            <span className="auth-button-text">Profile</span>
          </Link>
          
          {/* Show logout button only when authenticated */}
          {isAuthenticated && (
            <button 
              className="auth-button" 
              onClick={handleLogout}
              title="Logout"
            >
              <FaSignOutAlt />
              <span className="auth-button-text">Logout</span>
            </button>
          )}
          <div 
            className="cart-button" 
            onClick={() => {
              navigate('/cart');
              if (isMenuOpen) setIsMenuOpen(false);
            }}
            title="View Cart"
          >
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount > 99 ? '99+' : cartCount}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
