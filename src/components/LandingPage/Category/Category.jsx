import React, { useEffect, useState } from 'react';
import './Category.css';

function Category() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://ecomm-backend-latest-syi6.onrender.com/shopbycategory')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch category banners');
        }
        return res.json();
      })
      .then((data) => {
        setCategories(data.content || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading categories...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <>
      <div className="t3">
        <img
          src="./public/Assets/Banners/ShopByCategoryHeading.webp"
          alt="Shop By Category"
        />
      </div>

      <div className="c2">
        {categories.map((item) => (
          <div key={item.id} className="category-card">
            <div className="category-image-container">
              <img
                src={item.imageUrl}
                alt={item.category}
                className="category-image"
              />
              <div className="category-overlay">
                <h3 className="category-heading">{item.heading}</h3>
                <p className="category-name">{item.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="coupon">
        <img
          src="./public/Assets/Banners/MoreKnockOutOffers.webp"
          alt="More KnockOut Offers"
        />
      </div>
    </>
  );
}

export default Category;
