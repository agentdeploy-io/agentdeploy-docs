---
sidebar_position: 4
---

# Edge Console

The **Edge Console** is a per-buyer dashboard that lists every edge agent you've
purchased and lets you chat with each one. It is deployed automatically as a
Cloudflare Worker the first time you provision an edge agent — you don't need
to deploy or configure anything.

## What it shows

- All of your **edge deployments** (one card per deployment; multi-agent
  templates get one card per agent)
- Live **chat** over WebSocket with each agent
- Per-deployment metadata: template, model, status, worker URL

## Authentication

The console shares identity with the marketplace:

1. When you open the console, it calls `/api/edge/session` on the marketplace
   to check for your session.
2. If you're not logged in, you're redirected to the marketplace sign-in page
   and back after login.
3. The marketplace then issues a **short-lived edge token** (HS256 JWT,
   5-minute TTL) via `/api/edge/authorize`, which the console uses as a Bearer
   token for API calls.

Tokens are scoped to the console host, expire after 5 minutes, and are
refreshed silently while your session is active.

## Listing deployments (API)

The console is powered by a public API endpoint. If you build your own tools,
you can use it too:

```
GET {DEPLOYMENT_API_URL}/v1/deployments
Authorization: Bearer <edge-token>
```

Response (truncated):

```json
{
  "deployments": [
    {
      "id": "10",
      "name": "gmail-to-gsheets-agent #10",
      "templateId": "22",
      "deploymentStatus": "active",
      "model": "Qwen/Qwen3-32B",
      "workerUrl": "https://ad-22-...workers.dev",
      "wsPath": "/d/10/agents/chat-agent/default",
      "agents": [
        {
          "name": "Chat Agent",
          "className": "ChatAgent",
          "wsPath": "/d/10/agents/chat-agent/default",
          "isEntrypoint": true
        }
      ]
    }
  ]
}
```

Key fields:

| Field | Meaning |
| --- | --- |
| `wsPath` | Same-origin WebSocket path for the deployment's entrypoint agent |
| `agents[]` | Every agent in the deployment (multi-agent templates); each has its own `wsPath` |
| `agents[].isEntrypoint` | The agent the deployment's top-level `wsPath` points at |

### Agent route segments

Agents built with the Cloudflare Agents SDK are addressed by
`/agents/{kebab-case class name}/{instance}`, e.g. a `ChatAgent` Durable
Object is reachable at `/agents/chat-agent/default`. The console derives this
automatically — you normally don't need to care.

## Chatting with an agent

Each agent card connects a WebSocket to its `wsPath` on the console host; the
console Worker proxies the request to that deployment's agent Worker. To
connect manually:

```js
const ws = new WebSocket(
  `wss://<console-host>/d/<deploymentId>/agents/<segment>/default`
);
```

## Custom domains

- `*.agentdeploy.io` subdomains (Sandbox/Starter) carry your marketplace
  session automatically.
- Custom domains (Pro/Business) use the token-exchange flow described above —
  no extra setup is required.
