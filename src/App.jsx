import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider, homeForRole, useAuth } from './context/AuthContext';
import Catalog from './pages/Catalog';
import Login from './pages/Login';
import AddProductForm from './components/AddProductForm';
import ProtectedRoute from './components/ProtectedRoute';
import { ThemeToggle } from './components/ThemeToggle';
import sampleProducts from './data/sampleProducts';

function NavigationBar({ isDarkMode, setIsDarkMode }) {
  const { state } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4 mb-4 flex-wrap gap-2">
      <Link className="navbar-brand" to={user ? homeForRole(user.role) : '/login'}>ReactStore SPA</Link>
      {user && user.role === 'admin' && <Link className="nav-link" to="/add-product">Add Product</Link>}
      <Link className="nav-link" to="/cart">
        Cart <span className="badge bg-primary">{totalItems}</span>
      </Link>
      {user ? (
        <div className="d-flex align-items-center gap-3">
          <span className="navbar-text text-white">Hi, {user.name} ({user.role})</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
          <Link className="nav-link" to="/">Products</Link>
          <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
      ) : (
        <div className="d-flex align-items-center gap-3">
          <Link className="nav-link" to="/">Products</Link>
          <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
      )}
    </nav>
  );
}

function CartPage() {
  const { state, dispatch } = useCart();
  const totalCost = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="card shadow-sm border-0 p-4">
      {state.items.map(item => (
        <div key={item.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
          <span>
            {item.title} - ${item.price} x {item.quantity}
          </span>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
          >
            Remove
          </button>
        </div>
      ))}
      <h5 className="mt-3">Total: ${totalCost.toFixed(2)}</h5>
      <button className="btn btn-outline-secondary" onClick={() => dispatch({ type: 'CLEAR_CART' })}>
        Clear All
      </button>
    </div>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  // The bundled sample catalog is the starting state, so products are on screen on the
  // very first render and never depend on the network. The fakestoreapi request below
  // upgrades it to the live catalog when it succeeds.
  const [products, setProducts] = useState(sampleProducts);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadProducts = () => {
    setLoading(true);
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        const liveProducts = Array.isArray(res.data) ? res.data : [];
        if (liveProducts.length > 0) {
          setProducts(liveProducts);
          setUsingSampleData(false);
        } else {
          setProducts(sampleProducts);
          setUsingSampleData(true);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('API Error:', err);
        setProducts(sampleProducts);
        setUsingSampleData(true);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAddProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <Router basename={import.meta.env.BASE_URL}>
          <div style={{ minHeight: '100vh', backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
            <NavigationBar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            <div className="container pb-5">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Catalog
                        products={products}
                        loading={loading}
                        usingSampleData={usingSampleData}
                        onRetry={loadProducts}
                      />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-product"
                  element={
                    <ProtectedRoute role="admin">
                      <AddProductForm onAddProduct={handleAddProduct} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
