import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [navData, setNavData] = useState([]);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [loadingNav, setLoadingNav] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef(null);
  const searchRef = useRef(null); // 🔹 NEW REF for search area

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setLoggedInUser(JSON.parse(storedUser));
      } catch {
        setLoggedInUser(null);
      }
    } else {
      setLoggedInUser(null);
    }
    setProfileDropdown(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setLoggedInUser(null);
    setProfileDropdown(false);
    navigate('/login');
  };

  useEffect(() => {
    const fetchNav = async () => {
      setLoadingNav(true);
      try {
        const { data } = await axios.get('https://ecomm-backend-latest-syi6.onrender.com/navitems');
        setNavData(data);
      } catch (err) {
        console.error('Nav fetch err', err);
      } finally {
        setLoadingNav(false);
      }
    };
    fetchNav();
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!searchQuery.trim()) {
        setSearchSuggestions([]);
        return;
      }

      try {
        const res = await axios.get(
          `https://ecomm-backend-latest-syi6.onrender.com/product/search?keyword=${encodeURIComponent(searchQuery)}&page=0&size=5&sort=productName`
        );
        const productTitles = res.data?.content?.map((p) => ({
          id: p.productId,
          title: p.productName
        })) || [];
        setSearchSuggestions(productTitles);
      } catch (err) {
        console.error('Search error:', err);
        setSearchSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [searchQuery]);

  const handleProfileClick = () => setProfileDropdown((prev) => !prev);
  const handleDropdownToggle = (h) =>
    isMobile ? setIsMobileMenuOpen(true) : setActiveDropdown(activeDropdown === h ? null : h);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 🔹 NEW EFFECT: Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutsideSearch = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutsideSearch);
    return () => document.removeEventListener('mousedown', handleClickOutsideSearch);
  }, []);

  return (
    <>
      <nav className="myntra-navbar">
        <div className="myntra-navbar-container">
          {/* Logo */}
          <div className="myntra-navbar-logo">
            <Link to="/">
              <img
                src="https://cdn.iconscout.com/icon/free/png-256/free-myntra-logo-icon-download-in-svg-png-gif-file-formats--shopping-brand-online-application-app-mobile-indian-companies-pack-logos-icons-2249158.png?f=webp&w=256"
                alt="Myntra"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="myntra-navbar-nav-desktop">
            {loadingNav ? (
              <div>Loading...</div>
            ) : (
              navData.map(({ heading, items }) => (
                <div
                  key={heading}
                  className="myntra-nav-item"
                  onMouseEnter={() => !isMobile && setActiveDropdown(heading)}
                  onMouseLeave={() => !isMobile && setActiveDropdown(null)}
                >
                  <button
                    className={`myntra-nav-link ${activeDropdown === heading ? 'active' : ''}`}
                    onClick={() => handleDropdownToggle(heading)}
                  >
                    {heading}
                  </button>
                  {activeDropdown === heading && !isMobile && (
                    <div className="myntra-dropdown-menu">
                      <ul className="myntra-dropdown-items">
                        {Object.entries(items).map(([subC, href]) => (
                          <li key={subC}>
                            <a className="myntra-dropdown-link" href={href}>
                              {subC}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Search */}
          <div className="myntra-navbar-search" ref={searchRef}>
            <Search size={20} />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchSuggestions.length > 0 && (
              <ul className="myntra-search-suggestions">
                {searchSuggestions.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => {
                      navigate(`/product/${item.id}`);
                      setSearchQuery('');
                      setSearchSuggestions([]);
                    }}
                  >
                    {item.title}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Actions */}
          <div className="myntra-navbar-actions" ref={profileRef}>
            <div className="myntra-action-item" onClick={handleProfileClick}>
              <div className="log">
                <User size={20} />
                <span>Hi, {loggedInUser?.firstName || 'User'}</span>
              </div>

              {profileDropdown && !isMobile && (
                <div className="myntra-profile-dropdown">
                  <div className="myntra-profile-header">Welcome</div>
                  <div className="myntra-profile-subtext">Manage your account and orders</div>

                  {!loggedInUser ? (
                    <Link to="/login" className="myntra-profile-button">LOGIN/SIGNUP</Link>
                  ) : (
                    <button className="myntra-profile-button" onClick={handleLogout}>
                      LOGOUT
                    </button>
                  )}

                  <Link className="myntra-profile-menu-item" to={loggedInUser ? '/orders' : '/login'}>
                    Orders
                  </Link>
                  <Link className="myntra-profile-menu-item" to={loggedInUser ? '/wishlist' : '/login'}>
                    Wishlist
                  </Link>
                  <Link className="myntra-profile-menu-item" to={loggedInUser ? '/giftcards' : '/login'}>
                    Gift Cards
                  </Link>
                </div>
              )}
            </div>

            <div className="myntra-action-item">
              <Heart size={20} />
              <span>Wishlist</span>
            </div>
            <div className="myntra-action-item">
              <ShoppingBag size={20} />
              <span>Bag</span>
            </div>
            <button className="myntra-mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="myntra-mobile-sidebar-overlay open">
          <div className="myntra-mobile-sidebar">
            <div className="myntra-mobile-sidebar-header">
              <h2>Menu</h2>
              <button onClick={closeMobileMenu}>
                <X size={24} />
              </button>
            </div>
            <div className="myntra-mobile-sidebar-content">
              {loadingNav ? 'Loading...' : navData.map(({ heading, items }) => (
                <div key={heading} className="myntra-mobile-category">
                  <h3>{heading}</h3>
                  <ul>
                    {Object.entries(items).map(([subC, href]) => (
                      <li key={subC}>
                        <a href={href} className="myntra-dropdown-link">{subC}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
