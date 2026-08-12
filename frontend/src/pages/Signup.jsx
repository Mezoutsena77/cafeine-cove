import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

 const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      await signup(fullName, email, password);
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      const msg = data?.message || data?.errors?.[0]?.msg || 'Signup failed';
      setError(msg);
    }
  };
  
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">
      <form onSubmit={submit} className="bg-white rounded-xl p-8 shadow-sm w-full max-w-sm space-y-4">
        <h2 className="text-center font-display font-bold text-xl mb-4">Create Account</h2>
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
        />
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
        <input
          required
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Confirm Password"
          className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full text-center">
          Sign Up
        </button>
        <p className="text-center text-sm text-espresso/60">
          Already have an account?{' '}
          <Link to="/login" className="text-coffee-700 font-semibold">
            Log In
          </Link>
        </p>
      </form>
    </section>
  );
}
