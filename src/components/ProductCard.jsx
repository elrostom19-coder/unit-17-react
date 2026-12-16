import React from 'react';

const ProductCard = ({ title, price, originalPrice, category, image }) => {
  const discount = originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={image || 'https://via.placeholder.com/200?text=No+Image'}
        className="card-img-top p-3"
        alt={title}
        style={{ height: '200px', objectFit: 'contain' }}
      />
      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary mb-2 align-self-start text-capitalize">{category}</span>
        <h6 className="card-title text-truncate" title={title}>{title}</h6>
        <div className="mt-auto pt-2 d-flex align-items-center justify-content-between">
          <div>
            <span className="h5 text-primary fw-bold mb-0">${price}</span>
            {originalPrice > price && (
              <span className="text-muted text-decoration-line-through ms-2 small">${originalPrice}</span>
            )}
          </div>
          {discount > 0 && <span className="badge bg-danger">-{discount}%</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
