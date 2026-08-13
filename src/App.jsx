import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import { wixClient, WIX_STORES_APP_DEF_ID } from './lib/wixClient';
import './styles.css';

export default function App() {
  const [cart, setCart] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch Cart on Page Load
  const fetchCart = async () => {
    try {
      const currentCartData = await wixClient.currentCart.getCurrentCart();
      setCart(currentCartData);
    } catch (err) {
      // Cart may not exist yet for new session, which is normal
      console.log('No active cart found yet.');
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add Item to Cart
  const handleAddToCart = async (productId) => {
    try {
      const updatedCart = await wixClient.currentCart.addToCurrentCart({
        lineItems: [
          {
            catalogReference: {
              appDefId: WIX_STORES_APP_DEF_ID,
              catalogItemId: productId,
            },
            quantity: 1,
          },
        ],
      });
      setCart(updatedCart.cart);
      setIsCartOpen(true); // Automatically open drawer on addition
    } catch (err) {
      console.error('Failed to add item to cart:', err);
    }
  };

  // Update Item Quantity in Cart
  const handleUpdateQuantity = async (lineItemId, newQuantity) => {
    try {
      const updatedCart = await wixClient.currentCart.updateCurrentCartLineItemQuantity([
        {
          _id: lineItemId,
          quantity: newQuantity,
        },
      ]);
      setCart(updatedCart.cart);
    } catch (err) {
      console.error('Failed to update line item quantity:', err);
    }
  };

  // Remove Item from Cart
  const handleRemoveItem = async (lineItemId) => {
    try {
      const updatedCart = await wixClient.currentCart.removeLineItemsFromCurrentCart([lineItemId]);
      setCart(updatedCart.cart);
    } catch (err) {
      console.error('Failed to remove item from cart:', err);
    }
  };

  // Calculate total items count in cart badge
  const totalCartItems = cart?.lineItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="app-container">
      <Navbar
        cartCount={totalCartItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="main-content">
        <h2 className="section-title">Featured Products</h2>
        <ProductGrid onAddToCart={handleAddToCart} />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}