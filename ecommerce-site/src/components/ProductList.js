import React, { useState, useEffect } from 'react';
import Product from './Product';
import './ProductList.css';
import { FaGamepad, FaRocket, FaTrophy, FaStar, FaSearch } from 'react-icons/fa';

function ProductList({ products, addToCart, title = 'Featured Products', searchQuery = '', isLoading = false }) {
  const [initialLoad, setInitialLoad] = useState(true);
  
  // Check if we're showing search results
  const isSearchResults = searchQuery && searchQuery.trim() !== '';
  
  // Handle initial load effect
  useEffect(() => {
    if (initialLoad) {
      const timer = setTimeout(() => {
        setInitialLoad(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [initialLoad]);
  
  // Feature highlights for the hero section
  const features = [
    { icon: <FaRocket />, text: 'Next-Gen Performance' },
    { icon: <FaGamepad />, text: 'Pro Gaming Ready' },
    { icon: <FaTrophy />, text: 'Award-Winning Hardware' },
    { icon: <FaStar />, text: 'Premium Quality' }
  ];

  if (isLoading || initialLoad) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading {searchQuery ? 'Search Results' : 'Gaming Gear'}...</p>
      </div>
    );
  }

  return (
    <div className="gaming-store">
      {isSearchResults ? (
        <div className="search-results-header">
          <h1>Search Results</h1>
          <p className="search-query">
            <FaSearch className="search-icon" />
            <span>"{searchQuery}"</span>
            <span className="results-count">{products.length} {products.length === 1 ? 'result' : 'results'} found</span>
          </p>
        </div>
      ) : (
        <>
          {!searchQuery && (
            <section className="hero-section">
              <div className="hero-content">
                <h1>Elevate Your Gaming</h1>
                <p>Discover the ultimate gaming hardware for the competitive edge</p>
                <div className="feature-highlights">
                  {features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-icon">{feature.icon}</span>
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
      
      {/* Products Grid */}
      <section className="products-section">
        <h2 className="section-title">
          <span>{title}</span>
        </h2>
        <div className="product-grid product-list">
          {products.length === 0 ? (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            products.map((product, index) => (
              <div 
                key={product.id}
                className="product-item"
                style={{
                  animation: `fadeIn 0.3s ease-out ${index * 0.05}s forwards`,
                  opacity: 0
                }}
              >
                <Product
                  product={product}
                  addToCart={addToCart}
                />
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default ProductList;
