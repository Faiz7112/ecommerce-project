import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [debounceTimeout, setDebounceTimeout] = useState(null);

  const apiEndpoint = 'https://ecomm-backend-latest-syi6.onrender.com/product/search'; // Hardcoded API URL

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Clear the previous debounce timeout
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    // Set a new debounce timeout to delay the API call
    const timeout = setTimeout(() => {
      fetchSuggestions(value);
    }, 500); // Delay API call by 500ms

    setDebounceTimeout(timeout);
  };

  // Fetch search suggestions based on user input
  const fetchSuggestions = async (query) => {
    if (!query.trim()) return; // Don't search if the query is empty

    setIsLoading(true);
    setError(null);
    setShowSuggestions(true); // Show suggestions box

    try {
      const response = await axios.get(`${apiEndpoint}?keyword=${query}&page=0&size=5&sort=productName,desc`);
      setResults(response.data.content); // Set search results
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle suggestion click (user selects a suggestion)
  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.productName); // Set the query to the selected suggestion
    setShowSuggestions(false); // Hide the suggestions box
  };

  // Handle the search when user presses Enter
  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setShowSuggestions(false); // Hide suggestions box

    try {
      const response = await axios.get(`${apiEndpoint}?keyword=${query}&page=0&size=5&sort=productName,desc`);
      setResults(response.data.content); // Set search results
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  // Hide suggestions if the user clicks outside of the search bar
  const handleOutsideClick = (e) => {
    if (!e.target.closest('.search-bar')) {
      setShowSuggestions(false);
    }
  };

  // Event listener for outside clicks
  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={() => setShowSuggestions(true)} // Show suggestions when input is focused
        placeholder="Search for products..."
        className="search-input"
      />
      <button onClick={handleSearch} disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>

      {error && <div className="error-message">{error}</div>}

      {/* Suggestion Box */}
      {showSuggestions && query && (
        <div className="suggestions-box">
          {isLoading ? (
            <div>Loading...</div>
          ) : results.length > 0 ? (
            results.map((product, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSuggestionClick(product)}
              >
                <img
                  src={product.productImageUrl}
                  alt={product.productName}
                  className="suggestion-image"
                />
                <p>{product.productName}</p> {/* Only show product name */}
              </div>
            ))
          ) : (
            <div>No results found</div>
          )}
        </div>
      )}

      <div className="results">
        {results.length > 0 && !showSuggestions ? (
          results.map((product, index) => (
            <div key={index} className="result-item">
              {/* <img
                src={product.productImageUrl}
                alt={product.productName}
                className="product-image"
              /> */}
              <h3>{product.productName}</h3> {/* Only show product name */}
              <p className="product-price">₹{product.productPrice}</p>
              <p className="product-brand">Brand: {product.brand}</p>
            </div>
          ))
        ) : null}
      </div>
    </div>
  );
};

export default SearchBar;
