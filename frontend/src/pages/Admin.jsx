import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [reservations, setReservations] = useState([]);
  const [tab, setTab] = useState('orders');

  const load = () => {
    api.get('/orders').then((res) => {
      setOrders(res.data.orders);
      setGrandTotal(res.data.grandTotal);
    });
    api.get('/reservations').then((res) => setReservations(res.data)).catch(() => {});
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    load();
  };

  return (
    <section className="section">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTab('orders')}
          className={`px-4 py-2 rounded-full text-sm font-semibold ${
            tab === 'orders' ? 'bg-coffee-600 text-white' : 'bg-white'
          }`}
        >
          Orders / Bill
        </button>
        <button
          onClick={() => setTab('reservations')}
          className={`px-4 py-2 rounded-full text-sm font-semibold ${
            tab === 'reservations' ? 'bg-coffee-600 text-white' : 'bg-white'
          }`}
        >
          Reservations
        </button>
      </div>

      {tab === 'orders' && (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <p className="font-semibold">Order ID: {order._id.slice(-6)}</p>
                  <p className="text-xs text-espresso/50">
                    {order.user?.fullName} · {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="border border-espresso/15 rounded-lg text-xs px-3 py-2"
                >
                  {['pending', 'preparing', 'ready', 'completed', 'cancelled'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-espresso/50 border-b">
                    <th className="py-1">Item</th>
                    <th className="py-1">Qty</th>
                    <th className="py-1">Price</th>
                    <th className="py-1">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((it, idx) => (
                    <tr key={idx} className="border-b last:border-0">
                      <td className="py-1">{it.name}</td>
                      <td className="py-1">{it.qty}</td>
                      <td className="py-1">${it.price.toFixed(2)}</td>
                      <td className="py-1">${(it.qty * it.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {orders.length === 0 && <p className="text-sm text-espresso/50">No orders yet.</p>}

          <div className="bg-espresso text-white rounded-xl p-5 flex justify-between font-semibold">
            <span>Grand Total for All Orders</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      )}

      {tab === 'reservations' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-coffee-50 text-left">
              <tr>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">People</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="py-3 px-4">{r.name}</td>
                  <td className="py-3 px-4">{r.email}</td>
                  <td className="py-3 px-4">{r.people}</td>
                  <td className="py-3 px-4">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="py-3 px-4">{r.time}</td>
                  <td className="py-3 px-4">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {reservations.length === 0 && (
            <p className="text-sm text-espresso/50 p-4">No reservations yet.</p>
          )}
        </div>
      )}
    </section>
  );
}
