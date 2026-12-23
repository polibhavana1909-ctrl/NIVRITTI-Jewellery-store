import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldAlert } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/pricing';
import LuxuryImage from './LuxuryImage';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cartDetailed,
    cartCount,
    cartSubtotalBeforeGst,
    cartGstTotal,
    cartGrandTotal,
    updateCartQuantity,
    removeFromCart,
    setIsCheckoutOpen,
    setSelectedProduct,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
      <aside
        className="side-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
      >
        <div className="drawer-header">
          <div>
            <h3>Shopping Bag</h3>
            <p>{cartCount} {cartCount === 1 ? 'creation' : 'creations'} · Saved locally</p>
          </div>
          <button
            className="icon-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
          >
            <X size={21} />
          </button>
        </div>

        <div className="drawer-body">
          {cartDetailed.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={36} strokeWidth={1.2} />
              <h4>Your bag is currently empty</h4>
              <p>
                Explore our Gold, Royal Diamond, and Bridal collections to curate your heritage
                wishlist or demo order.
              </p>
              <button
                className="btn btn-burgundy btn-sm"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <div className="drawer-items">
              {cartDetailed.map(({ product, pricing, quantity, lineTotal }) => (
                <div key={product.id} className="drawer-item">
                  <button
                    className="drawer-item-img"
                    onClick={() => {
                      setIsCartOpen(false);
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
                    <span className="drawer-item-sku">{product.sku}</span>
                    <div className="drawer-item-price">{formatINR(pricing.totalPrice)} each</div>
                    <div className="drawer-item-actions">
                      <div className="qty-control">
                        <button
                          onClick={() => updateCartQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(product.id, quantity + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <strong className="drawer-line-total">{formatINR(lineTotal)}</strong>
                      <button
                        className="remove-item-btn"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        title="Remove"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartDetailed.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-summary-row">
              <span>Subtotal (Before GST)</span>
              <span>{formatINR(cartSubtotalBeforeGst)}</span>
            </div>
            <div className="drawer-summary-row">
              <span>Illustrative GST (3%)</span>
              <span>{formatINR(cartGstTotal)}</span>
            </div>
            <div className="drawer-summary-row total">
              <span>Estimated Total (Demo)</span>
              <strong>{formatINR(cartGrandTotal)}</strong>
            </div>

            <div className="demo-notice-strip">
              <ShieldAlert size={14} />
              <span>Demo checkout only — no real payment will be charged.</span>
            </div>

            <button
              className="btn btn-burgundy btn-full"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            >
              Proceed to Demo Checkout
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
