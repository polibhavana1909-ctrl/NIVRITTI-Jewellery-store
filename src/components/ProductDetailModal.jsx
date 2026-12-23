import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Heart,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Gem,
  Scale,
  Info,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR, DEMO_RATES } from '../utils/pricing';
import LuxuryImage from './LuxuryImage';
import ProductCard from './ProductCard';

export default function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    products,
    isInWishlist,
    toggleWishlist,
    addToCart,
    setIsCartOpen,
    openTryOnWithProduct,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedProduct]);

  const gallery = useMemo(() => {
    if (!selectedProduct) return [];
    return selectedProduct.gallery && selectedProduct.gallery.length > 0
      ? selectedProduct.gallery
      : [{ src: selectedProduct.image, label: 'Front View', shortLabel: 'Front' }];
  }, [selectedProduct]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!selectedProduct) return;
      if (e.key === 'Escape') setSelectedProduct(null);
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct, setSelectedProduct, gallery.length]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = products.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    );
    const sameCollection = products.filter(
      (p) =>
        p.id !== selectedProduct.id &&
        p.category !== selectedProduct.category &&
        p.collection === selectedProduct.collection
    );
    return [...sameCategory.slice(0, 2), ...sameCollection.slice(0, 1)].slice(0, 3);
  }, [products, selectedProduct]);

  if (!selectedProduct) return null;

  const wishlisted = isInWishlist(selectedProduct.id);
  const pricing = calculatePriceBreakdown(selectedProduct);
  const currentImg = gallery[activeImageIdx] || gallery[0];

  const handlePrev = () => setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  const handleNext = () => setActiveImageIdx((prev) => (prev + 1) % gallery.length);

  return (
    <div
      className="modal-backdrop"
      onClick={() => setSelectedProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedProduct.name} product details`}
    >
      <div className="pdp-modal pdp-ivory" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={() => setSelectedProduct(null)}
          aria-label="Close product details"
        >
          <X size={21} />
        </button>

        <div className="pdp-grid">
          {/* Upgraded 5-View Gallery Column */}
          <div className="pdp-gallery">
            <div className="pdp-main-stage">
              <LuxuryImage
                key={currentImg.src}
                src={currentImg.src}
                alt={`${selectedProduct.name} — ${currentImg.label}`}
                className="pdp-main-img"
                theme="gold"
                placeholderLabel={currentImg.label}
                loading="eager"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    className="pdp-nav-arrow pdp-nav-prev"
                    onClick={handlePrev}
                    aria-label="Previous view"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    className="pdp-nav-arrow pdp-nav-next"
                    onClick={handleNext}
                    aria-label="Next view"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
              <span className="stage-caption">
                {activeImageIdx + 1}/{gallery.length} · {currentImg.label}
              </span>
            </div>

            {/* Quick View-Switcher Tabs */}
            {gallery.length > 1 && (
              <div className="pdp-view-tabs" role="tablist" aria-label="Product gallery views">
                {gallery.map((g, idx) => (
                  <button
                    key={`tab-${g.src}-${idx}`}
                    role="tab"
                    aria-selected={idx === activeImageIdx}
                    className={`pdp-view-tab ${idx === activeImageIdx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    {g.shortLabel || g.label}
                  </button>
                ))}
              </div>
            )}

            {/* Clickable Thumbnails */}
            {gallery.length > 1 && (
              <div className="pdp-thumbs">
                {gallery.map((g, idx) => (
                  <button
                    key={`${g.src}-${idx}`}
                    className={`pdp-thumb ${idx === activeImageIdx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View ${g.label}`}
                  >
                    <LuxuryImage
                      src={g.src}
                      alt={g.label}
                      theme="gold"
                      placeholderLabel={g.shortLabel || g.label}
                    />
                    <span className="pdp-thumb-label">{g.shortLabel || g.label}</span>
                  </button>
                ))}
              </div>
            )}

            {currentImg.stylingNote && (
              <div className="pdp-model-meta">
                <strong>Styling Context:</strong> {currentImg.stylingNote}
              </div>
            )}

            <div className="pdp-authenticity-note">
              <Info size={14} />
              <span>
                Concept photography &amp; bespoke local illustration plates only. Not verified real
                inventory, real gold, or certified diamonds.
              </span>
            </div>
          </div>

          {/* Information Column */}
          <div className="pdp-info">
            <div className="pdp-top-meta">
              <span className="demo-badge">
                DEMO DATA · {selectedProduct.collection.toUpperCase()} COLLECTION
              </span>
              <span className="pdp-sku">SKU: {selectedProduct.sku}</span>
            </div>

            <span className="pdp-category">{selectedProduct.category}</span>
            <h2 className="pdp-title">{selectedProduct.name}</h2>

            <div className="pdp-price-hero">
              <strong>{formatINR(pricing.totalPrice)}</strong>
              <span>Illustrative Price · Inclusive of {pricing.gstPercent}% Demo GST</span>
            </div>

            <p className="pdp-description">{selectedProduct.description}</p>

            {/* Primary Spec Grid */}
            <div className="pdp-spec-grid">
              <div className="spec-tile">
                <ShieldCheck size={16} />
                <div>
                  <small>Purity / Metal</small>
                  <strong>{selectedProduct.purity}</strong>
                </div>
              </div>
              <div className="spec-tile">
                <Scale size={16} />
                <div>
                  <small>Approx. Weight</small>
                  <strong>{selectedProduct.weightGrams} grams (Demo)</strong>
                </div>
              </div>
              {selectedProduct.diamondInfo && (
                <div className="spec-tile spec-wide">
                  <Gem size={16} />
                  <div>
                    <small>Diamond Information (Illustrative Demo)</small>
                    <strong>
                      {selectedProduct.diamondInfo.totalCarat} ·{' '}
                      {selectedProduct.diamondInfo.clarity} ·{' '}
                      {selectedProduct.diamondInfo.colour} · {selectedProduct.diamondInfo.cut}
                    </strong>
                  </div>
                </div>
              )}
            </div>

            {/* Transparent Price Breakdown */}
            <div className="price-breakdown-card">
              <div className="breakdown-header">
                <h4>Illustrative Price Breakdown (DEMO DATA)</h4>
                <span>Demo Rate: ₹{pricing.ratePerGram.toLocaleString('en-IN')}/g</span>
              </div>
              <div className="breakdown-row">
                <span>Estimated Metal Value ({selectedProduct.weightGrams} g)</span>
                <span>{formatINR(pricing.metalValue)}</span>
              </div>
              {pricing.stoneValue > 0 && (
                <div className="breakdown-row">
                  <span>Illustrative Stones / Diamonds</span>
                  <span>{formatINR(pricing.stoneValue)}</span>
                </div>
              )}
              <div className="breakdown-row">
                <span>Making Charges ({pricing.makingChargePercent}% Demo)</span>
                <span>{formatINR(pricing.makingCharges)}</span>
              </div>
              <div className="breakdown-row">
                <span>GST ({DEMO_RATES.gstPercent}% Illustrative)</span>
                <span>{formatINR(pricing.gstAmount)}</span>
              </div>
              <div className="breakdown-row total">
                <span>Total Illustrative Price</span>
                <strong>{formatINR(pricing.totalPrice)}</strong>
              </div>
            </div>

            {/* Craftsmanship Notes */}
            {selectedProduct.craftNotes && (
              <div className="pdp-craft-notes">
                <h4>Craftsmanship &amp; Fastening Notes</h4>
                <ul>
                  {selectedProduct.craftNotes.map((note) => (
                    <li key={note}>
                      <Check size={13} />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pdp-actions">
              <button
                className="btn btn-burgundy pdp-bag-btn"
                onClick={() => {
                  addToCart(selectedProduct.id);
                  setSelectedProduct(null);
                  setIsCartOpen(true);
                }}
              >
                <ShoppingBag size={16} />
                Add to Bag
              </button>
              <button
                className={`btn btn-outline-dark pdp-wish-btn ${wishlisted ? 'wishlisted' : ''}`}
                onClick={() => toggleWishlist(selectedProduct.id)}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            {selectedProduct.tryOnType && (
              <button
                className="btn btn-outline-gold btn-full btn-sm pdp-tryon-btn"
                onClick={() => {
                  const id = selectedProduct.id;
                  setSelectedProduct(null);
                  openTryOnWithProduct(id);
                }}
              >
                <Sparkles size={14} />
                Preview in Virtual Try-On Prototype
              </button>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pdp-related">
            <div className="pdp-related-head">
              <h3>You May Also Admire</h3>
              <span>Curated from {selectedProduct.category} &amp; related creations</span>
            </div>
            <div className="products-grid products-grid-3">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
