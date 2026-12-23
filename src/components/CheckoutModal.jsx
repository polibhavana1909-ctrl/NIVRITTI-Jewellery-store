import React, { useState } from 'react';
import { X, CheckCircle2, ShieldAlert, PackageSearch } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/pricing';
import { createDemoOrder } from '../services/api';
import { SHOWROOMS } from '../data/showrooms';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartDetailed,
    cartSubtotalBeforeGst,
    cartGstTotal,
    cartGrandTotal,
    clearCart,
    recordOrder,
    setIsTrackingOpen,
  } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'Hyderabad',
    deliveryMode: 'salon-preview',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMsg('');
    setIsCheckoutOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setErrorMsg('Please enter your name and email address to complete this demo order.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);

    try {
      const order = await createDemoOrder({
        customer: { ...form },
        items: cartDetailed.map((entry) => ({
          id: entry.product.id,
          sku: entry.product.sku,
          name: entry.product.name,
          category: entry.product.category,
          quantity: entry.quantity,
          unitPrice: entry.pricing.totalPrice,
          lineTotal: entry.lineTotal,
        })),
        totals: {
          subtotalBeforeGst: cartSubtotalBeforeGst,
          gst: cartGstTotal,
          grandTotal: cartGrandTotal,
        },
      });
      recordOrder(order);
      clearCart();
      setConfirmedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div
        className="checkout-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Demo Checkout"
      >
        <button className="modal-close-btn dark" onClick={handleClose} aria-label="Close checkout">
          <X size={21} />
        </button>

        {confirmedOrder ? (
          <div className="order-confirmed-view">
            <div className="confirmed-icon">
              <CheckCircle2 size={46} strokeWidth={1.5} />
            </div>
            <span className="demo-badge">DEMO ORDER CONFIRMED</span>
            <h2>Thank you for exploring NIVRITTI</h2>
            <p className="confirmed-sub">
              Your illustrative order has been stored locally in your browser. No real payment was
              processed and no real jewellery order was placed.
            </p>

            <div className="confirmed-card">
              <div>
                <small>Demo Order Reference</small>
                <strong>{confirmedOrder.orderId}</strong>
              </div>
              <div>
                <small>Preferred Salon / City</small>
                <strong>{confirmedOrder.customer.city}</strong>
              </div>
              <div>
                <small>Estimated Total (Demo)</small>
                <strong>{formatINR(confirmedOrder.totals.grandTotal)}</strong>
              </div>
              <div>
                <small>Payment Status</small>
                <strong>Simulated (₹0 Charged)</strong>
              </div>
            </div>

            <div className="confirmed-actions">
              <button
                className="btn btn-burgundy"
                onClick={() => {
                  handleClose();
                  setIsTrackingOpen(true);
                }}
              >
                <PackageSearch size={15} />
                Track This Demo Order
              </button>
              <button className="btn btn-outline-dark" onClick={handleClose}>
                Return to Boutique
              </button>
            </div>
          </div>
        ) : (
          <div className="checkout-grid">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="eyebrow eyebrow-left">Prototype Checkout</div>
              <h2>Complete Demo Order</h2>
              <div className="demo-notice-strip">
                <ShieldAlert size={15} />
                <span>
                  Academic Demo Mode: Do not enter real passwords, card details, or sensitive data.
                  No payment gateway is integrated.
                </span>
              </div>

              {errorMsg && <p className="form-error">{errorMsg}</p>}

              <div className="form-field">
                <label htmlFor="co-name">Full Name *</label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g., Ananya Rao (Demo)"
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="co-email">Email Address *</label>
                  <input
                    id="co-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="co-phone">Phone (Optional Demo)</label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="00000 00000"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="co-city">Preferred Concept Showroom</label>
                  <select
                    id="co-city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  >
                    {SHOWROOMS.map((s) => (
                      <option key={s.id} value={s.city}>
                        {s.city} ({s.region})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="co-mode">Fulfillment Mode (Demo)</label>
                  <select
                    id="co-mode"
                    value={form.deliveryMode}
                    onChange={(e) => setForm({ ...form, deliveryMode: e.target.value })}
                  >
                    <option value="salon-preview">Showroom Preview (Demo)</option>
                    <option value="simulated-delivery">Simulated Insured Delivery</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="co-notes">Styling Notes (Optional)</label>
                <textarea
                  id="co-notes"
                  rows="2"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional wedding date or silk palette notes..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-burgundy btn-full"
                disabled={submitting || cartDetailed.length === 0}
              >
                {submitting ? 'Confirming Demo Order…' : 'Place Demo Order (₹0 Charged)'}
              </button>
            </form>

            <div className="checkout-summary">
              <h3>Order Summary</h3>
              <span className="summary-sub">Stored locally · AWS DynamoDB pending</span>
              <div className="summary-items">
                {cartDetailed.map(({ product, quantity, lineTotal }) => (
                  <div key={product.id} className="summary-item">
                    <div>
                      <strong>{product.name}</strong>
                      <span>
                        Qty {quantity} · {product.sku}
                      </span>
                    </div>
                    <span>{formatINR(lineTotal)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div>
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotalBeforeGst)}</span>
                </div>
                <div>
                  <span>GST (3% Demo)</span>
                  <span>{formatINR(cartGstTotal)}</span>
                </div>
                <div className="grand">
                  <span>Illustrative Total</span>
                  <strong>{formatINR(cartGrandTotal)}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
