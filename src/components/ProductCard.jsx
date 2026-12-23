import React from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR } from '../utils/pricing';
import LuxuryImage from './LuxuryImage';

export default function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist, addToCart, setSelectedProduct } = useStore();
  const pricing = calculatePriceBreakdown(product);
  const wishlisted = isInWishlist(product.id);
  const galleryCount = product.gallery ? product.gallery.length : 1;

  return (
    <article className="product-card card-gold">
      {/* Image Stage */}
      <div
        className="product-media"
        onClick={() => setSelectedProduct(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedProduct(product);
          }
        }}
        aria-label={`View details for ${product.name}`}
      >
        <LuxuryImage
          src={product.image}
          alt={product.name}
          className="product-img"
          theme="gold"
          placeholderLabel={product.category}
        />

        {/* Subtle Top Badges */}
        <div className="product-badges">
          {product.isBestseller && <span className="pill-badge pill-gold">Signature</span>}
          <span className="pill-badge pill-demo">{galleryCount} Views</span>
        </div>

        {/* Wishlist Action */}
        <button
          className={`wishlist-float ${wishlisted ? 'active' : ''}`}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Hover Bar */}
        <div className="product-hover-bar">
          <button
            className="hover-action-btn"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
          >
            <Eye size={14} />
            View Gallery
          </button>
          <button
            className="hover-action-btn primary"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id);
            }}
          >
            <ShoppingBag size={14} />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-category">{product.category}</span>
          <span className="product-sku">{product.sku}</span>
        </div>

        <h3 className="product-title">
          <button onClick={() => setSelectedProduct(product)}>{product.name}</button>
        </h3>

        <p className="product-spec">
          {product.collection.toUpperCase()} · {product.purity.replace(' (Demo Spec)', '')} ·{' '}
          {product.weightGrams} g
        </p>

        <div className="product-price-row">
          <div>
            <span className="product-price">{formatINR(pricing.totalPrice)}</span>
            <span className="product-price-note">Illustrative Demo Price (incl. GST)</span>
          </div>
          <button
            className="card-bag-btn gold"
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to bag`}
            title="Add to Bag"
          >
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
