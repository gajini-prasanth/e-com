import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import HelpCenter from './pages/HelpCenter';
import { CartProvider } from './context/CartContext';
import { useState } from 'react';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import AuthModal from './components/AuthModal';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  return (
    <CartProvider>
      <Router>
      <div className="app-container">
        <Navbar 
          onCartClick={() => setIsCartOpen(true)}
          onSearchClick={() => setIsSearchOpen(true)}
          onUserClick={() => setIsAuthOpen(true)}
        />
        <main className="main-content">
          <Routes>
             <Route path="/" element={<Home />} />
             <Route path="/product/:id" element={<ProductDetails />} />
             <Route path="/help" element={<HelpCenter />} />
          </Routes>
        </main>
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
      </Router>
    </CartProvider>
  );
}

export default App;
