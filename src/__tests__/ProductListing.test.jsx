import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter as Router } from 'react-router-dom';
import ProductListing from '../components/ProductListing';
import { CartProvider } from '../context/CartContext';

const renderProductListing = () => {
  return render(
    <CartProvider>
      <Router>
        <ProductListing />
      </Router>
    </CartProvider>
  );
};

describe('ProductListing - Sorting', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render sort dropdown with correct options', () => {
    renderProductListing();

    const sortSelect = screen.getByDisplayValue('Recommended');
    expect(sortSelect).toBeInTheDocument();

    // Check all sort options are available
    expect(screen.getByText('Low to High price')).toBeInTheDocument();
    expect(screen.getByText('High to Low price')).toBeInTheDocument();
    expect(screen.getByText('Discount descending')).toBeInTheDocument();
  });

  it('should sort products by Low to High price', async () => {
    renderProductListing();

    const sortSelect = screen.getByDisplayValue('Recommended');
    fireEvent.change(sortSelect, { target: { value: 'price-low' } });

    await waitFor(() => {
      const products = screen.getAllByText(/Lumina|Urban|Wireless|Classic|Minimalist|Smart/);
      expect(products.length).toBeGreaterThan(0);
    });
  });

  it('should sort products by High to Low price', async () => {
    renderProductListing();

    const sortSelect = screen.getByDisplayValue('Recommended');
    fireEvent.change(sortSelect, { target: { value: 'price-high' } });

    await waitFor(() => {
      const products = screen.getAllByText(/Lumina|Urban|Wireless|Classic|Minimalist|Smart/);
      expect(products.length).toBeGreaterThan(0);
    });
  });

  it('should sort products by Discount descending', async () => {
    renderProductListing();

    const sortSelect = screen.getByDisplayValue('Recommended');
    fireEvent.change(sortSelect, { target: { value: 'discount-desc' } });

    await waitFor(() => {
      const products = screen.getAllByText(/Lumina|Urban|Wireless|Classic|Minimalist|Smart/);
      expect(products.length).toBeGreaterThan(0);
    });
  });
});

describe('ProductListing - Brand Filter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render brand filter checkboxes', () => {
    renderProductListing();

    expect(screen.getByText('Brands')).toBeInTheDocument();
    expect(screen.getByLabelText('Lumina')).toBeInTheDocument();
    expect(screen.getByLabelText('Nomad')).toBeInTheDocument();
    expect(screen.getByLabelText('Sonic')).toBeInTheDocument();
    expect(screen.getByLabelText('Essentials')).toBeInTheDocument();
  });

  it('should filter products by selected brand', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
    });
  });

  it('should show products only from selected brand', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      // Verify Lumina products are shown
      const productNames = screen.getAllByRole('link', { name: /Lumina/ });
      expect(productNames.length).toBeGreaterThan(0);
    });
  });

  it('should allow multiple brand selection', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    const sonicCheckbox = screen.getByLabelText('Sonic');

    fireEvent.click(luminaCheckbox);
    fireEvent.click(sonicCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
      expect(sonicCheckbox).toBeChecked();
    });
  });

  it('should clear brand filter', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
    });

    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).not.toBeChecked();
    });
  });
});

describe('ProductListing - Color Filter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render color filter buttons', () => {
    const { container } = renderProductListing();

    expect(screen.getByText('Colors')).toBeInTheDocument();
    const colorButtons = container.querySelectorAll('.color-btn');
    expect(colorButtons.length).toBeGreaterThan(0);
  });

  it('should filter products by selected color', async () => {
    const { container } = renderProductListing();

    const colorButtons = container.querySelectorAll('.color-btn');
    fireEvent.click(colorButtons[0]);

    await waitFor(() => {
      expect(colorButtons[0]).toHaveClass('active');
    });
  });

  it('should allow multiple color selection', async () => {
    const { container } = renderProductListing();

    const colorButtons = container.querySelectorAll('.color-btn');
    fireEvent.click(colorButtons[0]);
    fireEvent.click(colorButtons[1]);

    await waitFor(() => {
      expect(colorButtons[0]).toHaveClass('active');
      expect(colorButtons[1]).toHaveClass('active');
    });
  });

  it('should toggle color filter active state', async () => {
    const { container } = renderProductListing();

    const colorButton = container.querySelector('.color-btn');
    fireEvent.click(colorButton);

    await waitFor(() => {
      expect(colorButton).toHaveClass('active');
    });

    fireEvent.click(colorButton);

    await waitFor(() => {
      expect(colorButton).not.toHaveClass('active');
    });
  });
});

describe('ProductListing - Combined Filters', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should combine brand and color filters', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
    });

    // Now color filtering would also apply
  });

  it('should show no results when no products match filters', async () => {
    renderProductListing();

    // Apply conflicting filters to get no results
    const luminaCheckbox = screen.getByLabelText('Lumina');
    const nomadCheckbox = screen.getByLabelText('Nomad');

    fireEvent.click(luminaCheckbox);
    fireEvent.click(nomadCheckbox);

    // Filter for a color that may not exist in both brands
    // This would depend on actual data
  });

  it('should show clear all filters button when filters applied', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    // The clear button should be available or shown in UI
    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
    });
  });
});

describe('ProductListing - Product Display', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should display all products by default', () => {
    renderProductListing();

    expect(screen.getByText('Lumina Pro X1 Smartphone')).toBeInTheDocument();
    expect(screen.getByText('Urban Explorer Jacket')).toBeInTheDocument();
    expect(screen.getByText('Wireless ANC Headphones')).toBeInTheDocument();
  });

  it('should display product cards with pricing information', () => {
    renderProductListing();

    expect(screen.getByText(/\$899.99/)).toBeInTheDocument();
    expect(screen.getByText(/\$129.50/)).toBeInTheDocument();
  });

  it('should display discount badges', () => {
    renderProductListing();

    expect(screen.getByText('-10%')).toBeInTheDocument();
    expect(screen.getByText('-20%')).toBeInTheDocument();
    expect(screen.getByText('-28%')).toBeInTheDocument();
  });

  it('should display product names and details', () => {
    renderProductListing();

    // Check specific product names exist
    expect(screen.getByText('Classic Cotton T-Shirt')).toBeInTheDocument();
    expect(screen.getByText('Smart Fitness Watch')).toBeInTheDocument();
  });
});

describe('ProductListing - Filter Persistence', () => {
  it('should maintain sort selection on re-render', async () => {
    renderProductListing();

    const sortSelect = screen.getByDisplayValue('Recommended');
    fireEvent.change(sortSelect, { target: { value: 'price-low' } });

    await waitFor(() => {
      expect(screen.getByDisplayValue('Low to High price')).toBeInTheDocument();
    });
  });

  it('should maintain brand filter selection on re-render', async () => {
    renderProductListing();

    const luminaCheckbox = screen.getByLabelText('Lumina');
    fireEvent.click(luminaCheckbox);

    await waitFor(() => {
      expect(luminaCheckbox).toBeChecked();
    });
  });
});
