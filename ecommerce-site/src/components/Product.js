import React from 'react';
import './Product.css';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaStar, FaRegStar } from 'react-icons/fa';

function Product({ product, addToCart, children }) {
  const navigate = useNavigate();
  
  // Generate random rating between 3.5 and 5
  const rating = (Math.random() * 1.5 + 3.5).toFixed(1);
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  // Format price with commas
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (addToCart) {
      addToCart(product);
    }
  };

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-image" 
          loading="lazy"
        />

      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price" style={{ textAlign: 'center' }}>{formattedPrice}</div>
      </div>
    </div>
  );
}

export default Product;
