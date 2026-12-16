import React, { useState } from 'react';

export function QuantityTracker() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="d-flex align-items-center gap-2">
      <button
        className="btn btn-outline-secondary btn-sm"
        onClick={() => setQuantity(q => Math.max(1, q - 1))}
        disabled={quantity === 1}
      >
        -
      </button>
      <span className="fw-bold px-2">{quantity}</span>
      <button className="btn btn-outline-secondary btn-sm" onClick={() => setQuantity(q => q + 1)}>+</button>
    </div>
  );
}
