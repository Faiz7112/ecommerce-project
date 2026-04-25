import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Carousel.css';

const Carousel = () => {
  const [carouselData, setCarouselData] = useState([]);
  const [currentSection, setCurrentSection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const cardsPerSection = 5;

  // Total sections depend on the number of items fetched
  const totalSections = Math.ceil(carouselData.length / cardsPerSection);

  // Fetch deals data from your paginated API
  useEffect(() => {
    const fetchCarouselData = async () => {
      try {
        const response = await axios.get(
          'https://ecomm-backend-latest-syi6.onrender.com/deals?size=20&page=0'
        );
        if (response.data && response.data.content) {
          setCarouselData(response.data.content);
        }
      } catch (error) {
        console.error('Error fetching carousel data:', error);
      }
    };

    fetchCarouselData();
  }, []);

  const nextSection = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSection((prevSection) =>
      prevSection === totalSections - 1 ? 0 : prevSection + 1
    );
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const prevSection = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSection((prevSection) =>
      prevSection === 0 ? totalSections - 1 : prevSection - 1
    );
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const goToSection = (index) => {
    if (isTransitioning || index === currentSection) return;
    setIsTransitioning(true);
    setCurrentSection(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  useEffect(() => {
    if (!isAutoPlaying || isTransitioning) return;

    const interval = setInterval(() => {
      nextSection();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSection, isAutoPlaying, isTransitioning]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const getCurrentSectionCards = () => {
    const startIndex = currentSection * cardsPerSection;
    return carouselData.slice(startIndex, startIndex + cardsPerSection);
  };

  return (

    <div
      className="carousel-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="region"
      aria-roledescription="carousel"
    >
      <div className='t3'>
        <img src="./public/Assets/Banners/OMG_Deals_Heading.webp"></img>
      </div>
      <div className="carousel-wrapper">
        <button
          className="carousel-button carousel-button-prev"
          onClick={prevSection}
          disabled={isTransitioning}
          aria-label="Previous section"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="carousel-track">
          <div className="carousel-slides">
            {getCurrentSectionCards().map((item) => (
              <div key={item.dealId} className="carousel-slide">
                <div className="card">
                  <div className="card-image-container">
                    <img
                      src={item.imageUrl}
                      alt={item.subHeading}
                      className="card-image"
                      loading="lazy"
                    />
                  </div>

                  <div className="card-brands">
                    <span className="brand-name">{item.dealName}</span>
                    <span className="more-text">& More</span>
                  </div>

                  <div className="card-content">
                    <div className="discount-text">{item.heading}</div>
                    <div className="card-title">{item.subHeading}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          className="carousel-button carousel-button-next"
          onClick={nextSection}
          disabled={isTransitioning}
          aria-label="Next section"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: totalSections }, (_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSection ? 'dot-active' : ''}`}
            onClick={() => goToSection(index)}
            disabled={isTransitioning}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
