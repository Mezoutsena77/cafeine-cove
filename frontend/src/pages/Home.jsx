import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="section grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-coffee-600 font-semibold mb-3">Black coffee is awesome</p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.05] mb-6">
            TIME DISCOVER
            <br />
            COFFEE HOUSE
          </h1>
          <p className="text-espresso/70 max-w-md mb-8">
            We care about quality and sustainability, sourcing ethically and using eco-friendly
            practices — because great coffee should make a difference.
          </p>
          <Link to="/menu" className="btn-primary">
            Explore Menu
          </Link>
        </div>
        <div className="relative flex justify-center">
          <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-coffee-100 flex items-center justify-center text-8xl">
            ☕
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="section grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: '🌱', title: 'Ethically Sourced', text: 'Beans sourced with sustainable, eco-friendly practices.' },
            { icon: '🔥', title: 'Freshly Roasted', text: 'Small batches, roasted daily for peak flavor.' },
            { icon: '❤️', title: 'Made With Care', text: 'Every cup crafted by baristas who love the craft.' },
          ].map((f) => (
            <div key={f.title} className="p-6">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-espresso/60">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
