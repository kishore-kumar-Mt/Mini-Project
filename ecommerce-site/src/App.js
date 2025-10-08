import React, { useState, useEffect } from 'react';
import { viewUserData } from './utils/viewUserData';
import './App.css';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import GpuCompare from './components/GpuCompare';
import Login from './components/Login';
import Register from './components/Register';
import Account from './components/Account';
import ClearUsers from './utils/ClearUsers';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { FaGamepad, FaHeadset, FaMicrochip, FaMemory } from 'react-icons/fa';

// Add a custom scrollbar style
const injectScrollbarStyle = `
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: rgba(30, 30, 30, 0.8);
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--neon-green);
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #2ecc40;
  }
`;

// Create a style element for the scrollbar
const styleElement = document.createElement('style');
styleElement.textContent = injectScrollbarStyle;
document.head.appendChild(styleElement);


const SAMPLE_PRODUCTS = [
  // All GPUs set to 4GB in their description below
  {
    id: 1,
    title: 'GeForce RTX 5090',
    description: '4GB GDDR6, Flagship next-gen performance GPU.',
    price: 249999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 2,
    title: 'GeForce RTX 5080',
    description: '4GB GDDR6, High-end next-gen gaming GPU.',
    price: 199999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 3,
    title: 'GeForce RTX 4090',
    description: '4GB GDDR6, Ray Tracing, DLSS 3.',
    price: 179999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: 'https://gpu.userbenchmark.com/Nvidia-RTX-4090/Rating/4127'
    }
  },
  {
    id: 4,
    title: 'GeForce RTX 4080',
    description: '4GB GDDR6, 4K Gaming, DLSS 3.',
    price: 129999,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 5,
    title: 'GeForce RTX 4070',
    description: '4GB GDDR6, Efficient Gaming.',
    price: 89999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 6,
    title: 'GeForce RTX 4060',
    description: '4GB GDDR6, Mainstream Gaming.',
    price: 49999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 7,
    title: 'GeForce RTX 3050',
    description: '4GB GDDR6, Entry-level RTX performance.',
    price: 34999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: '31% (110th of 452)',
      effectiveSpeed: '31%',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: 'https://gpu.userbenchmark.com/Nvidia-RTX-3050/Rating/4127'
    }
  },
  {
    id: 8,
    title: 'GeForce RTX 3090',
    description: '4GB GDDR6, Ultimate 8K Gaming.',
    price: 119999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 9,
    title: 'GeForce RTX 3080 Ti',
    description: '4GB GDDR6, Enthusiast Gaming.',
    price: 99999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 10,
    title: 'GeForce RTX 3080',
    description: '4GB GDDR6, 4K Gaming.',
    price: 79999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 11,
    title: 'GeForce RTX 3070 Ti',
    description: '4GB GDDR6, High FPS Gaming.',
    price: 69999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 12,
    title: 'GeForce RTX 3070',
    description: '4GB GDDR6, Great for QHD.',
    price: 59999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 13,
    title: 'GeForce RTX 3060 Ti',
    description: '4GB GDDR6, Value Performance.',
    price: 49999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 14,
    title: 'GeForce RTX 3060',
    description: '4GB GDDR6, Mainstream Power.',
    price: 39999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 15,
    title: 'NVIDIA TITAN RTX',
    description: '4GB GDDR6, AI & Deep Learning.',
    price: 199999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 16,
    title: 'GeForce RTX 2080 Ti',
    description: '4GB GDDR6, 4K Gaming.',
    price: 79999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 17,
    title: 'GeForce RTX 2080 SUPER',
    description: '4GB GDDR6, Supercharged.',
    price: 69999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 18,
    title: 'GeForce RTX 2080',
    description: '4GB GDDR6, Ray Tracing.',
    price: 64999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 19,
    title: 'GeForce RTX 2070 SUPER',
    description: '4GB GDDR6, Supercharged.',
    price: 59999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 20,
    title: 'GeForce RTX 2070',
    description: '4GB GDDR6, VR Ready.',
    price: 54999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 21,
    title: 'GeForce RTX 2060 SUPER',
    description: '8GB GDDR6, Great Value.',
    price: 44999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 22,
    title: 'GeForce RTX 2060',
    description: '4GB GDDR6, Entry Ray Tracing.',
    price: 39999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 23,
    title: 'GeForce GTX 1660',
    description: '4GB GDDR6, Great 1080p Gaming.',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 24,
    title: 'NVIDIA TITAN X',
    description: '4GB GDDR6, Ultimate Power.',
    price: 149999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 25,
    title: 'GeForce GTX 1080 Ti',
    description: '4GB GDDR6, High-End Gaming.',
    price: 39999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 26,
    title: 'GeForce GTX 1080',
    description: '4GB GDDR6, VR Ready.',
    price: 34999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 27,
    title: 'GeForce GTX 1070',
    description: '4GB GDDR6, Great 1440p Gaming.',
    price: 29999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 28,
    title: 'GeForce GTX 1060',
    description: '4GB GDDR6, Popular 1080p Card.',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 29,
    title: 'GeForce GTX 1050 Ti',
    description: '4GB GDDR6, Budget Gaming.',
    price: 14999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 30,
    title: 'GeForce GTX 1050',
    description: '4GB GDDR6, Entry Gaming.',
    price: 9999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 31,
    title: 'GeForce GT 1030',
    description: '4GB GDDR6, Basic Display Card.',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 32,
    title: 'Quadro RTX A6000',
    description: '4GB GDDR6, Workstation Power.',
    price: 329999,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 33,
    title: 'Quadro RTX 8000',
    description: '4GB GDDR6, Pro Visualization.',
    price: 299999,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 34,
    title: 'Quadro RTX 6000',
    description: '4GB GDDR6, Advanced Workstation.',
    price: 249999,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  {
    id: 35,
    title: 'Quadro RTX 5000',
    description: '4GB GDDR6, Workstation Graphics.',
    price: 199999,
    image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80',
    benchmark: {
      averageBench: 'N/A',
      effectiveSpeed: 'N/A',
      avg3DMark: 'N/A',
      avgFPS: 'N/A',
      power: 'N/A',
      url: '#'
    }
  },
  { id: 14, title: 'GeForce RTX 3060', description: '4GB GDDR6, Mainstream Power.', price: 39999, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 15, title: 'NVIDIA TITAN RTX', description: '4GB GDDR6, AI & Deep Learning.', price: 199999, image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80' },
  { id: 16, title: 'GeForce RTX 2080 Ti', description: '4GB GDDR6, 4K Gaming.', price: 79999, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' },
  { id: 17, title: 'GeForce RTX 2080 SUPER', description: '4GB GDDR6, Supercharged.', price: 69999, image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { id: 18, title: 'GeForce RTX 2080', description: '4GB GDDR6, Ray Tracing.', price: 64999, image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80' },
  { id: 19, title: 'GeForce RTX 2070 SUPER', description: '4GB GDDR6, Supercharged.', price: 59999, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 20, title: 'GeForce RTX 2070', description: '4GB GDDR6, VR Ready.', price: 54999, image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80' },
  { id: 21, title: 'GeForce RTX 2060 SUPER', description: '8GB GDDR6, Great Value.', price: 44999, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' },
  { id: 22, title: 'GeForce RTX 2060', description: '4GB GDDR6, Entry Ray Tracing.', price: 39999, image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { id: 23, title: 'GeForce GTX 1660', description: '4GB GDDR6, Great 1080p Gaming.', price: 24999, image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80' },
  { id: 24, title: 'NVIDIA TITAN X', description: '4GB GDDR6, Ultimate Power.', price: 149999, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 25, title: 'GeForce GTX 1080 Ti', description: '4GB GDDR6, High-End Gaming.', price: 39999, image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80' },
  { id: 26, title: 'GeForce GTX 1080', description: '4GB GDDR6, VR Ready.', price: 34999, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' },
  { id: 27, title: 'GeForce GTX 1070', description: '4GB GDDR6, Great 1440p Gaming.', price: 29999, image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { id: 28, title: 'GeForce GTX 1060', description: '4GB GDDR6, Popular 1080p Card.', price: 24999, image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80' },
  { id: 29, title: 'GeForce GTX 1050 Ti', description: '4GB GDDR6, Budget Gaming.', price: 14999, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 30, title: 'GeForce GTX 1050', description: '4GB GDDR6, Entry Gaming.', price: 9999, image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80' },
  { id: 31, title: 'GeForce GT 1030', description: '4GB GDDR6, Basic Display Card.', price: 5999, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' },
  { id: 32, title: 'Quadro RTX A6000', description: '4GB GDDR6, Workstation Power.', price: 329999, image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { id: 33, title: 'Quadro RTX 8000', description: '4GB GDDR6, Pro Visualization.', price: 299999, image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80' },
  { id: 34, title: 'Quadro RTX 6000', description: '4GB GDDR6, Advanced Workstation.', price: 249999, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 35, title: 'Quadro RTX 5000', description: '4GB GDDR6, Workstation Graphics.', price: 199999, image: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80' },
];

function AppContent() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  
  const handleLogin = (token) => {
    setIsAuthenticated(true);
    localStorage.setItem('isLoggedIn', 'true');
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    navigate('/login');
  };
  const searchCache = React.useRef({});
  const searchTimeout = React.useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Search function with debouncing and caching
  const performSearch = React.useCallback((query) => {
    if (!query.trim()) {
      setSearchResults(SAMPLE_PRODUCTS);
      return;
    }
    
    // Check cache first
    if (searchCache.current[query]) {
      setSearchResults(searchCache.current[query]);
      return;
    }
    
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const results = SAMPLE_PRODUCTS.filter(p => 
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );
      
      // Cache results
      searchCache.current[query] = results;
      setSearchResults(results);
      setIsSearching(false);
    }, 300);
  }, []);
  
  // Handle search input change with debouncing
  const handleSearch = React.useCallback((query) => {
    setSearch(query);
    
    // Update URL
    navigate(query ? `/?q=${encodeURIComponent(query)}` : '/', { replace: true });
    
    // Clear previous timeout
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }
    
    // Set new timeout for search
    searchTimeout.current = setTimeout(() => {
      performSearch(query);
    }, 300);
  }, [navigate, performSearch]);
  
  // Initial load and URL handling
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get('q') || '';
    setSearch(searchQuery);
    
    // Only perform search if we're on the home page and authenticated
    if (location.pathname === '/home' || (location.pathname === '/' && isAuthenticated)) {
      performSearch(searchQuery);
    }
    
    // Redirect to login if not authenticated and trying to access protected routes
    if (!isAuthenticated && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [location.search, location.pathname, performSearch, isAuthenticated, navigate]);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);
      if (found) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    setCart(prev => 
      prev.map(item => 
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  // Check if we should show the header
  const showHeader = isAuthenticated && location.pathname !== '/login';

  return (
    <div className="App">
      {showHeader && (
        <Header
          cartCount={cart.reduce((acc, item) => acc + item.qty, 0)}
          search={search}
          onSearch={handleSearch}
          onCartClick={() => navigate('/cart')}
          isSearching={isSearching}
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
        />
      )}
      <div className={`main-content ${!showHeader ? 'no-header' : ''}`}>
      <Routes>
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Navigate to="/home" replace />
            )
          }
        />
        <Route
          path="/home"
          element={
            isAuthenticated ? (
              <ProductList
                products={searchResults}
                addToCart={addToCart}
                linkToDetail={true}
                searchQuery={search}
                isLoading={isSearching}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/home" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/cart"
          element={
            <Cart 
              cartItems={cart} 
              removeFromCart={removeFromCart} 
              updateQuantity={updateQuantity} 
            />
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetail products={SAMPLE_PRODUCTS} addToCart={addToCart} />}
        />
        <Route
          path="/compare"
          element={<GpuCompare products={SAMPLE_PRODUCTS} />}
        />
        <Route
          path="/account"
          element={
            isAuthenticated ? (
              <Account />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/clear-users"
          element={
            <ClearUsers />
          }
        />
      </Routes>
      </div>
    </div>
  );
}

function App() {
  // Log user data on initial load
  useEffect(() => {
    console.log('App loaded. User data:');
    viewUserData();
  }, []);
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
