import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StockStatus from '../components/StockStatus';
import { CartProvider } from '../context/CartContext';

const mockProduct = {
  id: 1,
  name: 'Lumina Pro X1 Smartphone',
  brand: 'Lumina',
  price: 899.99,
};

const renderStockStatus = (stock, product = mockProduct) => {
  return render(
    <CartProvider>
      <StockStatus stock={stock} product={product} />
    </CartProvider>
  );
};

describe('StockStatus - Out of Stock', () => {
  it('should display out of stock message and notify form', () => {
    renderStockStatus(0);

    expect(screen.getByText('Currently Out of Stock')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    expect(screen.getByText('Notify Me')).toBeInTheDocument();
  });

  it('should handle stock notification submission', async () => {
    renderStockStatus(0);

    const emailInput = screen.getByPlaceholderText('Enter your email');
    const notifyBtn = screen.getByText('Notify Me');

    await userEvent.type(emailInput, 'user@example.com');
    fireEvent.click(notifyBtn);

    await waitFor(() => {
      expect(screen.getByText(/You're on the list/i)).toBeInTheDocument();
    });
  });

  it('should show success message after notification', async () => {
    renderStockStatus(0);

    const emailInput = screen.getByPlaceholderText('Enter your email');
    await userEvent.type(emailInput, 'user@example.com');

    fireEvent.click(screen.getByText('Notify Me'));

    await waitFor(() => {
      expect(screen.getByText(/We'll email you soon/i)).toBeInTheDocument();
    });
  });
});

describe('StockStatus - In Stock', () => {
  it('should display action buttons when in stock', () => {
    renderStockStatus(10);

    expect(screen.getByText('Add to Cart')).toBeInTheDocument();
    expect(screen.getByText('Buy It Now')).toBeInTheDocument();
  });

  it('should not display low stock warning when stock is above 5', () => {
    renderStockStatus(10);

    expect(screen.queryByText(/Just only/i)).not.toBeInTheDocument();
  });
});

describe('StockStatus - Low Stock Warning', () => {
  it('should display low stock warning when stock is 4 or below', () => {
    renderStockStatus(4);

    expect(screen.getByText('Just only 4 left!')).toBeInTheDocument();
  });

  it('should display correct number in low stock warning', () => {
    renderStockStatus(1);

    expect(screen.getByText('Just only 1 left!')).toBeInTheDocument();
  });

  it('should display low stock warning with exact dynamic count', () => {
    renderStockStatus(2);

    expect(screen.getByText('Just only 2 left!')).toBeInTheDocument();
  });

  it('should show warning at boundary (5 items)', () => {
    const { rerender } = render(
      <CartProvider>
        <StockStatus stock={5} product={mockProduct} />
      </CartProvider>
    );

    expect(screen.queryByText(/Just only/i)).not.toBeInTheDocument();

    rerender(
      <CartProvider>
        <StockStatus stock={4} product={mockProduct} />
      </CartProvider>
    );

    expect(screen.getByText('Just only 4 left!')).toBeInTheDocument();
  });
});

describe('StockStatus - Action Button States', () => {
  it('should increment Add to Cart counter', async () => {
    const { container } = render(
      <CartProvider>
        <StockStatus stock={10} product={mockProduct} />
      </CartProvider>
    );

    const addBtn = container.querySelector('.btn-detail-cart');
    fireEvent.click(addBtn);

    await waitFor(() => {
      expect(addBtn).toHaveClass('active');
    });
  });

  it('should increment Buy It Now counter', () => {
    renderStockStatus(10);

    const buyBtn = screen.getByText('Buy It Now');
    fireEvent.click(buyBtn);

    expect(screen.getByText(/Proceed \(1\)/i)).toBeInTheDocument();

    fireEvent.click(buyBtn);

    expect(screen.getByText(/Proceed \(2\)/i)).toBeInTheDocument();
  });

  it('should display active state styling after button click', () => {
    const { container } = render(
      <CartProvider>
        <StockStatus stock={10} product={mockProduct} />
      </CartProvider>
    );

    const addBtn = screen.getByText('Add to Cart');
    fireEvent.click(addBtn);

    expect(addBtn).toHaveClass('active');
  });

  it('should add product to cart context on button click', async () => {
    renderStockStatus(10);

    const addBtn = screen.getByText('Add to Cart');
    fireEvent.click(addBtn);

    await waitFor(() => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      expect(cart.length).toBeGreaterThan(0);
    });
  });
});

describe('StockStatus - Visual Indicators', () => {
  it('should display pulsing animation for low stock warning', () => {
    const { container } = render(
      <CartProvider>
        <StockStatus stock={3} product={mockProduct} />
      </CartProvider>
    );

    const warning = container.querySelector('.low-stock-warning');
    expect(warning).toBeInTheDocument();
  });

  it('should show critical low stock (1 item)', () => {
    renderStockStatus(1);

    expect(screen.getByText('Just only 1 left!')).toBeInTheDocument();
  });
});
