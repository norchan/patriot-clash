import Stripe from 'stripe'

let client: Stripe | null = null

/** Lazy so `next build` can collect /api/shop/checkout without STRIPE_SECRET_KEY
 *  (Vercel Preview often omits production secrets). */
export function getStripe(): Stripe {
  if (client) return client
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error('STRIPE_SECRET_KEY is not set')
  client = new Stripe(key, { apiVersion: '2026-04-22.dahlia' })
  return client
}
