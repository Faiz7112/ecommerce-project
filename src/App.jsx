import './App.css'; 
import Navbar from './components/LandingPage/Navbar/Navbar.jsx';
import Banner from './components/LandingPage/Banner/Banner.jsx';
import TopSection from './components/LandingPage/TopSection/TopSection.jsx';
import Category from './components/LandingPage/Category/Category.jsx';
import Carousel from './components/LandingPage/Carousel/Carousel.jsx';
import Footer from './components/LandingPage/Footer/Footer.jsx';

function App() {

  return (
    <>
      <Navbar/>
      <Banner/>
      <TopSection/>
      <Carousel/>
      <Category/>
      <Footer/>
    </>
  );
}

export default App

