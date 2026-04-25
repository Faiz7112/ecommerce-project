import './PromoBanner.css';

const PromoBanner = ({ 
  discountAmount = "₹100", 
  discountText = "FLAT", 
  subtitle = "On All Products", 
  promoCode = "MYNTRA100",
  codeLabel = "USE CODE:"
}) => {
  return (
    <div className="promo-banner">
      <div className="banner-content">
        <div className="discount-section">
          <span className="discount-text">{discountText}</span>
          <span className="discount-amount">{discountAmount}</span>
          <span className="discount-suffix">OFF*</span>
          <div className="discount-subtitle">{subtitle}</div>
        </div>
        <div className="code-section">
          <div className="code-label">{codeLabel}</div>
          <div className="promo-code">{promoCode}</div>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;