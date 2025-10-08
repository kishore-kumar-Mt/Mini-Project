import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaArrowLeft, FaStar, FaRegStar, FaTrophy, FaBolt, FaTachometerAlt, FaMemory, FaThermometerHalf, FaTruck, FaShieldAlt, FaChartLine, FaGamepad } from 'react-icons/fa';
import { MdSpeed, MdElectricBolt } from 'react-icons/md';
import './ProductDetail.css';

function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  // Generate multiple views of the same product image
  const images = [
    product.image, // Main product image
    product.image, // Front view
    product.image, // Side view
    product.image, // Back view
    product.image  // Detail view
  ];
  
  const [currentImg, setCurrentImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };
  
  // Generate star rating (4.5 out of 5)
  const renderRating = () => {
    const stars = [];
    const rating = 4.5;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="star-icon filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStar key={i} className="star-icon half" />);
      } else {
        stars.push(<FaRegStar key={i} className="star-icon" />);
      }
    }
    return stars;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="product-detail-container">
      <div className="product-detail-content">
        <div className="product-detail-gallery">
          <div 
            className={`main-image-container ${isZoomed ? 'zoomed' : ''}`}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img 
              className="main-image" 
              src={images[currentImg]} 
              alt={product.title}
              style={{
                transform: isZoomed 
                  ? `scale(2) translate(${-zoomPosition.x + 50}%, ${-zoomPosition.y + 50}%)` 
                  : 'scale(1)'
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/500x350/1a1a1a/39ff14?text=GPU+Image';
              }}
            />
            <div className="image-overlay">
              <span>{isZoomed ? 'Click to zoom out' : 'Click to zoom in'}</span>
            </div>
          </div>
          
          <div className="thumbnail-list">
            {images.map((img, i) => (
              <div 
                key={i} 
                className={`thumbnail-container ${i === currentImg ? 'active' : ''}`}
                onClick={() => setCurrentImg(i)}
              >
                <img
                  className="thumbnail"
                  src={img}
                  alt={`${product.title} view ${i + 1}`}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/100x70/1a1a1a/39ff14?text=GPU';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="product-detail-info">
          <div className="product-header">
            <h1>{product.title}</h1>
            <div className="product-detail-price">
              <span className="current-price">₹{product.price.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="product-detail-desc">
            <p>{product.description}</p>
            <div className="delivery-info">
              <div className="delivery-option">
                <FaTruck className="delivery-icon" />
                <div>
                  <div className="delivery-title">Free Delivery</div>
                  <div className="delivery-subtitle">Delivered in a week</div>
                </div>
              </div>
              <div className="delivery-option">
                <FaShieldAlt className="delivery-icon" />
                <div>
                  <div className="delivery-title">3 Year Warranty</div>
                  <div className="delivery-subtitle">1 Year Manufacturer Warranty</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="product-detail-highlights">
            <h3><FaBolt className="section-icon" /> Key Features</h3>
            <ul>
              <li><FaTrophy /> NVIDIA Ampere Architecture</li>
              <li><MdSpeed /> {Math.round(Math.random() * 2 + 1)}x Faster Ray Tracing</li>
              <li><FaMemory /> {Math.round(Math.random() * 4 + 8)}GB GDDR6 Memory</li>
              <li><MdElectricBolt /> {Math.round(Math.random() * 150 + 150)}W Power Consumption</li>
              <li><FaTachometerAlt /> Boost Clock: {Math.round(Math.random() * 500 + 1500)} MHz</li>
              <li><FaThermometerHalf /> Advanced Cooling Solution</li>
            </ul>
          </div>
          
          <div className="performance-container">
            <div className="benchmark-box">
              <h3><FaChartLine className="section-icon" /> Performance Benchmarks</h3>
              <div className="benchmark-details">
                <div className="benchmark-item">
                  <div>3DMark Time Spy</div>
                  <div className="benchmark-score">{Math.round(Math.random() * 5000 + 10000)}</div>
                </div>
                <div className="benchmark-item">
                  <div>4K Gaming (Avg FPS)</div>
                  <div className="benchmark-score">{Math.round(Math.random() * 30 + 60)} FPS</div>
                </div>
                <div className="benchmark-item">
                  <div>Ray Tracing</div>
                  <div className="benchmark-score">
                    {Math.round(Math.random() * 30 + 40)} FPS
                    <span className="benchmark-note">(4K Ultra, RT On)</span>
                  </div>
                </div>
                <div className="benchmark-item">
                  <div>Power Efficiency</div>
                  <div className="benchmark-score">
                    {Math.round(Math.random() * 10 + 5)}%
                    <span className="benchmark-note">vs previous gen</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="game-performance-box">
              <h3><FaGamepad className="section-icon" /> Game Performance</h3>
              <div className="game-performance-grid">
                <div className="game-performance-item">
                  <div className="game-title">GTA V</div>
                  <div className="game-fps">{Math.floor(Math.random() * 30) + 90} FPS</div>
                  <div className="game-settings">1440p Ultra</div>
                </div>
                <div className="game-performance-item">
                  <div className="game-title">Red Dead Redemption 2</div>
                  <div className="game-fps">{Math.floor(Math.random() * 25) + 70} FPS</div>
                  <div className="game-settings">1440p Ultra</div>
                </div>
                <div className="game-performance-item">
                  <div className="game-title">Spider-Man Remastered</div>
                  <div className="game-fps">{Math.floor(Math.random() * 20) + 80} FPS</div>
                  <div className="game-settings">1440p Very High</div>
                </div>
                <div className="game-performance-item">
                  <div className="game-title">God of War</div>
                  <div className="game-fps">{Math.floor(Math.random() * 25) + 75} FPS</div>
                  <div className="game-settings">1440p Original</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              <button 
                className="quantity-btn" 
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <input 
                type="number" 
                id="quantity" 
                min="1" 
                max="10" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                aria-label="Product quantity"
              />
              <button 
                className="quantity-btn" 
                onClick={() => setQuantity(prev => Math.min(10, prev + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>
          
          <div className="product-detail-actions">
            <button 
              className="add-to-cart-btn" 
              onClick={() => { 
                addToCart({...product, quantity}); 
                navigate('/cart'); 
              }}
              aria-label="Add to cart"
            >
              <FaShoppingCart className="btn-icon" />
              Add to Cart
            </button>
            <button 
              className="buy-now-btn"
              onClick={() => {
                addToCart({...product, quantity});
                navigate('/checkout');
              }}
              aria-label="Buy now"
            >
              Buy Now
            </button>
          </div>
          
          <div className="product-meta">
            <div className="meta-item">
              <span className="meta-label">SKU:</span>
              <span className="meta-value">GPU{Math.floor(10000 + Math.random() * 90000)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Category:</span>
              <span className="meta-value">Graphics Cards</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Warranty:</span>
              <span className="meta-value">3 Years</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
