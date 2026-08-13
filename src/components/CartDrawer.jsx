import React, { useState } from 'react';
import { wixClient } from '../lib/wixClient';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) {
  const [redirecting, setRedirecting] = useState(false);

  if (!isOpen) return null;

  const lineItems = cart?.lineItems || [];
  const subtotal = cart?.subtotal?.formattedAmount || cart?.subtotal?.amount || '$0.00';

  const handleCheckout = async () => {
    try {
      setRedirecting(true);
      const { checkoutUrl } = await wixClient.currentCart.createCheckoutUrl({
        channelType: 'WEB',
      });
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Could not initiate checkout. Ensure your Wix site is published.');
      setRedirecting(false);
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="cart-body">
          {lineItems.length === 0 ? (
            <p className="empty-cart-text">Your cart is empty.</p>
          ) : (
            <ul className="cart-item-list">
              {lineItems.map((item) => (
                <li key={item._id} className="cart-item">
                  <img
                    src={item.image || 'https://via.placeholder.com/80'}
                    alt={item.productName?.original || item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-details">
                    <h4 className="cart-item-title">{item.productName?.original || item.name}</h4>
                    <p className="cart-item-price">{item.price?.formattedAmount}</p>

                    <div className="quantity-controls">
                      <button
                        onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}>
                        +
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => onRemoveItem(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lineItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal:</span>
              <strong>{subtotal}</strong>
            </div>
            <button
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={redirecting}
            >
              {redirecting ? 'Redirecting to Checkout...' : 'Proceed to Checkout'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}