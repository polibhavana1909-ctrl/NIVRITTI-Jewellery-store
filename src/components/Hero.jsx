import React from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Hero() {
  const { navigateToCatalog, openTryOnWithProduct } = useStore();

  return (
    <section id="top" className="hero-section">
      {/* Full-bleed Editorial Photography */}
      <div className="hero-bg-wrap">
        <img
          src="./images/hero-editorial.jpg"
          alt="NIVRITTI antique gold South Indian temple bridal haram and jhumkas resting on deep burgundy velvet"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      {/* Decorative subtle golden filigree frame corners */}
      <div className="hero-corner hero-corner-tl" aria-hidden="true" />
      <div className="hero-corner hero-corner-br" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-text-block">
          <div className="eyebrow eyebrow-left reveal">
            Illustrative Heritage House · Concept 1980
          </div>

          <h1 className="hero-headline reveal reveal-delay-1">
            Jewels that carry<br />
            <em>generations.</em>
          </h1>

          <p className="hero-tagline reveal reveal-delay-2">Adorned in Heritage.</p>

          <p className="hero-description reveal reveal-delay-2">
            An ode to sacred South Indian temple artistry, heirloom antique gold, and royal
            diamonds—crafted as a refined digital flagship experience showcasing traditional
            craftsmanship with contemporary grace.
          </p>

          <div className="hero-actions reveal reveal-delay-3">
            <button
              className="btn btn-gold"
              onClick={() => navigateToCatalog('all', 'All')}
            >
              Explore Collections
              <ArrowRight size={15} />
            </button>
            <button
              className="btn btn-outline-gold"
              onClick={() => openTryOnWithProduct('niv-gld-001')}
            >
              <Sparkles size={14} />
              Virtual Try-On
            </button>
          </div>

          <div className="hero-stats reveal reveal-delay-4">
            <div>
              <strong>3</strong>
              <span>Collections</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div>
              <strong>23</strong>
              <span>Categories</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div>
              <strong>5</strong>
              <span>Concept Salons</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#world-features"
        className="hero-scroll-cue"
        aria-label="Scroll to discover collections"
      >
        <span>Discover</span>
        <ChevronDown size={15} />
      </a>
    </section>
  );
}
