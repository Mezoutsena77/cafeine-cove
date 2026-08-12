import React, { useState } from 'react';
import api from '../api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', people: 1, date: '', time: '', message: '' });
  const [status, setStatus] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      await api.post('/reservations', form);
      setStatus('Table booked! We look forward to seeing you.');
      setForm({ name: '', email: '', people: 1, date: '', time: '', message: '' });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Something went wrong, please try again.');
    }
  };

  return (
    <section className="section">
      <p className="text-center text-coffee-600 font-semibold mb-1">What Happens Here</p>
      <h2 className="text-center text-2xl font-bold tracking-wide mb-10">RESERVATION AREA</h2>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="w-full h-80 rounded-xl overflow-hidden bg-coffee-100 flex items-center justify-center text-6xl">
          🗺️
        </div>

        <form onSubmit={submit} className="bg-white rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="font-semibold mb-2">Book a Table</h3>
          <input
            required
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Your Name"
            className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
          />
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Your Email"
            className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
          />
          <input
            required
            type="number"
            min="1"
            name="people"
            value={form.people}
            onChange={onChange}
            placeholder="Your People"
            className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              required
              type="date"
              name="date"
              value={form.date}
              onChange={onChange}
              className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
            />
            <input
              required
              type="time"
              name="time"
              value={form.time}
              onChange={onChange}
              className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            placeholder="Your Message"
            rows="3"
            className="w-full border border-espresso/15 rounded-lg px-4 py-3 text-sm"
          />
          <button type="submit" className="btn-primary w-full text-center">
            Book a Table
          </button>
          {status && <p className="text-sm text-coffee-700 text-center">{status}</p>}
        </form>
      </div>
    </section>
  );
}
