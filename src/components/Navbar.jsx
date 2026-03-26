import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ onCartClick, onSearchClick, onUserClick }) => {
  const { itemCount } = useCart();

  return (
    <nav className="navbar glass-panel">
      <div className="container flex-between nav-content">
        <Link to="/" className="nav-brand text-gradient">Lumina</Link>
        <ul className="nav-links flex-center">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/help">Help Center</Link></li>
        </ul>
        <div className="nav-actions flex-center">
          <button className="icon-btn" onClick={onSearchClick}><Search size={20} /></button>
          <button className="icon-btn cart-btn-nav" onClick={onCartClick}>
            <ShoppingCart size={20} />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>
          <button className="icon-btn" onClick={onUserClick}><User size={20} /></button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
