import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import { Trash2 } from 'lucide-react';

const emojiFor = (name) => {
  const map = { Espresso: '☕', Americano: '☕', Latte: '🥛', Cappuccino: '☕', Macchiato: '🥤', Cortado: '🍮' };
  return map[name] || '☕';
};

export default function Menu() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState({});
  const [status, setStatus] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/menu').then((res) => setItems(res.data)).catch(() => setItems(fallbackMenu));
  }, []);

  const addToCart = (item) => {
    setCart((prev) => ({ ...prev, [item.name]: { ...item, qty: (prev[item.name]?.qty || 0) + 1 } }));
  };

  const removeFromCart = (name) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  const cartItems = Object.values(cart);
  const total = cartItems.reduce((s, i) => s + i.qty * i.price, 0);

  const checkout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (cartItems.length === 0) {
      setStatus('Your cart is empty.');
      return;
    }
    try {
      await api.post('/orders', {
        items: cartItems.map(({ name, qty, price }) => ({ name, qty, price })),
      });
      setStatus('Order placed! Thank you.');
      setCart({});
    } catch (err) {
      setStatus(err.response?.data?.message || 'Could not place order');
    }
  };

  return (
    <section className="section">
      <h2 className="text-center text-2xl font-bold tracking-wide mb-10">OUR CAFEINE MENU</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-coffee-100 flex items-center justify-center text-2xl">
                {emojiFor(item.name)}
              </div>
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-xs text-espresso/60 max-w-xs">{item.description}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold mb-2">${item.price.toFixed(2)}</p>
              <button onClick={() => addToCart(item)} className="btn-primary !px-4 !py-2 text-xs">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <div className="mt-12 bg-white rounded-xl p-6 shadow-sm max-w-md mx-auto">
          <h3 className="font-semibold mb-4">Your Cart</h3>
          <ul className="space-y-2 text-sm mb-4">
            {cartItems.map((i) => (
              <li key={i.name} className="flex justify-between items-center">
                <span>
                  {i.name} × {i.qty}
                </span>
                <span className="flex items-center gap-3">
                  <span>${(i.qty * i.price).toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(i.name)}
                    className="text-red-500 hover:text-red-700"
                    aria-label={`Remove ${i.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-semibold border-t pt-3 mb-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button onClick={checkout} className="btn-primary w-full text-center">
            Checkout
          </button>
          {status && <p className="text-sm text-coffee-700 mt-3 text-center">{status}</p>}
        </div>
      )}
    </section>
  );
}

const fallbackMenu = [
  { name: 'Espresso', description: 'Rich and bold espresso shot with a hint of vanilla', price: 3 },
  { name: 'Americano', description: 'Rich espresso with hot water for a smooth finish', price: 15 },
  { name: 'Latte', description: 'Smooth and creamy latte with a hint of vanilla', price: 7 },
  { name: 'Cappuccino', description: 'Rich and bold espresso shot topped with velvety foam', price: 7 },
  { name: 'Macchiato', description: 'Rich espresso with hot water for a smooth finish', price: 9 },
  { name: 'Cortado', description: 'Rich espresso cut with a small amount of warm milk', price: 12 },
];