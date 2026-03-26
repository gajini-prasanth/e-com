/**
 * Cart Service - Mock API layer for backend integration
 * Ready to connect to Node.js backend endpoints
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Add item to cart
 * @param {object} cartItem - { productId, name, price, quantity, selectedSize, category }
 * @returns {Promise<object>} - { success, cartId, item, message }
 */
export const addToCart = async (cartItem) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cartItem),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to add to cart: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Add to cart error:', error);
    // Fallback mock response for frontend-only mode
    return {
      success: true,
      item: { ...cartItem, id: Date.now() },
      message: `Added ${cartItem.name} to cart`,
    };
  }
};

/**
 * Remove item from cart
 * @param {string} cartItemId - Item ID in cart
 * @returns {Promise<object>} - { success, message }
 */
export const removeFromCart = async (cartItemId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/remove/${cartItemId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to remove from cart: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Remove from cart error:', error);
    return {
      success: true,
      message: 'Removed item from cart',
    };
  }
};

/**
 * Get cart contents
 * @returns {Promise<object>} - { items, total, itemCount }
 */
export const getCart = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch cart: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Fetch cart error:', error);
    return {
      items: [],
      total: 0,
      itemCount: 0,
    };
  }
};

/**
 * Checkout
 * @param {object} checkoutData - { items, shippingAddress, paymentMethod }
 * @returns {Promise<object>} - { success, orderId, message }
 */
export const checkout = async (checkoutData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(checkoutData),
    });
    
    if (!response.ok) {
      throw new Error(`Checkout failed: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Checkout error:', error);
    return {
      success: false,
      message: `Checkout error: ${error.message}`,
    };
  }
};

/**
 * Get product stock availability
 * @param {number} productId - Product ID
 * @returns {Promise<object>} - { productId, inStock, quantity }
 */
export const checkStock = async (productId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${productId}/stock`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to check stock: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Check stock error:', error);
    return {
      productId,
      inStock: true,
      quantity: 10, // Mock fallback
    };
  }
};

/**
 * Subscribe to stock notifications
 * @param {object} subscription - { productId, email }
 * @returns {Promise<object>} - { success, message }
 */
export const subscribeStockNotification = async (subscription) => {
  try {
    const response = await fetch(`${API_BASE_URL}/notifications/stock`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subscription),
    });
    
    if (!response.ok) {
      throw new Error(`Subscription failed: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Subscription error:', error);
    return {
      success: true,
      message: `We'll notify ${subscription.email} when back in stock`,
    };
  }
};
