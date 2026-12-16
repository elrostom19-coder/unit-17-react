import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { homeForRole, useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, accounts } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(form.username, form.password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(homeForRole(result.user.role));
  };

  return (
    <div className="card shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '420px' }}>
      <h4 className="mb-4 text-center">Sign In</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Username</label>
          <input type="text" name="username" value={form.username} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Log In</button>
      </form>
      <hr />
      <p className="small text-muted mb-1">Demo accounts</p>
      {accounts.map((account) => (
        <button
          key={account.username}
          type="button"
          className="btn btn-outline-secondary btn-sm me-1 mb-1"
          onClick={() => setForm({ username: account.username, password: account.password })}
        >
          {account.username} / {account.password}
        </button>
      ))}
    </div>
  );
}
