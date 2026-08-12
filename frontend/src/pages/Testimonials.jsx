import React, { useEffect, useState } from 'react';
import api from '../api';

const fallback = [
  {
    name: 'Husssein Shihab',
    message:
      "Caffeine Cove never disappoints! The coffee is always fresh, rich, and perfectly brewed and the ambiance is cozy, making it my go-to spot for work and relaxation.",
  },
  {
    name: 'Jihad Melham',
    message:
      "I love Caffeine Cove! The coffee is rich and aromatic, and the cozy atmosphere combined with excellent service makes it the perfect spot to relax or get work done.",
  },
  {
    name: 'Mohammad Abdulghani',
    message:
      "Caffeine Cove is always amazing! Their coffee is perfectly brewed, fresh, and full of flavor, and the friendly service makes every visit enjoyable.",
  },
];

export default function Testimonials() {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    api
      .get('/testimonials')
      .then((res) => {
        if (res.data?.length) setItems(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="section">
      <h2 className="text-center text-2xl font-bold tracking-wide mb-10">WHAT OUR CLIENTS SAY</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t) => (
          <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm text-center">
            <div className="w-14 h-14 rounded-full bg-coffee-100 mx-auto mb-4 flex items-center justify-center text-xl">
              {t.name.charAt(0)}
            </div>
            <h4 className="font-semibold mb-2">{t.name}</h4>
            <p className="text-sm text-espresso/65">{t.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
