import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SearchModal.css';

// Using MOCK_PRODUCTS to search from ProductListing
const MOCK_PRODUCTS = [
  { id: 1, name: "Lumina Pro X1 Smartphone", price: 899.99, image: "https://images.unsplash.com/photo-1592899677974-c464095166f2?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Urban Explorer Jacket", price: 129.50, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Wireless ANC Headphones", price: 199.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "Classic Cotton T-Shirt", price: 24.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Minimalist Sneaker", price: 89.00, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Smart Fitness Watch", price: 149.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400" }
];

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const filtered = MOCK_PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-header">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <button className="icon-btn close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="search-results">
          {query.trim() !== '' && results.length === 0 ? (
            <p className="no-results-msg">No products found for "{query}"</p>
          ) : (
             <div className="results-list">
              {results.map(product => (
                <div 
                  key={product.id} 
                  className="search-result-item" 
                  onClick={() => {
                    navigate(`/product/${product.id}`);
                    onClose();
                  }}
                >
                  <img src={product.image} alt={product.name} />
                  <div className="result-info">
                    <h4>{product.name}</h4>
                    <span className="result-price">${product.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
