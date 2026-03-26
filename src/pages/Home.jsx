import HeroSlider from '../components/HeroSlider';
import ProductListing from '../components/ProductListing';
import AIChatWidget from '../components/AIChatWidget';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSlider />
      <div className="container">
        <ProductListing />
      </div>
      <AIChatWidget />
    </div>
  );
};
export default Home;
