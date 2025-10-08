import React, { useState } from 'react';
import './ProductCarousel.css';

function ProductCarousel({ products }) {
  const [current, setCurrent] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [products.length]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % products.length);
  };
  const prev = () => {
    setCurrent((prev) => (prev - 1 + products.length) % products.length);
  };

  const product = products[current];

  return (
    <div className="product-carousel">
      <div className="carousel-track">
        <div className="carousel-card" key={product.id}>
          <img src={product.image} alt={product.title} />
          <div className="carousel-title">{product.title}</div>
        </div>
      </div>
    </div>
  );
}

export default ProductCarousel;
