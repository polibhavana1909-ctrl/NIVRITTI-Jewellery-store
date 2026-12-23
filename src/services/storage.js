/**
 * NIVRITTI — Browser localStorage Persistence Layer
 * Stores wishlist, shopping bag, demo orders, and newsletter signups locally
 * so state persists across page refreshes.
 *
 * NOTE: Not connected to AWS DynamoDB yet. See src/services/api.js and
 * docs/AWS_DYNAMODB_SCHEMA.md for the planned cloud backend architecture.
 */

const KEYS = {
  wishlist: 'nivritti_wishlist_v1',
  cart: 'nivritti_cart_v1',
  orders: 'nivritti_demo_orders_v1',
  newsletter: 'nivritti_newsletter_v1',
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export const storage = {
  getWishlist: () => safeRead(KEYS.wishlist, []),
  saveWishlist: (items) => safeWrite(KEYS.wishlist, items),

  getCart: () => safeRead(KEYS.cart, []),
  saveCart: (items) => safeWrite(KEYS.cart, items),

  getOrders: () => safeRead(KEYS.orders, []),
  saveOrders: (orders) => safeWrite(KEYS.orders, orders),

  getNewsletter: () => safeRead(KEYS.newsletter, []),
  saveNewsletter: (emails) => safeWrite(KEYS.newsletter, emails),
};
