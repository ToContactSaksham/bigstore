import React, { useEffect, useState } from 'react';
import { wixClient } from '../lib/wixClient';

export default function ProductGrid({ onAddToCart }) {
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        // Fetch up to 10 products dynamically from Wix Stores
        const response = await wixClient.products.queryProducts().limit(10).find();
        setProductList(response.items || []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please check your Wix Client configuration.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const handleAdd = async (productId) => {
    setAddingId(productId);
    await onAddToCart(productId);
    setAddingId(null);
  };

  // Task 3: Skeleton Loader State
  if (loading) {
    return (
      <div className="product-grid">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="product-card skeleton-card">
            <div className="skeleton skeleton-image"></div>
            <div className="skeleton skeleton-text"></div>
            <div className="skeleton skeleton-text short"></div>
            <div className="skeleton skeleton-btn"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="product-grid">
      {productList.map((product) => {
        const imageUrl = product.media?.mainMedia?.image?.url || 'https://via.placeholder.com/300';
        const formattedPrice = product.priceData?.formatted?.price || product.price?.formatted?.price || `$${product.price?.price}`;

        return (
          <div key={product._id} className="product-card">
            <div className="image-wrapper">
              <img src={imageUrl} alt={product.name} loading="lazy" />
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-price">{formattedPrice}</p>
              <button
                className="add-to-cart-btn"
                onClick={() => handleAdd(product._id)}
                disabled={addingId === product._id}
              >
                {addingId === product._id ? (
                  <span className="spinner"></span>
                ) : (
                  'Add to Cart'
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}