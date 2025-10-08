import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft } from 'react-icons/fa';

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  
  const handleContinueShopping = () => {
    navigate('/'); // Navigate to the home page
  };
  
  const handleQuantityChange = (id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      const newQty = item.qty + change;
      if (newQty >= 1) {  // Changed from > 0 to >= 1 to prevent going below 1
        updateQuantity(id, newQty);
      }
      // Removed the else clause that was removing the item when quantity would go to 0
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <span className="item-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</span>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button 
            className="continue-shopping"
            onClick={handleContinueShopping}
          >
            <FaArrowLeft style={{ marginRight: '8px' }} />
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="item-details">
                  <h3 className="item-title">{item.title}</h3>
                  <div className="item-price">{formatPrice(item.price)}</div>
                  <div className="item-actions">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="quantity">{item.qty}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <FaPlus size={10} />
                    </button>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
                <div className="item-subtotal">
                  {formatPrice(item.price * item.qty)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
