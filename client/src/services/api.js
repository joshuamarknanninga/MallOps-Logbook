const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function post(path, body = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

export function createCheckoutSession(priceKey) {
  return post('/api/stripe/create-checkout-session', { priceKey });
}

export function createPortalSession() {
  return post('/api/stripe/create-portal-session');
}
