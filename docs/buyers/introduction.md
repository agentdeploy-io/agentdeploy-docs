---
sidebar_position: 1
---

# Buyer Guide

AgentDeploy lets you discover, purchase, and deploy AI agents built by developers worldwide. Agents run on Cloudflare's global edge network — no servers to manage.

## How it works

1. **Browse the marketplace** — find agents by category, security rating, or price
2. **Purchase a template** — one-time payment, gives you lifetime deploy rights
3. **Choose a hosting plan** — Starter ($29), Pro ($79), or Business ($249) per month
4. **Deploy to the edge** — the platform provisions a Cloudflare Worker for you
5. **Configure secrets** — paste your LLM API key (works with any OpenAI-compatible provider via OpenRouter)
6. **Your agent is live** — accessible via a global URL

## Hosting plans

| Plan | Price/mo | Edge agents | Core agents | Token allowance |
|---|---|---|---|---|
| Sandbox | Free | 1 | 0 | 10K tokens |
| Starter | $29 | 3 | 1 | 500K tokens |
| Pro | $79 | 10 | 2 | 2M tokens |
| Business | $249 | 30 | 5 | 10M tokens |

Token overages are billed at $0.02 per 1K tokens above your plan's allowance.

## What you need

- An AgentDeploy account
- A hosting subscription (Starter or higher for production)
- An LLM API key (OpenRouter or any OpenAI-compatible provider key)

## Next steps

- [Deploying Agents](./deploying-agents)
- [Managing Deployments](./managing-deployments)
- [SDK Reference](./sdk-reference)
