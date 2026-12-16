import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Catalog({ products, loading }) {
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

      {loading ? (
        <p className="text-muted">Loading...</p>
      ) : (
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
      )}
    </div>
  );
}
