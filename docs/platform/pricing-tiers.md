---
sidebar_position: 4
---

# Pricing & Tiers

AgentDeploy is both a marketplace and a hosting platform. Sellers list agents for one-time purchase, and buyers pay a monthly subscription for managed hosting.

## Hosting plans

| Feature | Sandbox | Starter | Pro | Business |
|---|---|---|---|---|
| **Price/mo** | Free | $29 | $79 | $249 |
| **Annual** | — | $24/mo | $66/mo | $207/mo |
| **Edge agents** | 1 | 3 | 10 | 30 |
| **Core agents** | 0 | 1 | 2 | 5 |
| **Token allowance** | 10K | 500K | 2M | 10M |
| **Overage rate** | — | $0.02/1K | $0.02/1K | $0.02/1K |

### What counts as an "agent"?

Each deployment of a template counts as one agent against your plan limit. The runtime (edge or core) determines which limit it counts against.

- **Edge agent** = a Cloudflare Worker deployment
- **Core agent** = a Fly.io container deployment

### Token allowance

The token allowance covers LLM calls routed through the AgentDeploy gateway. Tokens consumed by your agents are metered per-request. When you exceed your monthly allowance:

- Additional requests are still processed (no downtime)
- Overage tokens are billed at $0.02 per 1,000 tokens
- Overage charges appear on your next invoice

### Annual billing

Annual plans are billed yearly but the monthly equivalent is ~17% cheaper. The subscription still renews monthly for revshare purposes — sellers get paid each cycle.

## Template pricing

Sellers set their own one-time purchase price. The split:

| Recipient | Share |
|---|---|
| Seller | 70% |
| Platform | 30% |

There are no listing fees, no monthly seller fees, and no payment processing fees. Stripe's fees come out of the platform's 30% share.

## Revenue share for sellers

Beyond the initial template sale, sellers earn recurring revenue from buyers who keep their agents deployed:

| Stream | Seller share | Trigger |
|---|---|---|
| Template sale | 70% | One-time at purchase |
| Hosting subscription | 25% | Monthly, proportional to agent deployments |
| Token overage markup | 10% | Per-request when buyer exceeds token allowance |

See [Revenue Share](../sellers/revshare) for full details.

## Payment processing

All payments are handled by Stripe:

- **Buyers** pay via credit card through Stripe Checkout
- **Sellers** receive payouts via Stripe Connect transfers
- **Platform** handles all tax compliance (1099 for US sellers)

Payouts are batched after a 7-day hold period, then transferred to the seller's Stripe Connect account on a rolling basis.
