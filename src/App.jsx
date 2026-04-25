import './App.css';
// import Navbar from './components/LandingPage/Navbar/Navbar.jsx';
import Banner from './components/LandingPage/Banner/Banner.jsx';
import TopSection from './components/LandingPage/TopSection/TopSection.jsx';
import Category from './components/LandingPage/Category/Category.jsx';
import Carousel from './components/LandingPage/Carousel/Carousel.jsx';
import Footer from './components/LandingPage/Footer/Footer.jsx';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import LoginSignup from './pages/LoginSignup.jsx';
// import SearchBar from './components/LandingPage/SearchBar/SearchBar.jsx';
import PromoBanner from './components/LandingPage/Coupon/PromoBanner.jsx';


function App() {

  return (
    <>
      {/* <SearchBar/> */}
      <Banner />
      <TopSection />
      <PromoBanner />
      <Carousel />
      <Category />
      <Footer />
    </>
  );
}

export default App

