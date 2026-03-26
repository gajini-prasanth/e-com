import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import MediaGallery from '../components/MediaGallery';
import StockStatus from '../components/StockStatus';
import ProductCard from '../components/ProductCard';
import './ProductDetails.css';

const productDB = {
  1: {
    id: 1,
    name: "Lumina Pro X1 Smartphone",
    brand: "Lumina",
    category: "electronics",
    price: 899.99,
    originalPrice: 999.99,
    discount: 10,
    rating: 4.8,
    reviews: 1245,
    color: "black",
    stock: 4,
    description: "The Lumina Pro X1 features a revolutionary AI-powered camera system, an edge-to-edge OLED display running at 120Hz, and a battery that lasts up to 2 days on a single charge. Encased in aerospace-grade aluminum.",
    features: [
      "6.7-inch Super Retina Display",
      "A15 Bionic chip with next-generation Neural Engine",
      "Pro camera system with new 12MP Telephoto, Wide, and Ultra Wide cameras",
      "Up to 28 hours of video playback"
    ],
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1592899677974-c464095166f2?auto=format&fit=crop&q=80&w=800' },
      { type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800' }
    ]
  }
};

const recommendationDB = [
  {
    id: 3,
    name: "Wireless ANC Headphones",
    brand: "Sonic",
    category: "electronics",
    price: 199.99,
    rating: 4.9,
    color: "white",
    shortDesc: "Immerse yourself in pure sound.",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"]
  },
  {
    id: 6,
    name: "Smart Fitness Watch",
    brand: "Lumina",
    category: "electronics",
    price: 149.99,
    rating: 4.7,
    color: "black",
    shortDesc: "Track your health metrics.",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400"]
  },
  {
    id: 7,
    name: "MagSafe Slim Case",
    brand: "Lumina",
    category: "electronics",
    price: 39.99,
    rating: 4.5,
    color: "black",
    shortDesc: "Precision fit case designed for Lumina devices.",
    images: ["https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&q=80&w=400"]
  },
  {
    id: 8,
    name: "Travel Fast Charger",
    brand: "Voltix",
    category: "electronics",
    price: 29.99,
    rating: 4.4,
    color: "black",
    shortDesc: "Compact 65W charger with dual-port output.",
    images: ["https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400"]
  }
];

const ProductDetails = () => {
  const { id } = useParams();
  const product = productDB[id] || productDB[1];
  const brandMatchRecommendations = recommendationDB.filter(
    (item) => item.brand === product.brand && item.id !== product.id
  );
  const colorMatchRecommendations = recommendationDB.filter(
    (item) => item.color === product.color && item.id !== product.id
  );
  const mergedRecommendations = [...new Map([...brandMatchRecommendations, ...colorMatchRecommendations].map((item) => [item.id, item])).values()];
  
  return (
    <div className="product-details-page">
      <div className="container">
        <div className="breadcrumb flex-center">
          <Link to="/">Home</Link> <ChevronRight size={16} />
          <Link to="/">Products</Link> <ChevronRight size={16} />
          <span className="current-crumb">{product.name}</span>
        </div>
        
        <div className="details-layout">
          <div className="details-media-section">
            <MediaGallery media={product.media} />
          </div>
          
          <div className="details-info-section glass-panel">
            <div className="brand-tag">{product.brand}</div>
            <h1 className="product-title">{product.name}</h1>
            
            <div className="rating-summary flex-center">
              <Star size={18} fill="#fbbf24" color="#fbbf24" />
              <span className="rating-score">{product.rating}</span>
              <span className="review-count">({product.reviews} reviews)</span>
            </div>
            
            <div className="price-block">
              <span className="current">${product.price.toFixed(2)}</span>
              {product.originalPrice && <span className="original">${product.originalPrice.toFixed(2)}</span>}
              {product.discount > 0 && <span className="discount-tag">Save {product.discount}%</span>}
            </div>
            
            <p className="description">{product.description}</p>

            <div className="additional-details-grid">
              <div className="detail-item glass-panel">
                <h4>Brand</h4>
                <p>{product.brand}</p>
              </div>
              <div className="detail-item glass-panel">
                <h4>Color Match</h4>
                <p>{product.color}</p>
              </div>
              <div className="detail-item glass-panel">
                <h4>Category</h4>
                <p>{product.category}</p>
              </div>
            </div>
            
            <ul className="feature-list">
              {product.features.map((feature, idx) => (
                <li key={idx}>
                  <div className="feature-dot"></div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <div className="details-divider"></div>
            
            <StockStatus stock={product.stock} product={product} />
            
            <div className="trust-badges">
              <div className="badge"><Truck size={20} className="badge-icon" /> <span>Free Shipping</span></div>
              <div className="badge"><Shield size={20} className="badge-icon" /> <span>2 Year Warranty</span></div>
              <div className="badge"><RefreshCw size={20} className="badge-icon" /> <span>30-Day Returns</span></div>
            </div>
          </div>
        </div>
        
        <section className="recommendations-section">
          <h2>Brand & Color Recommendations</h2>
          <div className="recommendations-grid">
            {mergedRecommendations.map(item => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
export default ProductDetails;
