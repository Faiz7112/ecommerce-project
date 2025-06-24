import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Carousel.css';

const carouselData = [
  // Section 1 - 5 cards
  {
    id: 1,
    image: '/Assets/Carousel-Section/Slide1_img1.webp',
    brands: ['GANT', 'MANGO MAN'],
    discount: 'Min. 55% Off',
    title: 'Modern Poise'
  },
  {
    id: 2,
    image: '/Assets/Carousel-Section/Slide1_img2.webp',
    brands: ['TIGC THE INDIAN GARAGE', 'HIGHLANDER'],
    discount: 'Min. 75% Off',
    title: 'Easy Fashion'
  },
  {
    id: 3,
    image: '/Assets/Carousel-Section/Slide1_img3.webp',
    brands: ['LOUIS PHILIPPE', 'BLACKBERRYS'],
    discount: 'MIN. 55% OFF',
    title: 'Style That Means Business'
  },
  {
    id: 4,
    image: '/Assets/Carousel-Section/Slide1_img4.webp',
    brands: ['Lompers', 'anouk'],
    discount: 'Under ₹999',
    title: 'Kurta & Kurta Sets'
  },
  {
    id: 5,
    image: '/Assets/Carousel-Section/Slide1_img5.webp',
    brands: ['ADIDAS', 'ASICS'],
    discount: 'Min. 50% Off',
    title: 'The Sports Edit'
  },
  // Section 2 - 5 cards
  {
    id: 6,
    image: '/Assets/Carousel-Section/Slide2_img1.webp',
    brands: ['PURVAJA', 'OXC AAYU'],
    discount: 'Under ₹799',
    title: 'Dazzling Dresses'
  },
  {
    id: 7,
    image: '/Assets/Carousel-Section/Slide2_img2.webp',
    brands: ['LEVI\'S', 'MARKS & SPENCER'],
    discount: 'Min. 50% Off',
    title: 'Classy Styles'
  },
  {
    id: 8,
    image: '/Assets/Carousel-Section/Slide2_img3.webp',
    brands: ['varanga', 'VISHUDH'],
    discount: 'Min. 70% Off',
    title: 'Traditional Styles'
  },
  {
    id: 9,
    image: '/Assets/Carousel-Section/Slide2_img4.webp',
    brands: ['Libas', 'indo era'],
    discount: 'Min. 70% Off',
    title: 'Refined Ethnic'
  },
  {
    id: 10,
    image: '/Assets/Carousel-Section/Slide2_img5.webp',
    brands: ['MARKS & SPENCER', 'Triumph'],
    discount: 'Min. 50% Off',
    title: 'Gentle Lingerie'
  },
  // Section 3 - 5 cards
  {
    id: 11,
    image: '/Assets/Carousel-Section/Slide3_img1.webp',
    brands: ['LOUIS PHILIPPE', 'MOCHI'],
    discount: 'Min. 50% Off',
    title: 'Formal Footwear'
  },
  {
    id: 12,
    image: '/Assets/Carousel-Section/Slide3_img2.webp',
    brands: ['U.S. POLO ASSN.', 'JACK&JONES'],
    discount: 'Min. 50% Off',
    title: 'Cool Sneakers'
  },
  {
    id: 13,
    image: '/Assets/Carousel-Section/Slide3_img3.webp',
    brands: ['TITAN', 'CASIO'],
    discount: '20-50% Off',
    title: 'Timeless Watches'
  },
  {
    id: 14,
    image: '/Assets/Carousel-Section/Slide3_img4.webp',
    brands: ['FOSSIL', 'MICHAEL KORS'],
    discount: 'Min. 30% Off',
    title: 'Luxury Watches'
  },
  {
    id: 15,
    image: '/Assets/Carousel-Section/Slide3_img5.webp',
    brands: ['DOT & KEY'],
    discount: 'Flat 25% Off',
    title: 'Effective Skincare'
  },
  // Section 4 - 5 cards
  {
    id: 16,
    image: '/Assets/Carousel-Section/Slide4_img1.webp',
    brands: ['CONVERSE', 'FILA'],
    discount: 'Up To 60% Off',
    title: 'Active Edge'
  },
  {
    id: 17,
    image: '/Assets/Carousel-Section/Slide4_img2.webp',
    brands: ['adidas', 'PUMA'],
    discount: 'Min. 55% Off',
    title: 'Iconic Mini Styles'
  },
  {
    id: 18,
    image: '/Assets/Carousel-Section/Slide4_img3.webp',
    brands: ['myTRIDENT', 'Bombay Dyeing'],
    discount: 'Min. 70% Off',
    title: 'Soft Bedsheet Sets'
  },
  {
    id: 19,
    image: '/Assets/Carousel-Section/Slide4_img4.webp',
    brands: ['U.S. POLO ASSN', 'LAVIE LUXE'],
    discount: 'Upto 50% Off',
    title: 'Innovative Handbags'
  },
  {
    id: 20,
    image: '/Assets/Carousel-Section/Slide4_img5.webp',
    brands: ['deconstruct'],
    discount: 'FLat 50% Off',
    title: 'Science-Backed Skincare'
  }
];

const Carousel = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const totalSections = 4;
  const cardsPerSection = 5;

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

  const goToSection = (sectionIndex) => {
    if (isTransitioning || sectionIndex === currentSection) return;
    setIsTransitioning(true);
    setCurrentSection(sectionIndex);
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

  // Get cards for current section
  const getCurrentSectionCards = () => {
    const startIndex = currentSection * cardsPerSection;
    return carouselData.slice(startIndex, startIndex + cardsPerSection);
  };

  return (
    <div className="carousel-container" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {/* Carousel */}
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
              <div key={item.id} className="carousel-slide">
                <div className="card">
                  <div className="card-image-container">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="card-image"
                    />
                  </div>
                  
                  <div className="card-brands">
                    {item.brands.map((brand, index) => (
                      <span key={index} className="brand-name">
                        {brand}
                      </span>
                    ))}
                    <span className="more-text">& More</span>
                  </div>

                  <div className="card-content">
                    <div className="discount-text">{item.discount}</div>
                    <div className="card-title">{item.title}</div>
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

      {/* Dots Indicator - Only 4 dots for 4 sections */}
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