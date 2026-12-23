import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, CloudOff, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { subscribeNewsletter } from '../services/api';

export default function Footer() {
  const { navigateToCatalog, openTryOnWithProduct, setIsTrackingOpen, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    await subscribeNewsletter(email.trim());
    setSubscribed(true);
    setEmail('');
    showToast('Newsletter demo subscription saved locally in browser', 'gold');
  };

  return (
    <footer className="site-footer">
      {/* Newsletter Band */}
      <div className="newsletter-band">
        <div className="container newsletter-inner">
          <div>
            <div className="eyebrow eyebrow-left">Private Chronicles</div>
            <h2>Receive New Heritage Editions</h2>
            <p>
              Join our illustrative mailing list for curated bridal lookbooks and concept launches.
              (Stored locally in browser — no external emails sent.)
            </p>
          </div>
          {subscribed ? (
            <div className="newsletter-success">
              <CheckCircle2 size={20} />
              <span>Thank you — saved locally in demo mode.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-gold">
                Subscribe
                <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="brand-wordmark">NIVRITTI</span>
            <span className="brand-tagline">Adorned in Heritage</span>
          </div>
          <p>
            An illustrative South Indian luxury wedding jewellery house concept celebrating
            temple gold craftsmanship, heirloom bridal suites, and fine diamond artistry under one
            unified design identity.
          </p>
          <div className="aws-status-pill">
            <CloudOff size={13} />
            <span>Prototype Mode: LocalStorage · AWS EC2 &amp; DynamoDB Pending</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Collections</h4>
          <button onClick={() => navigateToCatalog('gold', 'All')}>Gold Collection</button>
          <button onClick={() => navigateToCatalog('gold', 'Temple Jewellery')}>Temple Jewellery</button>
          <button onClick={() => navigateToCatalog('diamond', 'All')}>Diamond Collection</button>
          <button onClick={() => navigateToCatalog('bridal', 'All')}>Bridal Trousseau</button>
        </div>

        <div className="footer-col">
          <h4>Experience</h4>
          <button onClick={() => openTryOnWithProduct(null)}>
            <Sparkles size={12} /> Virtual Try-On (Prototype)
          </button>
          <button onClick={() => setIsTrackingOpen(true)}>Track Demo Order</button>
          <a href="#showrooms-section">Concept Showrooms</a>
          <a href="#heritage-section">Our Heritage (1980 Concept)</a>
        </div>

        <div className="footer-col">
          <h4>Academic Project</h4>
          <p className="footer-project-note">
            &ldquo;South Indian Wedding Jewelry Online: Explore, Wishlist, and Shop (EC2,
            DynamoDB).&rdquo;
          </p>
          <p className="footer-project-note">
            All product specs, gold rates, weights, diamond grades, prices, and showroom details
            are strictly <strong>DEMO DATA</strong>.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} NIVRITTI — Illustrative Student Concept Project. Not an
            actual jewellery retailer.
          </span>
          <span>No real payments processed · No AWS credentials exposed</span>
        </div>
      </div>
    </footer>
  );
}
