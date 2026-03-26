import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, totalPrice, itemCount, updateQuantity, removeItem } = useCart();

  if (!isOpen) return null;

  return (
    <div className="cart-drawer-overlay" onClick={onClose}>
      <div className="cart-drawer glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header flex-between">
          <h2>Your Cart ({itemCount})</h2>
          <button className="icon-btn close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart flex-center">
              <ShoppingBag size={48} />
              <p>Your cart is empty.</p>
              <button className="btn btn-primary" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="flex-between">
                    <h4>{item.name}</h4>
                    <button 
                      className="remove-btn" 
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                  {item.selectedSize && <p className="item-variant">Size: {item.selectedSize}</p>}
                  
                  <div className="quantity-controls flex-center">
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="flex-between subtotal">
              <span>Subtotal</span>
              <span className="total-price">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="shipping-note">Shipping, taxes, and discounts calculated at checkout.</p>
            <button className="btn btn-checkout">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
