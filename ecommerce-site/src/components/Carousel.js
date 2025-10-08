import React, { useState, useEffect } from 'react';
import './Carousel.css';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80', // RTX 5090
    title: 'New Release: GeForce RTX 5090',
    subtitle: 'Experience Next-Gen Gaming Performance',
    highlight: 'Just Launched!'
  },
  {
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80', // RTX 3080 Ti
    title: 'Discount: RTX 3080 Ti',
    subtitle: 'Save ₹10,000 on RTX 3080 Ti',
    highlight: 'Limited Time Offer!'
  },
  {
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80', // Quadro RTX A6000
    title: 'New Release: Quadro RTX A6000',
    subtitle: 'Ultimate Workstation Power',
    highlight: 'Now Available!'
  },
  {
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80', // GTX 1660
    title: 'Discount: GeForce GTX 1660',
    subtitle: 'Best Budget Gaming Card',
    highlight: '20% OFF!'
  },
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      {slides.map((slide, idx) => (
        <div key={idx} className={`carousel-slide${idx === current ? ' active' : ''}`}>
          <img src={slide.image} alt={slide.title} />
          <div className="carousel-caption">
            <div className="carousel-highlight">{slide.highlight}</div>
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
          </div>
        </div>
      ))}
      <div className="carousel-indicators">
        {slides.map((_, idx) => (
          <span
            key={idx}
            className={idx === current ? 'dot active' : 'dot'}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
