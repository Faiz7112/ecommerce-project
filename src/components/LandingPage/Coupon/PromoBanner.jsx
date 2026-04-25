import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PromoBanner.css';

const PromoBanner = () => {
  const [promoData, setPromoData] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    const fetchPromoData = async () => {
      try {
        const response = await axios.get(
          'https://ecomm-backend-latest-syi6.onrender.com/couponcentral?size=2&page=0'
        );
        if (response.data && response.data.content) {
          setPromoData(response.data.content);
        }
      } catch (error) {
        console.error('Error fetching promo data:', error);
      }
    };

    fetchPromoData();
  }, []);

  const handleCopyCode = async (code, index) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (promoData.length === 0) {
    return <div className="promo-banner">Loading...</div>;
  }

  const renderBanner = (promo, index) => {
    // Parse heading like "FLAT Rs200 OFF"
    const headingParts = promo.heading.split(' ');
    const discountText = headingParts[0] || '';
    const discountAmount = headingParts[1] ? headingParts[1].replace('Rs', '₹') : '';
    const discountSuffix = headingParts[2] || '';

    return (
      <div key={promo.couponId} className="promo-banner-single">
        <div className="banner-content">
          <div className="discount-section">
            <span className="discount-text">{discountText}</span>
            <span className="discount-amount">{discountAmount}</span>
            <span className="discount-suffix">{discountSuffix}</span>
            <div className="discount-subtitle">{promo.description}</div>
          </div>
          <div className="code-section">
            <div className="code-label">USE CODE:</div>
            <div className="code-container">
              <div className="promo-code">{promo.couponCode}</div>
              <button
                className="copy-button"
                onClick={() => handleCopyCode(promo.couponCode, index)}
                title="Copy code"
              >
                {copiedIndex === index ? '✓' : '📋'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="promo-banner-container">
      {promoData.map((promo, index) => renderBanner(promo, index))}
    </div>
  );
};

export default PromoBanner;
