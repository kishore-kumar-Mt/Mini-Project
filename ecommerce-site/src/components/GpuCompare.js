import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGamepad, FaStar, FaTachometerAlt, FaMicrochip, FaBatteryThreeQuarters, FaChartBar, FaTrophy } from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './GpuCompare.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const GpuCompare = ({ products }) => {
  const [gpu1, setGpu1] = useState('');
  const [gpu2, setGpu2] = useState('');
  const navigate = useNavigate();

  const product1 = products.find(p => p.id === parseInt(gpu1));
  const product2 = products.find(p => p.id === parseInt(gpu2));

  const getPerformanceDifference = (value1, value2, higherIsBetter = true) => {
    if (value1 === undefined || value2 === undefined) return { text: '', diff: 0, better: 'equal' };
    const diff = Math.round(((value1 - value2) / value2) * 100);
    
    if (higherIsBetter) {
      if (diff > 0) return { text: `${diff}% faster`, diff, better: 'first' };
      if (diff < 0) return { text: `${Math.abs(diff)}% faster`, diff: Math.abs(diff), better: 'second' };
    } else {
      if (diff > 0) return { text: `${diff}% higher`, diff, better: 'second' };
      if (diff < 0) return { text: `${Math.abs(diff)}% lower`, diff: Math.abs(diff), better: 'first' };
    }
    return { text: 'Same performance', diff: 0, better: 'equal' };
  };

  const generateBenchmarkData = (product) => {
    if (!product) return null;
    const baseScore = Math.round(product.price / 1000);
    return {
      timeSpy: Math.round(baseScore * 0.8),
      fireStrike: Math.round(baseScore * 1.2),
      fps4k: Math.round(baseScore * 0.5),
      fps1440p: Math.round(baseScore * 0.8),
      powerConsumption: Math.round(baseScore * 0.3),
      vram: Math.round(baseScore * 0.4)
    };
  };

  const bench1 = generateBenchmarkData(product1);
  const bench2 = generateBenchmarkData(product2);
  
  const perfDiff = getPerformanceDifference(
    bench1?.timeSpy || 0,
    bench2?.timeSpy || 0
  );

  // Determine the winning GPU
  const winningGpu = perfDiff.better === 'first' ? product1 : 
                    perfDiff.better === 'second' ? product2 : null;

  const renderBetterBadge = (isBetter, isFirst) => {
    if (isBetter === 'equal' || (isBetter === 'first' && !isFirst) || (isBetter === 'second' && isFirst)) {
      return null;
    }
    return <span className="better-badge">Better</span>;
  };

  return (
    <div className="compare-container">
      <div className="compare-header">
        <h2><FaGamepad className="header-icon" /> GPU Comparison Tool</h2>
        <p>Select two GPUs to compare their specifications and performance metrics</p>
      </div>
      
      <div className="compare-selectors">
        <div className="selector-container">
          <label>First GPU</label>
          <select value={gpu1} onChange={e => setGpu1(e.target.value)}>
            <option value="">Select GPU...</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>
        
        <div className="vs-container">
          <div className="gpu-image-container">
            {product1?.image && (
              <img 
                src={product1.image} 
                alt={product1.title} 
                className="gpu-image"
                onClick={() => window.open(product1.image, '_blank')}
              />
            )}
          </div>
          <div className="vs-circle">VS</div>
          <div className="gpu-image-container">
            {product2?.image && (
              <img 
                src={product2.image} 
                alt={product2.title} 
                className="gpu-image"
                onClick={() => window.open(product2.image, '_blank')}
              />
            )}
          </div>
        </div>
        
        <div className="selector-container">
          <label>Second GPU</label>
          <select value={gpu2} onChange={e => setGpu2(e.target.value)}>
            <option value="">Select GPU...</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>
      </div>

      {gpu1 && gpu2 && bench1 && bench2 && (
        <div className="compare-results">
          <div className="performance-chart">
            <h3><FaChartBar className="chart-icon" /> Performance Comparison</h3>
            <Bar 
              data={{
                labels: ['3DMark Time Spy', '4K FPS', '1440p FPS', 'VRAM (GB)', 'Power (W)'],
                datasets: [
                  {
                    label: product1?.title || 'GPU 1',
                    data: [
                      bench1.timeSpy,
                      bench1.fps4k,
                      bench1.fps1440p,
                      bench1.vram,
                      bench1.powerConsumption
                    ],
                    backgroundColor: 'rgba(57, 255, 20, 0.7)',
                    borderColor: 'rgba(57, 255, 20, 1)',
                    borderWidth: 1,
                  },
                  {
                    label: product2?.title || 'GPU 2',
                    data: [
                      bench2.timeSpy,
                      bench2.fps4k,
                      bench2.fps1440p,
                      bench2.vram,
                      bench2.powerConsumption
                    ],
                    backgroundColor: 'rgba(0, 150, 255, 0.7)',
                    borderColor: 'rgba(0, 150, 255, 1)',
                    borderWidth: 1,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top',
                    labels: {
                      color: '#e0e0e0',
                    }
                  },
                  tooltip: {
                    mode: 'index',
                    intersect: false,
                  },
                },
                scales: {
                  x: {
                    grid: {
                      color: 'rgba(255, 255, 255, 0.1)',
                    },
                    ticks: {
                      color: '#e0e0e0',
                    }
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: 'rgba(255, 255, 255, 0.1)',
                    },
                    ticks: {
                      color: '#e0e0e0',
                    }
                  },
                },
              }}
            />
          </div>
          
          {/* Winner Section */}
          {winningGpu && (
            <div className="winner-section">
              <div className="winner-badge">
                <FaTrophy className="trophy-icon" />
                <span>Performance Winner</span>
              </div>
              <div 
                className="winner-card"
                onClick={() => navigate(`/product/${winningGpu.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="winner-image-container">
                  <img 
                    src={winningGpu.image} 
                    alt={`${winningGpu.title} - Winner`}
                    className="winner-image"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent navigation when clicking the image
                      window.open(winningGpu.image, '_blank');
                    }}
                  />
                </div>
                <div className="winner-details">
                  <h4 className="winner-title">{winningGpu.title} <span className="view-details">View Details →</span></h4>
                  <p className="winner-stats">
                    <span className="stat">
                      <FaTachometerAlt /> {winningGpu === product1 ? bench1.timeSpy : bench2.timeSpy} Points
                    </span>
                    <span className="stat">
                      <FaGamepad /> {winningGpu === product1 ? bench1.fps4k : bench2.fps4k} FPS @ 4K
                    </span>
                    <span className="stat">
                      <FaMicrochip /> {winningGpu === product1 ? bench1.vram : bench2.vram}GB VRAM
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
          <div className="results-header">
            <h3>Performance Comparison</h3>
            <div className="results-summary">
              {gpu1 && gpu2 && bench1 && bench2 && (
                <div>
                  <div className="summary-item">
                    <FaStar className="summary-icon" />
                    <div className="summary-text">
                      <span className="summary-title">Performance:</span>
                      <span className="summary-value">
                        {perfDiff.better === 'first' ? product1.title : product2.title} is {perfDiff.text}
                      </span>
                      {perfDiff.diff > 0 && (
                        <span className="summary-detail">
                          ({perfDiff.better === 'first' ? product1.title : product2.title} scores {Math.max(bench1?.timeSpy, bench2?.timeSpy)} vs {Math.min(bench1?.timeSpy, bench2?.timeSpy)} in 3DMark Time Spy)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="summary-item">
                    <FaGamepad className="summary-icon" />
                    <div className="summary-text">
                      <span className="summary-title">Gaming:</span>
                      <span className="summary-value">
                        {perfDiff.better === 'first' ? product1.title : product2.title} offers better FPS
                      </span>
                      {perfDiff.diff > 0 && (
                        <span className="summary-detail">
                          ({Math.max(bench1?.fps1440p, bench2?.fps1440p)} vs {Math.min(bench1?.fps1440p, bench2?.fps1440p)} FPS at 1440p)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="summary-item">
                    <FaBatteryThreeQuarters className="summary-icon" />
                    <div className="summary-text">
                      <span className="summary-title">Power Efficiency:</span>
                      <span className="summary-value">
                        {bench1?.powerConsumption < bench2?.powerConsumption ? product1.title : product2.title} is more power efficient
                      </span>
                      <span className="summary-detail">
                        ({Math.min(bench1?.powerConsumption, bench2?.powerConsumption)}W vs {Math.max(bench1?.powerConsumption, bench2?.powerConsumption)}W TDP)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="comparison-grid">
            <div className="gpu-specs">
              {gpu1 && (
                <div className="gpu-card">
                  <h4>{product1?.title}</h4>
                  {renderBetterBadge(perfDiff.better, true)}
                  <div className="spec-item">
                    <FaTachometerAlt className="spec-icon" />
                    <div>
                      <div className="spec-value">{bench1?.timeSpy || 'N/A'}</div>
                      <div className="spec-label">3DMark Time Spy</div>
                    </div>
                  </div>
                  <div className="spec-item">
                    <FaGamepad className="spec-icon" />
                    <div>
                      <div className="spec-value">{bench1?.fps4k || 'N/A'} FPS</div>
                      <div className="spec-label">4K Gaming</div>
                    </div>
                  </div>
                  <div className="spec-item">
                    <FaMicrochip className="spec-icon" />
                    <div>
                      <div className="spec-value">{bench1?.vram || 'N/A'} GB</div>
                      <div className="spec-label">VRAM</div>
                    </div>
                  </div>
                  <div className="spec-item">
                    <FaBatteryThreeQuarters className="spec-icon" />
                    <div>
                      <div className="spec-value">{bench1?.powerConsumption || 'N/A'}W</div>
                      <div className="spec-label">TDP</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="vs-divider">
              <div className="vs-line"></div>
              <div className="vs-text">VS</div>
              <div className="vs-line"></div>
            </div>

            <div className="gpu-specs">
              {gpu2 && (
                <div className="gpu-card">
                  <h4>{product2?.title}</h4>
                  {renderBetterBadge(perfDiff.better, false)}
                  <div className="spec-item">
                    <FaTachometerAlt className="spec-icon" />
                    <div>
                      <div className="spec-value">{bench2?.timeSpy || 'N/A'}</div>
                      <div className="spec-label">3DMark Time Spy</div>
                    </div>
                  </div>
                  <div className="benchmark-value">
                    {bench1?.powerConsumption}W
                  </div>
                </div>
              )}
              {gpu2 && (
                <div className="benchmark-value">
                  {bench2?.powerConsumption}W
                </div>
              )}
              <div className="benchmark-row">
                <span className="benchmark-label">VRAM {bench1 && bench2 && renderBetterBadge(perfDiff.better, true)}</span>
                {gpu1 && (
                  <div className="benchmark-value">
                    {bench1?.vram} GB
                  </div>
                )}
                {gpu2 && (
                  <div className="benchmark-value">
                    {bench2?.vram} GB
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GpuCompare;
