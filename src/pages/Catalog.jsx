import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Catalog({ products, loading, usingSampleData, onRetry }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { dispatch } = useCart();
  const categories = ['all', "men's clothing", "women's clothing", 'jewelery', 'electronics'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="row g-2 align-items-center mb-4">
        <div className="col-md-5">
          <input
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search..."
          />
        </div>
        <div className="col-md-7 d-flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'} text-capitalize`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {usingSampleData && (
        <div className="alert alert-warning py-2 small d-flex flex-wrap align-items-center gap-2">
          <span>Showing the built-in sample catalog because the live product API could not be reached.</span>
          <button className="btn btn-sm btn-outline-dark" onClick={onRetry} disabled={loading}>
            {loading ? 'Trying...' : 'Try again'}
          </button>
        </div>
      )}

      <div className="row">
        {filteredProducts.map(p => (
          <div key={p.id} className="col-md-4 mb-4">
            <ProductCard
              title={p.title}
              price={p.price}
              originalPrice={p.originalPrice || p.price * 1.15}
              category={p.category}
              image={p.image}
            />
            <button
              className="btn btn-success w-100 mt-2"
              onClick={() => dispatch({ type: 'ADD_ITEM', payload: p })}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-muted">No products match your search.</p>
      )}
    </div>
  );
}
