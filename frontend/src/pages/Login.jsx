import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">
      <form onSubmit={submit} className="bg-white rounded-xl p-8 shadow-sm w-full max-w-sm space-y-4">
        <h2 className="text-center font-display font-bold text-xl mb-4">Welcome Back</h2>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full text-center">
          Log In
        </button>
        <p className="text-center text-sm text-espresso/60">
          Don't have an account?{' '}
          <Link to="/signup" className="text-coffee-700 font-semibold">
            Sign Up
          </Link>
        </p>
      </form>
    </section>
  );
}
