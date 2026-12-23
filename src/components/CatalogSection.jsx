import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_CATEGORIES, COLLECTIONS } from '../data/collections';
import { calculatePriceBreakdown } from '../utils/pricing';
import ProductCard from './ProductCard';

export default function CatalogSection() {
  const {
    products,
    activeCollection,
    setActiveCollection,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const availableCategories = useMemo(() => {
    if (activeCollection === 'all') {
      return ['All', ...ALL_CATEGORIES];
    }
    const found = COLLECTIONS.find((c) => c.id === activeCollection);
    return ['All', ...(found ? found.categories : [])];
  }, [activeCollection]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = products.filter((item) => {
      if (activeCollection === 'bridal') {
        const bridalCats = COLLECTIONS.find((c) => c.id === 'bridal')?.categories || [];
        if (item.collection !== 'bridal' && !bridalCats.includes(item.category)) return false;
      } else if (activeCollection !== 'all' && item.collection !== activeCollection) {
        return false;
      }
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (q) {
        const match =
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (item.collection && item.collection.toLowerCase().includes(q));
        if (!match) return false;
      }

      const total = calculatePriceBreakdown(item).totalPrice;
      if (priceFilter === 'under-3l' && total >= 300000) return false;
      if (priceFilter === '3l-7l' && (total < 300000 || total > 700000)) return false;
      if (priceFilter === '7l-12l' && (total < 700000 || total > 1200000)) return false;
      if (priceFilter === 'above-12l' && total <= 1200000) return false;

      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) => calculatePriceBreakdown(a).totalPrice - calculatePriceBreakdown(b).totalPrice
      );
    } else if (sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) => calculatePriceBreakdown(b).totalPrice - calculatePriceBreakdown(a).totalPrice
      );
    } else if (sortBy === 'weight-desc') {
      list = [...list].sort((a, b) => b.weightGrams - a.weightGrams);
    } else if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
    }

    return list;
  }, [products, activeCollection, activeCategory, searchQuery, priceFilter, sortBy]);

  const resetFilters = () => {
    setActiveCollection('all');
    setActiveCategory('All');
    setSearchQuery('');
    setPriceFilter('all');
    setSortBy('featured');
  };

  return (
    <section id="collections-catalog" className="catalog-section theme-ivory">
      <div className="container">
        <div className="section-header-center">
          <div className="eyebrow">Curated Boutique · Demo Data</div>
          <h2 className="section-title">
            {activeCollection === 'gold'
              ? 'Gold Collection'
              : activeCollection === 'diamond'
              ? 'Diamond Collection'
              : activeCollection === 'bridal'
              ? 'Bridal Collection'
              : 'Explore All Creations'}
          </h2>
          <p className="section-subtitle">
            Browse <strong>{products.length}</strong> distinct concept creations across{' '}
            <strong>{ALL_CATEGORIES.length}</strong> traditional South Indian and contemporary
            categories inside one unified NIVRITTI house. All specifications and prices are{' '}
            <strong>DEMO DATA</strong>.
          </p>
        </div>

        {/* Unified Collection Tabs */}
        <div className="collection-tabs" role="tablist" aria-label="Collection Filters">
          {[
            { id: 'all', label: 'All Collections' },
            { id: 'gold', label: 'Gold Collection' },
            { id: 'diamond', label: 'Diamond Collection' },
            { id: 'bridal', label: 'Bridal Collection' },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeCollection === tab.id}
              className={`collection-tab ${activeCollection === tab.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCollection(tab.id);
                setActiveCategory('All');
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search, Price & Sort Control Bar */}
        <div className="catalog-controls">
          <div className="catalog-search-box">
            <Search size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, category, or SKU..."
              aria-label="Filter catalog by keyword"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} aria-label="Clear filter text">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="catalog-selects">
            <label className="select-wrap">
              <SlidersHorizontal size={14} />
              <span className="sr-only">Filter by price</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                aria-label="Filter by illustrative price range"
              >
                <option value="all">All Prices (Demo)</option>
                <option value="under-3l">Under ₹3,00,000</option>
                <option value="3l-7l">₹3,00,000 – ₹7,00,000</option>
                <option value="7l-12l">₹7,00,000 – ₹12,00,000</option>
                <option value="above-12l">Above ₹12,00,000</option>
              </select>
            </label>

            <label className="select-wrap">
              <span className="sr-only">Sort creations</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort jewellery creations"
              >
                <option value="featured">Sort: Signature First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="weight-desc">Weight: Heaviest First</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>

        {/* Category Filter Pills (All 23 Categories) */}
        <div className="category-chips" aria-label="Category filter pills">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Count & Reset */}
        <div className="catalog-meta-bar">
          <span>
            Showing <strong>{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'creation' : 'creations'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </span>
          {(activeCollection !== 'all' ||
            activeCategory !== 'All' ||
            searchQuery ||
            priceFilter !== 'all') && (
            <button className="text-link-btn" onClick={resetFilters}>
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="empty-state-box">
            <h3>No creations matched those filters</h3>
            <p>
              Try broadening your illustrative price range, clearing the search term, or viewing all
              collections.
            </p>
            <button className="btn btn-gold btn-sm" onClick={resetFilters}>
              View All Creations
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
