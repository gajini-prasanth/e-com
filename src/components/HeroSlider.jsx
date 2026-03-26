import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './HeroSlider.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80',
    title: 'Festival Mega Sale',
    subtitle: 'Up to 50% Off on Premium Collections',
    cta: 'Shop Now'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80',
    title: 'New Arrivals',
    subtitle: 'Discover the latest trends in our electronics catalog.',
    cta: 'Explore'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80',
    title: 'Exclusive Styles',
    subtitle: 'Redefine your wardrobe with our premium apparel.',
    cta: 'Discover'
  }
];

const festivalCampaigns = {
  default: {
    label: 'Always On',
    discount: 'Save up to 20%',
    note: 'Baseline offers across categories'
  },
  diwali: {
    label: 'Diwali',
    discount: 'Save up to 50%',
    note: 'Festival electronics and fashion deals'
  },
  christmas: {
    label: 'Christmas',
    discount: 'Save up to 45%',
    note: 'Gift bundles and accessory packs'
  },
  newyear: {
    label: 'New Year',
    discount: 'Save up to 35%',
    note: 'Fresh arrivals with launch pricing'
  }
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [activeCampaign, setActiveCampaign] = useState('diwali');
  const activeCampaignDetails = festivalCampaigns[activeCampaign];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div key={slide.id} className={`slide ${index === current ? 'active' : ''}`}>
          <div className="slide-image" style={{ backgroundImage: `url(${slide.image})` }}>
            <div className="slide-overlay"></div>
          </div>
          <div className="container slide-content">
            <h1 className="slide-title">{slide.title}</h1>
            <p className="slide-subtitle">{slide.subtitle}</p>
            <button className="btn-hero-primary">{slide.cta}</button>

            <div className="festival-manager glass-panel">
              <div className="festival-meta">
                <span className="festival-label">Active Festival</span>
                <h3>{activeCampaignDetails.label}</h3>
                <p>{activeCampaignDetails.discount} · {activeCampaignDetails.note}</p>
              </div>
              <div className="festival-controls">
                {Object.entries(festivalCampaigns).map(([key, campaign]) => (
                  <button
                    key={key}
                    type="button"
                    className={`festival-chip ${activeCampaign === key ? 'active' : ''}`}
                    onClick={() => setActiveCampaign(key)}
                  >
                    {campaign.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
      <button className="slider-btn prev flex-center glass-panel" onClick={prevSlide}>
        <ArrowLeft size={24} />
      </button>
      <button className="slider-btn next flex-center glass-panel" onClick={nextSlide}>
        <ArrowRight size={24} />
      </button>
      <div className="slider-dots flex-center">
        {slides.map((_, index) => (
          <div 
            key={index} 
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
