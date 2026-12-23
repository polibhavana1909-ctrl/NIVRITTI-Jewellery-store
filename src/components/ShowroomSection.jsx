import React, { useState } from 'react';
import { MapPin, Clock, Sparkles, CheckCircle2, Calendar } from 'lucide-react';
import { SHOWROOMS } from '../data/showrooms';
import { useStore } from '../context/StoreContext';

export default function ShowroomSection() {
  const { showToast } = useStore();
  const [selectedId, setSelectedId] = useState(SHOWROOMS[0].id);
  const [visitorName, setVisitorName] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [appointmentSubmitted, setAppointmentSubmitted] = useState(false);

  const activeShowroom = SHOWROOMS.find((s) => s.id === selectedId) || SHOWROOMS[0];

  const handleBookDemo = (e) => {
    e.preventDefault();
    setAppointmentSubmitted(true);
    showToast(`Demo consultation saved for ${activeShowroom.city} (no real booking sent)`, 'gold');
  };

  return (
    <section id="showrooms-section" className="showrooms-section">
      <div className="container">
        <div className="section-header-center">
          <div className="eyebrow">South India Presence · Illustrative Demo</div>
          <h2 className="section-title">Concept Showrooms</h2>
          <p className="section-subtitle">
            Explore our five illustrative flagship destinations across South India. Details below
            are <strong>demo placeholders only</strong> — no real street addresses or active retail
            bookings are implied.
          </p>
        </div>

        {/* City Selector Tabs */}
        <div className="showroom-tabs" role="tablist" aria-label="Select Showroom City">
          {SHOWROOMS.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={selectedId === s.id}
              className={`showroom-tab ${selectedId === s.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(s.id);
                setAppointmentSubmitted(false);
              }}
            >
              <MapPin size={14} />
              {s.city}
            </button>
          ))}
        </div>

        {/* Active Showroom Card */}
        <div className="showroom-panel panel-burgundy">
          <div className="showroom-info">
            <span className="demo-badge">
              ILLUSTRATIVE SHOWROOM · {activeShowroom.region.toUpperCase()}
            </span>
            <h3>{activeShowroom.salonName}</h3>

            <div className="showroom-detail-list">
              <div className="showroom-detail">
                <MapPin size={17} />
                <div>
                  <strong>{activeShowroom.district}</strong>
                  <span>No real street address claimed (Academic concept)</span>
                </div>
              </div>
              <div className="showroom-detail">
                <Clock size={17} />
                <div>
                  <strong>{activeShowroom.hours}</strong>
                  <span>Private bridal &amp; diamond viewing preview (demo)</span>
                </div>
              </div>
            </div>

            <div className="showroom-specialties">
              <span className="specialties-label">Featured Concept Suites</span>
              <div className="specialty-tags">
                {activeShowroom.specialties.map((spec) => (
                  <span key={spec} className="specialty-tag">
                    <Sparkles size={12} />
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <p className="showroom-disclaimer">{activeShowroom.note}</p>
          </div>

          <div className="showroom-booking-card">
            {appointmentSubmitted ? (
              <div className="booking-confirmed">
                <CheckCircle2 size={36} />
                <h4>Demo Consultation Requested</h4>
                <p>
                  Simulated preview request noted for <strong>{activeShowroom.city}</strong>
                  {visitDate ? ` on ${visitDate}` : ''}. No external email or booking API was
                  triggered.
                </p>
                <button
                  className="btn btn-outline-gold btn-sm"
                  onClick={() => {
                    setAppointmentSubmitted(false);
                    setVisitorName('');
                    setVisitDate('');
                  }}
                >
                  Request Another Preview
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookDemo}>
                <h4>
                  <Calendar size={16} />
                  Preview Consultation (Demo)
                </h4>
                <p className="booking-sub">
                  Simulated appointment request for the {activeShowroom.city} concept lounge.
                </p>
                <div className="form-field">
                  <label htmlFor="sr-name">Your Name</label>
                  <input
                    id="sr-name"
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Demo visitor name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="sr-date">Preferred Date</label>
                  <input
                    id="sr-date"
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-full btn-sm btn-gold">
                  Submit Demo Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
