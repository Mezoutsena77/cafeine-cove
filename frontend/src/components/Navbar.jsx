import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-espresso/10">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-coffee-600 flex items-center justify-center text-white font-display font-bold">
            C
          </span>
          <span className="font-display font-bold text-xl">caffeine cove</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-coffee-700' : 'text-espresso/80 hover:text-coffee-700'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm font-semibold text-coffee-700">
                  Admin
                </Link>
              )}
              <span className="text-sm text-espresso/70">Hi, {user.fullName.split(' ')[0]}</span>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="btn-outline !px-4 !py-2 text-sm"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-coffee-700">
                LOG IN
              </Link>
              <Link to="/signup" className="btn-primary !px-5 !py-2 text-sm">
                SIGN UP
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4 bg-cream border-t border-espresso/10">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium">
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <button
              onClick={() => {
                logout();
                setOpen(false);
                navigate('/');
              }}
              className="btn-outline text-sm"
            >
              Log Out
            </button>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" onClick={() => setOpen(false)} className="btn-outline text-sm flex-1 text-center">
                Log In
              </Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary text-sm flex-1 text-center">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
