import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProductCard.css';

const ProductCard = ({
  fallbackTitle = "Product Title",
  fallbackDiscount = "50% OFF",
  fallbackButtonText = "Shop Now",
}) => {
  const apiEndpoint = "https://ecomm-backend-latest-syi6.onrender.com/category";

  const [productData, setProductData] = useState({
    title: fallbackTitle,
    discount: fallbackDiscount,
    buttonText: fallbackButtonText,
    imageUrl: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProductData();
  }, []);

  const fetchProductData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(apiEndpoint);
      const content = response.data.content;

      if (content && content.length > 0 && content[0].products && content[0].products.length > 0) {
        const firstProduct = content[0].products[0];
        
        // Example discount calculation: Let's say discount = 50% OFF (static)
        // Or you can implement logic if price and original price available
        const discount = fallbackDiscount;

        setProductData({
          title: firstProduct.productName || fallbackTitle,
          discount: discount,
          buttonText: fallbackButtonText,
          imageUrl: firstProduct.productImageUrl || null,
          price: firstProduct.productPrice,
          description: firstProduct.productDescription,
          brand: firstProduct.brand,
          size: firstProduct.productSize,
        });
      } else {
        setError("No products found");
      }
    } catch (err) {
      console.error('Error fetching product data:', err);
      setError(err.message || 'Failed to fetch product data');
    } finally {
      setLoading(false);
    }
  };

  const handleShopNow = () => {
    console.log('Shop Now clicked for:', productData.title);
    // Add your navigation or click logic here
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={productData.imageUrl || "/Assets/Category-Section/cat1.jpg"} 
          alt={productData.title} 
          className="product-image"
        />
        <div className="product-overlay">
          <div className="product-content">
            <h2 className="product-title">
              {loading ? "Loading..." : productData.title}
            </h2>
            <div className="product-discount">
              {loading ? "..." : productData.discount}
            </div>
            <button 
              className="shop-button" 
              onClick={handleShopNow}
              disabled={loading}
            >
              {loading ? "Loading..." : productData.buttonText}
            </button>
          </div>
        </div>
      </div>

      {/* Optional: Show extra info if you want */}
      {!loading && !error && (
        <div className="product-details">
          <p><strong>Brand:</strong> {productData.brand}</p>
          <p><strong>Price:</strong> ₹{productData.price}</p>
          <p><strong>Description:</strong> {productData.description}</p>
          <p><strong>Size:</strong> {productData.size || 'N/A'}</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  );
};

export default ProductCard;