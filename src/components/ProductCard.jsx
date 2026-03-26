import { useState, useEffect } from 'react';
import { ShoppingCart, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [buyNowCount, setBuyNowCount] = useState(0);
  const { addItem, isLoading } = useCart();
  
  // Auto-slide images when hovered
  useEffect(() => {
    let interval;
    if (isHovered && product.images && product.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
      }, 1500);
    } else {
      setCurrentImageIndex(0); // Reset when not hovered
    }
    return () => clearInterval(interval);
  }, [isHovered, product.images]);

  const renderSizes = () => {
    if (product.category === 'apparel') {
      const sizes = ['32', '33', '34', '35'];
      return renderSizeButtons(sizes);
    } else if (product.category === 'clothing') {
      const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
      return renderSizeButtons(sizes);
    } else if (product.category === 'electronics') {
      const sizes = ['128GB', '256GB', '512GB'];
      return renderSizeButtons(sizes);
    }
    return null;
  };

  const renderSizeButtons = (sizes) => (
    <div className="size-selector">
      <p className="size-label">Select Option:</p>
      <div className="sizes-grid">
        {sizes.map(size => (
          <button 
            key={size} 
            className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
            onClick={(e) => { e.preventDefault(); setSelectedSize(size); }}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );

  const isCartActive = cartCount > 0;
  const isBuyActive = buyNowCount > 0;

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <div 
        className="product-card glass-panel"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="card-image-container">
          <img 
            src={product.images ? product.images[currentImageIndex] : ''} 
            alt={product.name} 
            className="product-image"
          />
          {product.discount > 0 && (
            <div className="discount-badge">-{product.discount}%</div>
          )}
          
          {/* Flash Card Overlay on Hover */}
          <div className={`flash-card-overlay ${isHovered ? 'visible' : ''}`}>
            <div className="flash-content">
              <div className="flash-carousel">
                <img
                  src={product.images ? product.images[currentImageIndex] : ''}
                  alt={`${product.name} preview ${currentImageIndex + 1}`}
                  className="flash-carousel-image"
                />
                {product.images && product.images.length > 1 && (
                  <span className="flash-carousel-counter">
                    {currentImageIndex + 1}/{product.images.length}
                  </span>
                )}
              </div>

              <p className="flash-description">{product.shortDesc}</p>
              
              {/* 3D Model Placeholder */}
              <button className="model-3d-btn flex-center" type="button">
                 <Zap size={16} /> <span style={{marginLeft: '4px'}}>View 3D</span>
              </button>
              
              {renderSizes()}
            </div>
          </div>
        </div>
        
        <div className="card-info">
          <div className="flex-between">
            <span className="product-brand">{product.brand}</span>
            <div className="product-rating flex-center">
              <Star size={14} className="star-icon" fill="currentColor" />
              <span>{product.rating}</span>
            </div>
          </div>
          <h3 className="product-name">{product.name}</h3>
          
          <div className="flex-between" style={{ marginTop: '0.75rem', alignItems: 'flex-end' }}>
            <div className="product-price-section">
              <span className="current-price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="original-price">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="card-actions">
            <button 
              className={`btn btn-cart ${isCartActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                addItem(product, selectedSize);
                setCartCount((prev) => prev + 1);
              }}
              disabled={isLoading}
            >
              <ShoppingCart size={18} /> {isCartActive ? `Added (${cartCount})` : 'Add to Cart'}
            </button>
            <button 
              className={`btn btn-buy ${isBuyActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setBuyNowCount((prev) => prev + 1);
              }}
              disabled={isLoading}
            >
              {isBuyActive ? `Checkout (${buyNowCount})` : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default ProductCard;
