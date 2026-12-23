import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FEATURED_CATEGORIES } from '../data/collections';
import LuxuryImage from './LuxuryImage';
import ProductCard from './ProductCard';

export default function WorldFeatures() {
  const { navigateToCatalog, products } = useStore();
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 6);

  return (
    <>
      {/* Three Curated Collections Inside One Unified NIVRITTI House */}
      <section id="world-features" className="worlds-section">
        {/* GOLD COLLECTION */}
        <div className="world-feature world-gold">
          <div className="container world-grid">
            <div className="world-media">
              <div className="world-frame">
                <LuxuryImage
                  src="./images/gold-temple-haram.jpg"
                  alt="Antique gold South Indian Lakshmi temple haram on burgundy velvet"
                  theme="gold"
                />
              </div>
              <div className="world-inset">
                <LuxuryImage
                  src="./images/gold-bangles.jpg"
                  alt="Stacked traditional South Indian Nakshi gold bangles"
                  theme="gold"
                />
              </div>
            </div>
            <div className="world-copy">
              <div className="eyebrow eyebrow-left">Collection · Heritage Gold</div>
              <h2 className="section-title">
                The Gold<br />
                <em>Collection</em>
              </h2>
              <p className="world-desc">
                Honouring South Indian Nakshi sculpting, Kasula Peru coin strands, short and long
                necklaces, vanki armlets, sculpted vaddanams, jhumkas, chandbalis, kadas, and
                bridal hair ornaments—crafted in NIVRITTI&rsquo;s timeless heritage aesthetic.
              </p>
              <div className="world-categories-list">
                {[
                  'Temple Jewellery',
                  'Kasula Peru',
                  'Vanki / Vankilu Armlets',
                  'Vaddanam / Oddiyanam',
                  'Jhumkas',
                  'Jada Kuchulu',
                ].map((cat) => (
                  <button key={cat} onClick={() => navigateToCatalog('gold', cat)}>
                    {cat}
                  </button>
                ))}
              </div>
              <button
                className="btn btn-gold"
                onClick={() => navigateToCatalog('gold', 'All')}
              >
                Explore Gold Collection
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* DIAMOND COLLECTION — Unified NIVRITTI Brand Identity */}
        <div className="world-feature world-diamond">
          <div className="container world-grid world-grid-reverse">
            <div className="world-copy">
              <div className="eyebrow eyebrow-left">Collection · Fine Diamonds</div>
              <h2 className="section-title">
                The Diamond<br />
                <em>Collection</em>
              </h2>
              <p className="world-desc">
                Scalloped diamond collars, cascading drop earrings, solitaire halo rings, fluid
                bracelets, and contemporary statement designs—curated under the same unified
                NIVRITTI house of craftsmanship and enduring elegance.
              </p>
              <div className="world-categories-list">
                {[
                  'Diamond Necklaces',
                  'Diamond Earrings',
                  'Diamond Rings',
                  'Diamond Bracelets',
                  'Contemporary Jewellery',
                ].map((cat) => (
                  <button key={cat} onClick={() => navigateToCatalog('diamond', cat)}>
                    {cat}
                  </button>
                ))}
              </div>
              <button
                className="btn btn-gold"
                onClick={() => navigateToCatalog('diamond', 'All')}
              >
                Explore Diamond Collection
                <ArrowRight size={15} />
              </button>
            </div>
            <div className="world-media">
              <div className="world-frame">
                <LuxuryImage
                  src="./images/diamond-necklace.jpg"
                  alt="NIVRITTI scalloped diamond bridal collar necklace"
                  theme="diamond"
                />
              </div>
            </div>
          </div>
        </div>

        {/* BRIDAL COLLECTION — Unified Ceremonial Heritage */}
        <div className="world-feature world-bridal">
          <div className="container bridal-split">
            <div className="bridal-text-box">
              <div className="eyebrow eyebrow-left">Collection · Ceremonial Bridal</div>
              <h2 className="section-title">
                The Bridal<br />
                <em>Collection</em>
              </h2>
              <p className="world-desc">
                Designed for every sacred wedding chapter—from morning muhurtham temple harams,
                vankis, and jada billalu ornaments to refined diamond reception suites styled
                across diverse South and North Indian bridal traditions.
              </p>
              <div className="bridal-mini-chips">
                <span>Bridal Harams</span>
                <span>Vaddanam / Oddiyanam</span>
                <span>Chandra Surya</span>
                <span>Jada Billalu</span>
              </div>
              <button
                className="btn btn-gold"
                onClick={() => navigateToCatalog('bridal', 'All')}
              >
                Explore Bridal Collection
                <ArrowRight size={15} />
              </button>
            </div>
            <div className="bridal-duet-visual">
              <div className="duet-card duet-gold">
                <img
                  src="./images/gold-chandbalis.jpg"
                  alt="Antique gold Chandbali earrings on cream linen"
                />
                <span>Muhurtham Heirlooms</span>
              </div>
              <div className="duet-card duet-gold duet-offset">
                <img
                  src="./images/diamond-necklace.jpg"
                  alt="Fine scalloped diamond bridal necklace"
                />
                <span>Reception Brilliance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Jewellery Category */}
      <section id="categories-section" className="categories-section">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow">Signature Silhouettes</div>
            <h2 className="section-title">Shop by Jewellery Category</h2>
            <p className="section-subtitle">
              Browse 23 distinct South Indian and contemporary jewellery categories inside one
              unified NIVRITTI boutique.
            </p>
          </div>

          <div className="categories-grid">
            {FEATURED_CATEGORIES.map((cat) => (
              <button
                key={cat.title}
                className="category-card cat-burgundy"
                onClick={() => navigateToCatalog(cat.collection, cat.title)}
              >
                <div className="category-img-wrap">
                  <LuxuryImage
                    src={cat.image}
                    alt={cat.title}
                    theme="gold"
                    placeholderLabel={cat.title}
                  />
                </div>
                <div className="category-overlay">
                  <span className="cat-collection-label">{cat.collection} collection</span>
                  <h3>{cat.title}</h3>
                  <p>{cat.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bestselling Creations */}
      <section className="bestsellers-section">
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="eyebrow eyebrow-left">Coveted Signatures · Demo Data</div>
              <h2 className="section-title">Bestselling Creations</h2>
            </div>
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={() => navigateToCatalog('all', 'All')}
            >
              View Entire Catalog ({products.length})
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="products-grid products-grid-3">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
