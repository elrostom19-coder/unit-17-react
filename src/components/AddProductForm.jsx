import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddProductForm({ onAddProduct }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: "men's clothing",
    image: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      alert('Please fill in title and price.');
      return;
    }

    const newProduct = {
      ...formData,
      id: Date.now(),
      price: parseFloat(formData.price),
      originalPrice: parseFloat(formData.price) * 1.15,
      image: formData.image.trim() || 'https://via.placeholder.com/200?text=New+Product'
    };

    onAddProduct(newProduct);
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-4" style={{ maxWidth: '520px' }}>
      <div className="mb-3">
        <label className="form-label fw-semibold">Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" required />
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Price</label>
        <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="form-control" required />
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Category</label>
        <select name="category" value={formData.category} onChange={handleChange} className="form-select">
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Image URL</label>
        <input type="url" name="image" value={formData.image} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold">Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} className="form-control" rows="3"></textarea>
      </div>
      <button type="submit" className="btn btn-primary">Save & View in Catalog</button>
    </form>
  );
}
