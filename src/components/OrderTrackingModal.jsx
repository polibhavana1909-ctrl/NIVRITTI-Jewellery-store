import React, { useState, useEffect } from 'react';
import { X, Search, CheckCircle2, Clock, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/pricing';

export default function OrderTrackingModal() {
  const { isTrackingOpen, setIsTrackingOpen, orders, latestOrder } = useStore();
  const [lookupId, setLookupId] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    if (isTrackingOpen) {
      setActiveOrder(latestOrder || orders[0] || null);
      setLookupId('');
    }
  }, [isTrackingOpen, latestOrder, orders]);

  if (!isTrackingOpen) return null;

  const handleSearch = (e) => {
    e.preventDefault();
    const match = orders.find(
      (o) => o.orderId.toLowerCase() === lookupId.trim().toLowerCase()
    );
    setActiveOrder(match || 'NOT_FOUND');
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsTrackingOpen(false)}>
      <div
        className="tracking-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Order Tracking Demonstration"
      >
        <button
          className="modal-close-btn dark"
          onClick={() => setIsTrackingOpen(false)}
          aria-label="Close order tracking"
        >
          <X size={21} />
        </button>

        <div className="eyebrow eyebrow-left">Local Prototype Simulation</div>
        <h2>Order Tracking Demonstration</h2>
        <p className="modal-lead">
          Track demo orders saved in your browser&rsquo;s <code>localStorage</code>. Future updates
          will read live statuses from Amazon DynamoDB via AWS EC2.
        </p>

        <form className="tracking-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            placeholder="Enter Demo Order ID (e.g., NIV-123456)"
            aria-label="Enter demo order ID"
          />
          <button type="submit" className="btn btn-burgundy btn-sm">
            <Search size={14} />
            Track
          </button>
        </form>

        {orders.length > 0 && (
          <div className="saved-orders-pills">
            <span>Saved demo orders:</span>
            {orders.slice(0, 5).map((o) => (
              <button
                key={o.orderId}
                className={`category-chip ${
                  activeOrder && activeOrder.orderId === o.orderId ? 'active' : ''
                }`}
                onClick={() => setActiveOrder(o)}
              >
                {o.orderId}
              </button>
            ))}
          </div>
        )}

        {activeOrder === 'NOT_FOUND' ? (
          <div className="tracking-empty">
            <Package size={32} strokeWidth={1.3} />
            <h4>Order ID not found in local demo history</h4>
            <p>
              Try selecting one of your saved demo orders above, or place a quick demo order from
              your shopping bag.
            </p>
          </div>
        ) : activeOrder ? (
          <div className="tracking-detail">
            <div className="tracking-header-card">
              <div>
                <small>Demo Order ID</small>
                <strong>{activeOrder.orderId}</strong>
              </div>
              <div>
                <small>Status</small>
                <span className="demo-badge">{activeOrder.status}</span>
              </div>
              <div>
                <small>Showroom City</small>
                <strong>{activeOrder.customer?.city || 'Hyderabad'}</strong>
              </div>
              <div>
                <small>Total (Demo)</small>
                <strong>{formatINR(activeOrder.totals?.grandTotal || 0)}</strong>
              </div>
            </div>

            <div className="tracking-timeline">
              {activeOrder.timeline.map((stage) => (
                <div
                  key={stage.step}
                  className={`timeline-step ${stage.completed ? 'completed' : ''}`}
                >
                  <div className="timeline-icon">
                    {stage.completed ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                  </div>
                  <div className="timeline-content">
                    <strong>{stage.step}</strong>
                    <p>{stage.note}</p>
                    {stage.date && (
                      <small>{new Date(stage.date).toLocaleString('en-IN')}</small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="tracking-empty">
            <Package size={34} strokeWidth={1.3} />
            <h4>No demo orders placed yet</h4>
            <p>
              Add any creation to your bag and complete the demo checkout (₹0 charged) to test live
              order tracking in this browser.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
