import { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import './ProductListing.css';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Lumina Pro X1 Smartphone",
    brand: "Lumina",
    category: "electronics",
    price: 899.99,
    originalPrice: 999.99,
    discount: 10,
    rating: 4.8,
    color: "black",
    shortDesc: "Experience the next generation of mobile computing with the Lumina Pro X1.",
    images: [
      "https://images.unsplash.com/photo-1592899677974-c464095166f2?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 2,
    name: "Urban Explorer Jacket",
    brand: "Nomad",
    category: "apparel",
    price: 129.50,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    color: "green",
    shortDesc: "Durable and stylish jacket perfect for urban adventures and outdoor trails.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 3,
    name: "Wireless ANC Headphones",
    brand: "Sonic",
    category: "electronics",
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    rating: 4.9,
    color: "white",
    shortDesc: "Immerse yourself in pure sound with active noise cancellation technology.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1628202926206-c63a34b16212?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 4,
    name: "Classic Cotton T-Shirt",
    brand: "Essentials",
    category: "clothing",
    price: 24.99,
    originalPrice: 34.99,
    discount: 28,
    rating: 4.2,
    color: "blue",
    shortDesc: "Everyday comfort with our breathable, premium cotton blend.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 5,
    name: "Minimalist Sneaker",
    brand: "Stride",
    category: "clothing",
    price: 89.00,
    originalPrice: null,
    discount: 0,
    rating: 4.6,
    color: "white",
    shortDesc: "Clean lines and immense comfort for your daily commute.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 6,
    name: "Smart Fitness Watch",
    brand: "Lumina",
    category: "electronics",
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    rating: 4.7,
    color: "black",
    shortDesc: "Track your health metrics and stay connected effortlessly.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400"
    ]
  }
];

const ProductListing = () => {
  const [sortBy, setSortBy] = useState('recommended');
  
  // Filters State
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  
  // Extract unique filter options
  const brands = [...new Set(MOCK_PRODUCTS.map(p => p.brand))];
  const colors = [...new Set(MOCK_PRODUCTS.map(p => p.color))];

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleColorChange = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS];

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }
    if (selectedColors.length > 0) {
      result = result.filter(p => selectedColors.includes(p.color));
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'discount-desc':
        result.sort((a, b) => b.discount - a.discount);
        break;
      default:
        result.sort((a, b) => a.id - b.id);
    }
    return result;
  }, [selectedBrands, selectedColors, sortBy]);

  return (
    <section className="plp-section">
      <div className="plp-header flex-between mb-2">
        <h2>Featured Collection</h2>
        <div className="sort-controls flex-center">
          <label htmlFor="sort">Sort by:</label>
          <select 
            id="sort" 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Low to High price</option>
            <option value="price-high">High to Low price</option>
            <option value="discount-desc">Discount descending</option>
          </select>
        </div>
      </div>

      <div className="plp-layout">
        <aside className="plp-sidebar glass-panel">
          <div className="filter-group">
            <h4 className="filter-title">Brands</h4>
            <div className="filter-options">
              {brands.map(brand => (
                <label key={brand} className="filter-label">
                  <input 
                    type="checkbox" 
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                  />
                  <span className="checkbox-custom"></span>
                  {brand}
                </label>
              ))}
            </div>
          </div>
          
          <div className="filter-group">
            <h4 className="filter-title">Colors</h4>
            <div className="filter-options color-options">
              {colors.map(color => (
                 <button 
                  key={color} 
                  className={`color-btn ${selectedColors.includes(color) ? 'active' : ''}`}
                  style={{ backgroundColor: color === 'white' ? '#f4f4f5' : color }}
                  onClick={() => handleColorChange(color)}
                  title={color}
                 />
              ))}
            </div>
          </div>
        </aside>

        <div className="plp-grid">
          {filteredAndSortedProducts.length > 0 ? (
            filteredAndSortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="no-results flex-center glass-panel">
              <p>No products match your selected filters.</p>
              <button 
                className="btn-clear" 
                onClick={() => { setSelectedBrands([]); setSelectedColors([]); }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
export default ProductListing;
