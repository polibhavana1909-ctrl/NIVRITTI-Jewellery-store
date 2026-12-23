import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import LuxuryEmblem3D from './LuxuryEmblem3D';
import LuxuryImage from './LuxuryImage';
import { useStore } from '../context/StoreContext';

export default function HeritageSection() {
  const { navigateToCatalog } = useStore();
  const [emblemForm, setEmblemForm] = useState('gold');

  return (
    <>
      {/* Interactive 3D Form Study */}
      <section className="showcase-3d-section burgundy-mode">
        <div className="container showcase-3d-grid">
          <div className="showcase-3d-copy">
            <div className="eyebrow eyebrow-left">Interactive 3D Study · Three.js</div>
            <h2 className="section-title">
              Sculpted Light in<br />
              <em>Gold &amp; Diamond</em>
            </h2>
            <p className="section-subtitle">
              Move your cursor gently over the sculpture to inspect warm antique gold relief or
              faceted diamond brilliance—presented together inside NIVRITTI&rsquo;s unified house
              aesthetic.
            </p>

            <div className="emblem-toggle-group">
              <button
                className={`btn ${emblemForm === 'gold' ? 'btn-gold' : 'btn-outline-gold'} btn-sm`}
                onClick={() => setEmblemForm('gold')}
              >
                Temple Medallion Study
              </button>
              <button
                className={`btn ${emblemForm === 'diamond' ? 'btn-gold' : 'btn-outline-gold'} btn-sm`}
                onClick={() => setEmblemForm('diamond')}
              >
                Faceted Diamond Study
              </button>
            </div>
          </div>

          <div className="showcase-3d-stage">
            <LuxuryEmblem3D variant={emblemForm} height={360} />
            <span className="stage-hint">
              <Sparkles size={13} /> Move cursor to tilt · Subtle WebGL rendering
            </span>
          </div>
        </div>
      </section>

      {/* Our Heritage Section */}
      <section id="heritage-section" className="heritage-section">
        <div className="container heritage-grid">
          <div className="heritage-story">
            <div className="eyebrow eyebrow-left">Our Heritage · Illustrative Concept</div>
            <h2 className="section-title">
              Rooted in 1980<br />
              <em>Storytelling</em>
            </h2>
            <p className="heritage-lead">
              NIVRITTI is a fictional luxury jewellery house concept celebrating the timeless
              devotion, temple architecture, and ceremonial grace of South Indian wedding
              adornments.
            </p>
            <p className="heritage-body">
              Our narrative imagines a founding year of <strong>1980</strong> as illustrative brand
              storytelling—not a verified real-world commercial history. Gold, diamond, and bridal
              creations live together under one unified house celebrating Nakshi deities, Kasula
              Peru strands, vanki armlets, vaddanams, bridal hair ornaments, and contemporary fine
              jewellery.
            </p>

            <div className="heritage-pillars">
              <div className="pillar">
                <span className="pillar-year">1980</span>
                <small>Illustrative concept founding narrative</small>
              </div>
              <div className="pillar">
                <span className="pillar-year">23</span>
                <small>Curated traditional &amp; diamond categories</small>
              </div>
              <div className="pillar">
                <span className="pillar-year">AWS Ready</span>
                <small>Frontend prototype prepared for EC2 &amp; DynamoDB</small>
              </div>
            </div>

            <button
              className="btn btn-burgundy"
              onClick={() => navigateToCatalog('bridal', 'All')}
            >
              Explore Bridal Collection
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="heritage-visual-stack">
            <div className="heritage-card-primary">
              <LuxuryImage
                src="./images/catalog/NIV-TH-1001-detail.svg"
                alt="Illustrative Nakshi temple relief and stone-setting study"
                theme="gold"
                placeholderLabel="Master Goldsmith Relief Study"
              />
            </div>
            <div className="heritage-card-inset">
              <img
                src="./images/gold-temple-haram.jpg"
                alt="Close-up antique gold Lakshmi temple haram craftsmanship"
              />
              <div className="inset-caption">
                <span>Nakshi Inspiration</span>
                <strong>Antique Gold Relief</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Craftsmanship Storytelling Strip */}
        <div className="container craft-strip">
          <div className="craft-item">
            <span className="craft-num">01</span>
            <h3>Hand-Sketched Motifs</h3>
            <p>
              Classical South Indian lotus, peacock, and temple gopuram silhouettes reimagined for
              ceremonial and modern drapes.
            </p>
          </div>
          <div className="craft-item">
            <span className="craft-num">02</span>
            <h3>Complete Multi-View Galleries</h3>
            <p>
              Every creation showcases front, back/clasp fastening, side profile, close-up craft
              detail, and model styling perspectives.
            </p>
          </div>
          <div className="craft-item">
            <span className="craft-num">03</span>
            <h3>Inclusive Styling Vision</h3>
            <p>
              Concept styling views celebrate deep brown, medium brown, and light brown Indian skin
              tones across sarees, lehengas, and modern dresses.
            </p>
          </div>
          <div className="craft-item">
            <span className="craft-num">04</span>
            <h3>Transparent Concept Pricing</h3>
            <p>
              Every demo product card opens a clear breakdown of illustrative metal rate, stone
              value, making charges, and 3% GST.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
