import React from 'react';

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <h1 className="brand-logo">Modern Store</h1>
        <button className="cart-badge-btn" onClick={onOpenCart} aria-label="Open Cart">
          <svg className="cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}