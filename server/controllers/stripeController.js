import Stripe from 'stripe';

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

const priceMap = {
  starter: 'STRIPE_PRICE_STARTER',
  pro: 'STRIPE_PRICE_PRO',
  team: 'STRIPE_PRICE_TEAM',
  bundle: 'STRIPE_PRICE_BUNDLE',
};

export async function createCheckoutSession(req, res) {
  const stripe = getStripe();
  if (!stripe) return res.status(400).json({ message: 'Stripe is not configured yet.' });
  const { priceKey } = req.body;
  const envKey = priceMap[priceKey];
  const price = envKey ? process.env[envKey] : null;
  if (!price) return res.status(400).json({ message: 'Invalid plan or missing Stripe price ID.' });
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price, quantity: 1 }],
      success_url: `${clientUrl}/settings?success=true`,
      cancel_url: `${clientUrl}/pricing?canceled=true`,
    });
    return res.json({ url: session.url });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function createPortalSession(_req, res) {
  const stripe = getStripe();
  if (!stripe) return res.status(400).json({ message: 'Stripe billing portal is not configured yet.' });
  if (!process.env.STRIPE_CUSTOMER_ID) return res.status(400).json({ message: 'No Stripe customer configured for this MVP yet.' });
  try {
    const portal = await stripe.billingPortal.sessions.create({
      customer: process.env.STRIPE_CUSTOMER_ID,
      return_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/settings`,
    });
    return res.json({ url: portal.url });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
