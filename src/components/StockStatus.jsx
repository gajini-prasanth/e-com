import { useState } from 'react';
import { ShoppingCart, Bell, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './StockStatus.css';

const StockStatus = ({ stock, product }) => {
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);
  const [cartClicks, setCartClicks] = useState(0);
  const [buyClicks, setBuyClicks] = useState(0);
  const { addItem, isLoading } = useCart();
  
  const handleNotify = (e) => {
    e.preventDefault();
    if(notifyEmail) {
      setNotified(true);
      alert(`We will notify ${notifyEmail} when this is back in stock.`);
    }
  };

  if (stock === 0) {
    return (
      <div className="stock-status out-of-stock glass-panel">
        <div className="status-header">
          <AlertTriangle color="#ef4444" size={24} />
          <h4>Currently Out of Stock</h4>
        </div>
        {!notified ? (
          <form className="notify-form" onSubmit={handleNotify}>
            <p>Don't miss out! Get notified when it returns.</p>
            <div className="input-group flex-center">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-notify flex-center">
                <Bell size={18} /> Notify Me
              </button>
            </div>
          </form>
        ) : (
          <p className="success-msg">You're on the list! We'll email you soon.</p>
        )}
      </div>
    );
  }

  return (
    <div className="stock-status in-stock">
      {stock < 5 && (
        <div className="low-stock-warning flex-center">
          <AlertTriangle size={18} />
          <span>Just only {stock} left!</span>
        </div>
      )}
      
      <div className="action-buttons">
        <button
          className={`btn-detail-cart flex-center ${cartClicks > 0 ? 'active' : ''}`}
          onClick={() => {
            if (product) addItem(product);
            setCartClicks((prev) => prev + 1);
          }}
          disabled={isLoading}
        >
          <ShoppingCart size={20} /> {cartClicks > 0 ? `Added (${cartClicks})` : 'Add to Cart'}
        </button>
        <button
          className={`btn-detail-buy ${buyClicks > 0 ? 'active' : ''}`}
          onClick={() => setBuyClicks((prev) => prev + 1)}
        >
          {buyClicks > 0 ? `Proceed (${buyClicks})` : 'Buy It Now'}
        </button>
      </div>
    </div>
  );
};
export default StockStatus;
