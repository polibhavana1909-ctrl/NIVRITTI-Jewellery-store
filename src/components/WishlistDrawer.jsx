import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR } from '../utils/pricing';
import LuxuryImage from './LuxuryImage';

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistProducts,
    toggleWishlist,
    addToCart,
    setIsCartOpen,
    setSelectedProduct,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setIsWishlistOpen(false)}>
      <aside
        className="side-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Saved Wishlist"
      >
        <div className="drawer-header">
          <div>
            <h3>Your Wishlist</h3>
            <p>{wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'creation' : 'creations'} · Local browser memory</p>
          </div>
          <button
            className="icon-btn"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <X size={21} />
          </button>
        </div>

        <div className="drawer-body">
          {wishlistProducts.length === 0 ? (
            <div className="drawer-empty">
              <Heart size={36} strokeWidth={1.2} />
              <h4>No treasured favourites yet</h4>
              <p>
                Tap the heart icon on any gold, diamond, or bridal creation to save it here even
                after refreshing the page.
              </p>
              <button
                className="btn btn-burgundy btn-sm"
                onClick={() => setIsWishlistOpen(false)}
              >
                Explore Collections
              </button>
            </div>
          ) : (
            <div className="drawer-items">
              {wishlistProducts.map((product) => {
                const pricing = calculatePriceBreakdown(product);
                return (
                  <div key={product.id} className="drawer-item">
                    <button
                      className="drawer-item-img"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        setSelectedProduct(product);
                      }}
                    >
                      <LuxuryImage
                        src={product.image}
                        alt={product.name}
                        theme={product.collection}
                        placeholderLabel={product.category}
                      />
                    </button>
                    <div className="drawer-item-info">
                      <span className="drawer-item-cat">{product.category}</span>
                      <h4>{product.name}</h4>
                      <div className="drawer-item-price">{formatINR(pricing.totalPrice)} (Demo)</div>
                      <div className="drawer-item-actions">
                        <button
                          className="btn btn-burgundy btn-sm"
                          onClick={() => {
                            addToCart(product.id);
                            toggleWishlist(product.id);
                            setIsWishlistOpen(false);
                            setIsCartOpen(true);
                          }}
                        >
                          <ShoppingBag size={13} />
                          Move to Bag
                        </button>
                        <button
                          className="remove-item-btn"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
