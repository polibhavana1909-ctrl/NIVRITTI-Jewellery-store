/**
 * NIVRITTI — Backend Service Layer (EC2 + DynamoDB Ready Abstraction)
 *
 * Currently serves static DEMO data and persists user actions in browser localStorage.
 * AWS EC2 and Amazon DynamoDB are NOT connected in this frontend prototype.
 *
 * To integrate AWS later:
 * 1. Set VITE_API_BASE_URL in a local .env file (never commit secrets).
 * 2. Implement the REST endpoints on your EC2 backend connected to DynamoDB.
 * 3. Swap the local implementations below with fetch() calls to those endpoints.
 */

import { PRODUCTS } from '../data/products';
import { storage } from './storage';

export const API_CONFIG = {
  mode: 'DEMO_LOCAL_STORAGE',
  isAwsConnected: false,
  plannedBackend: 'AWS EC2 (Node.js/Express) + Amazon DynamoDB',
  baseUrl: import.meta.env.VITE_API_BASE_URL || null,
};

export async function fetchProducts() {
  // Future DynamoDB Scan/Query: GET ${API_CONFIG.baseUrl}/api/products
  return PRODUCTS;
}

export async function fetchProductById(productId) {
  // Future DynamoDB GetItem: GET ${API_CONFIG.baseUrl}/api/products/${productId}
  return PRODUCTS.find((item) => item.id === productId) || null;
}

export async function createDemoOrder(orderPayload) {
  // Future DynamoDB PutItem: POST ${API_CONFIG.baseUrl}/api/orders
  const orderId = `NIV-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  const order = {
    orderId,
    createdAt: timestamp,
    status: 'Order Confirmed (Demo)',
    paymentMethod: 'Demo Mode — No Payment Charged',
    timeline: [
      { step: 'Order Received', date: timestamp, completed: true, note: 'Recorded locally in demo prototype.' },
      { step: 'Atelier Craft Verification', date: null, completed: false, note: 'Simulated next stage (demo).' },
      { step: 'Insured Heritage Packaging', date: null, completed: false, note: 'Simulated packaging stage (demo).' },
      { step: 'Dispatched for Delivery', date: null, completed: false, note: 'Simulated courier stage (demo).' },
    ],
    ...orderPayload,
  };

  const existing = storage.getOrders();
  storage.saveOrders([order, ...existing]);
  return order;
}

export async function subscribeNewsletter(email) {
  // Future DynamoDB PutItem: POST ${API_CONFIG.baseUrl}/api/newsletter
  const list = storage.getNewsletter();
  if (!list.includes(email.toLowerCase())) {
    storage.saveNewsletter([...list, email.toLowerCase()]);
  }
  return { ok: true, email };
}
