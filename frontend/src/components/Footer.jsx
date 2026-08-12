import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream/80 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-display font-bold text-xl text-white mb-2">caffeine cove</div>
          <p className="text-sm">
            Great coffee should make a difference — sourced ethically, brewed with care.
          </p>
        </div>
        <div className="text-sm space-y-1">
          <p className="font-semibold text-white mb-2">Visit Us</p>
          <p>Riyadh, Saudi Arabia</p>
          <p>Open daily · 7am – 10pm</p>
        </div>
        <div className="text-sm space-y-1">
          <p className="font-semibold text-white mb-2">Contact</p>
          <p>hello@caffeinecove.com</p>
          <p>+966 000 000 000</p>
        </div>
      </div>
      <div className="text-center text-xs py-4 border-t border-white/10">
        © {new Date().getFullYear()} Caffeine Cove. All rights reserved.
      </div>
    </footer>
  );
}
