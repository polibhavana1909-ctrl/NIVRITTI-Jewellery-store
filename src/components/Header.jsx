import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
  PackageSearch,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR } from '../utils/pricing';
import LuxuryImage from './LuxuryImage';

export default function Header() {
  const {
    products,
    wishlistIds,
    cartCount,
    searchQuery,
    setSearchQuery,
    setSelectedProduct,
    setIsCartOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    setIsTrackingOpen,
    openTryOnWithProduct,
    navigateToCatalog,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  const handleNavClick = (sectionId, collectionFilter = null) => {
    setMobileMenuOpen(false);
    if (collectionFilter) {
      navigateToCatalog(collectionFilter, 'All');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span className="announcement-dot" aria-hidden="true" />
          <p>
            <strong>Illustrative Brand Concept</strong> — NIVRITTI (Est. 1980 Storytelling) · Demo Prices &amp; Local Prototype (AWS Integration Planned)
          </p>
          <span className="announcement-dot" aria-hidden="true" />
        </div>
      </div>

      {/* Main Luxury Navigation */}
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="container navbar-inner">
          {/* Mobile menu button */}
          <button
            className="icon-btn mobile-only"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          {/* Left Nav Links */}
          <div className="nav-links desktop-only">
            <button onClick={() => handleNavClick('collections-catalog', 'gold')}>Gold</button>
            <button onClick={() => handleNavClick('collections-catalog', 'diamond')}>Diamonds</button>
            <button onClick={() => handleNavClick('collections-catalog', 'bridal')}>Bridal</button>
            <button onClick={() => handleNavClick('heritage-section')}>Heritage</button>
          </div>

          {/* Center Brand Logo */}
          <a
            href="#top"
            className="brand-logo"
            aria-label="NIVRITTI — Adorned in Heritage Home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="brand-crest" aria-hidden="true">
              <svg viewBox="0 0 36 22" width="32" height="19" fill="none">
                <path
                  d="M18 2L22 10L18 20L14 10L18 2Z"
                  stroke="#C6A15B"
                  strokeWidth="1.2"
                  fill="rgba(198,161,91,0.18)"
                />
                <path d="M4 11H12M24 11H32" stroke="#C6A15B" strokeWidth="1" opacity="0.7" />
                <circle cx="18" cy="10" r="2" fill="#C6A15B" />
              </svg>
            </span>
            <span className="brand-wordmark">NIVRITTI</span>
            <span className="brand-tagline">Adorned in Heritage</span>
          </a>

          {/* Right Nav Links + Utility Icons */}
          <div className="nav-right">
            <div className="nav-links desktop-only">
              <button onClick={() => handleNavClick('showrooms-section')}>Showrooms</button>
              <button onClick={() => openTryOnWithProduct(null)} className="nav-tryon-btn">
                <Sparkles size={13} />
                Try-On
              </button>
            </div>

            <div className="nav-icons">
              <button
                className="icon-btn"
                aria-label="Search Jewellery"
                title="Search"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search size={18} strokeWidth={1.6} />
              </button>
              <button
                className="icon-btn desktop-only"
                aria-label="Track Demo Order"
                title="Track Order (Demo)"
                onClick={() => setIsTrackingOpen(true)}
              >
                <PackageSearch size={18} strokeWidth={1.6} />
              </button>
              <button
                className="icon-btn has-badge"
                aria-label={`Wishlist (${wishlistIds.length} items)`}
                title="Wishlist"
                onClick={() => setIsWishlistOpen(true)}
              >
                <Heart size={18} strokeWidth={1.6} />
                {wishlistIds.length > 0 && <span className="icon-badge">{wishlistIds.length}</span>}
              </button>
              <button
                className="icon-btn has-badge"
                aria-label={`Shopping Bag (${cartCount} items)`}
                title="Shopping Bag"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={18} strokeWidth={1.6} />
                {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Menu">
          <button onClick={() => handleNavClick('collections-catalog', 'gold')}>Gold Collection</button>
          <button onClick={() => handleNavClick('collections-catalog', 'diamond')}>Diamond Collection</button>
          <button onClick={() => handleNavClick('collections-catalog', 'bridal')}>Bridal Collection</button>
          <button onClick={() => handleNavClick('categories-section')}>Shop by Category</button>
          <button onClick={() => handleNavClick('heritage-section')}>Our Heritage</button>
          <button onClick={() => handleNavClick('showrooms-section')}>Showrooms</button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openTryOnWithProduct(null);
            }}
          >
            Virtual Try-On (Prototype)
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsTrackingOpen(true);
            }}
          >
            Track Order (Demo)
          </button>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="modal-backdrop" onClick={() => setIsSearchOpen(false)}>
          <div className="search-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search NIVRITTI">
            <div className="search-panel-top">
              <div className="search-input-wrap">
                <Search size={19} className="search-accent-icon" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search temple harams, jhumkas, diamond sets, or SKU..."
                  aria-label="Search jewellery catalog"
                />
                {searchQuery && (
                  <button
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    Clear
                  </button>
                )}
              </div>
              <button
                className="icon-btn"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={22} />
              </button>
            </div>

            <div className="search-results">
              <p className="search-results-label">
                {searchQuery ? `Results for "${searchQuery}"` : 'Curated Highlights (Demo Catalog)'}
              </p>
              {searchResults.length === 0 ? (
                <p className="empty-inline">
                  No creations matched your search. Try &ldquo;Lakshmi&rdquo;, &ldquo;Kasula&rdquo;, &ldquo;Jhumka&rdquo;, or &ldquo;Diamond&rdquo;.
                </p>
              ) : (
                <div className="search-grid">
                  {searchResults.map((item) => {
                    const pricing = calculatePriceBreakdown(item);
                    return (
                      <button
                        key={item.id}
                        className="search-result-card"
                        onClick={() => {
                          setSelectedProduct(item);
                          setIsSearchOpen(false);
                        }}
                      >
                        <div className="search-thumb">
                          <LuxuryImage
                            src={item.image}
                            alt={item.name}
                            theme={item.collection}
                            placeholderLabel={item.category}
                          />
                        </div>
                        <div className="search-info">
                          <span className="search-cat">{item.category}</span>
                          <strong>{item.name}</strong>
                          <span className="search-price">
                            {formatINR(pricing.totalPrice)} <em>Demo</em>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="search-panel-footer">
                <button
                  className="btn btn-outline-gold btn-sm"
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateToCatalog('all', 'All');
                  }}
                >
                  View Full Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
