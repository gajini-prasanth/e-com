import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { addToCart as apiAddToCart, removeFromCart as apiRemoveFromCart } from '../services/cartService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage and recalculate total whenever items change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    // Recalculate total price
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalPrice(total);
  }, [cartItems]);

  const addItem = useCallback(
    async (product, selectedSize = null) => {
      setIsLoading(true);
      setError(null);
      try {
        const cartItem = {
          id: `${product.id}-${selectedSize || 'default'}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          selectedSize,
          category: product.category,
          image: product.images?.[0] || '',
          brand: product.brand,
        };

        // Call API (will fallback to mock if backend unavailable)
        const response = await apiAddToCart(cartItem);
        
        // Check if item already exists in cart
        setCartItems((prev) => {
          const existing = prev.find(
            (item) =>
              item.productId === product.id &&
              item.selectedSize === selectedSize
          );

          if (existing) {
            // Increment quantity if item already in cart
            return prev.map((item) =>
              item.id === existing.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            // Add as new item
            return [...prev, cartItem];
          }
        });

        setIsLoading(false);
        return response;
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
        throw err;
      }
    },
    []
  );

  const removeItem = useCallback(async (itemId) => {
    setIsLoading(true);
    try {
      // Call API
      await apiRemoveFromCart(itemId);

      // Update local state
      setCartItems((prev) => prev.filter((item) => item.id !== itemId));
      setIsLoading(false);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
      throw err;
    }
  }, []);

  const updateQuantity = useCallback((itemId, quantity) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    localStorage.removeItem('cart');
  }, []);

  const value = {
    cartItems,
    totalPrice,
    itemCount: cartItems.length,
    isLoading,
    error,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
