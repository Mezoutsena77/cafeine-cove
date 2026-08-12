import React from 'react';

export default function About() {
  return (
    <section className="section grid md:grid-cols-2 gap-12 items-center">
      <div className="w-full h-72 rounded-2xl bg-coffee-100 flex items-center justify-center text-7xl">
        ☕
      </div>
      <div>
        <p className="text-coffee-600 font-semibold mb-2">Caffeine Cove</p>
        <h2 className="text-3xl font-bold mb-6">About Info</h2>

        <div className="space-y-5 text-espresso/75 text-sm leading-relaxed">
          <p>
            Coffee is more than just a beverage; it's a ritual, a moment of solace in a hectic
            world. At Caffeine Cove, we understand the profound impact a perfect cup of coffee can
            have on your day. Our journey began with a simple idea: to create a haven for coffee
            lovers where quality meets comfort.
          </p>
          <div>
            <h4 className="font-semibold text-espresso mb-1">A Cozy Escape</h4>
            <p>
              Step into Caffeine Cove, and you'll be greeted by the rich aroma of freshly brewed
              coffee and the warm ambiance of a cozy café. Our space is designed to be your escape
              from the hustle and bustle, a place where you can unwind, connect, and savor every
              sip.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-espresso mb-1">Quality &amp; Sustainability</h4>
            <p>
              At Caffeine Cove, we believe that great coffee should not only taste good but also do
              good. That's why we prioritize quality and sustainable practices in every cup. From
              our ethically sourced beans to our eco-friendly packaging, we're committed to making a
              positive impact on the world around us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
