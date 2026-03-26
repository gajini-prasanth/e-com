import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter as Router } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { CartProvider } from '../context/CartContext';

const mockProduct = {
  id: 1,
  name: 'Lumina Pro X1 Smartphone',
  brand: 'Lumina',
  category: 'electronics',
  price: 899.99,
  originalPrice: 999.99,
  discount: 10,
  rating: 4.8,
  color: 'black',
  shortDesc: 'Experience the next generation of mobile computing.',
  images: [
    'https://images.unsplash.com/photo-1592899677974-c464095166f2?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=400',
  ],
};

const renderProductCard = (product = mockProduct) => {
  return render(
    <CartProvider>
      <Router>
        <ProductCard product={product} />
      </Router>
    </CartProvider>
  );
};

describe('ProductCard Interactions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render product card with image, name, and price', () => {
    renderProductCard();
    
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.brand)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price.toFixed(2)}`)).toBeInTheDocument();
    expect(screen.getByAltText(mockProduct.name)).toBeInTheDocument();
  });

  it('should display discount badge when product has discount', () => {
    renderProductCard();
    
    expect(screen.getByText(`-${mockProduct.discount}%`)).toBeInTheDocument();
  });

  it('should show flash card overlay on hover', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');

    const overlay = container.querySelector('.flash-card-overlay');
    expect(overlay).not.toHaveClass('visible');

    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      expect(overlay).toHaveClass('visible');
    });
  });

  it('should hide flash card overlay on mouse leave', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');
    const overlay = container.querySelector('.flash-card-overlay');

    fireEvent.mouseEnter(productCard);
    await waitFor(() => {
      expect(overlay).toHaveClass('visible');
    });

    fireEvent.mouseLeave(productCard);
    await waitFor(() => {
      expect(overlay).not.toHaveClass('visible');
    });
  });

  it('should display flash card contents when hovered', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');

    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      expect(screen.getByText(mockProduct.shortDesc)).toBeInTheDocument();
      expect(screen.getByText(/View 3D/i)).toBeInTheDocument();
    });
  });

  it('should auto-slide images on hover', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');
    const productImage = container.querySelector('.product-image');

    // Initial image
    expect(productImage).toHaveAttribute('src', mockProduct.images[0]);

    fireEvent.mouseEnter(productCard);

    // Wait for auto-slide (1500ms)
    await waitFor(
      () => {
        expect(productImage).toHaveAttribute('src', mockProduct.images[1]);
      },
      { timeout: 2000 }
    );
  });

  it('should display dynamic size options based on category', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');

    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      // Electronics should show storage variants
      expect(screen.getByText('128GB')).toBeInTheDocument();
      expect(screen.getByText('256GB')).toBeInTheDocument();
      expect(screen.getByText('512GB')).toBeInTheDocument();
    });
  });

  it('should allow selecting a size option', async () => {
    const { container } = renderProductCard();
    const productCard = container.querySelector('.product-card');

    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      const sizeBtn = screen.getByText('256GB');
      fireEvent.click(sizeBtn);
      expect(sizeBtn).toHaveClass('selected');
    });
  });

  it('should increment "Add to Cart" counter on click', async () => {
    renderProductCard();

    const addBtn = screen.getByText('Add to Cart');
    expect(addBtn).toBeInTheDocument();

    fireEvent.click(addBtn);

    await waitFor(() => {
      expect(screen.getByText(/Added \(1\)/i)).toBeInTheDocument();
    });
  });

  it('should increment "Buy Now" counter on click', async () => {
    renderProductCard();

    const buyBtn = screen.getByText('Buy Now');
    expect(buyBtn).toBeInTheDocument();

    fireEvent.click(buyBtn);

    await waitFor(() => {
      expect(screen.getByText(/Checkout \(1\)/i)).toBeInTheDocument();
    });
  });

  it('should display active state styling after Add to Cart click', async () => {
    const { container } = renderProductCard();

    const addBtn = screen.getByText('Add to Cart');
    fireEvent.click(addBtn);

    await waitFor(() => {
      const cartBtn = container.querySelector('.btn-cart');
      expect(cartBtn).toHaveClass('active');
    });
  });

  it('should persist to localStorage when item added to cart', async () => {
    renderProductCard();

    const addBtn = screen.getByText('Add to Cart');
    fireEvent.click(addBtn);

    await waitFor(() => {
      const cart = JSON.parse(localStorage.getItem('cart'));
      expect(cart).toBeDefined();
      expect(cart.length).toBeGreaterThan(0);
    });
  });
});

describe('ProductCard - Apparel Category', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should show numeric size options for apparel', async () => {
    const apparelProduct = { ...mockProduct, category: 'apparel' };
    const { container } = render(
      <CartProvider>
        <Router>
          <ProductCard product={apparelProduct} />
        </Router>
      </CartProvider>
    );

    const productCard = container.querySelector('.product-card');
    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      expect(screen.getByText('32')).toBeInTheDocument();
      expect(screen.getByText('35')).toBeInTheDocument();
    });
  });
});

describe('ProductCard - Clothing Category', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should show letter size options for clothing', async () => {
    const clothingProduct = { ...mockProduct, category: 'clothing' };
    const { container } = render(
      <CartProvider>
        <Router>
          <ProductCard product={clothingProduct} />
        </Router>
      </CartProvider>
    );

    const productCard = container.querySelector('.product-card');
    fireEvent.mouseEnter(productCard);

    await waitFor(() => {
      expect(screen.getByText('S')).toBeInTheDocument();
      expect(screen.getByText('XXL')).toBeInTheDocument();
    });
  });
});
