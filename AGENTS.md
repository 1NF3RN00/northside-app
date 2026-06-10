# Agent instructions — northside-app

**Repo:** `dashboard-nerc/northside-app`  
**Role:** Northside host orchestration + staff dashboard (replaces deleted `ai-dashboard`)  
**Active sprint:** `semantic-core/docs/northside/TWO_DAY_EXECUTION_PLAN.md`

## Platform map

| Repo | Role |
|------|------|
| semantic-core | Middleware — objects, ingest, profile, observations |
| northside-app (this) | Orchestration API + dashboard UI |
| websiteAnalytics | Website tracking → behavior conclusions |
| NEW_email_drafter | InboxPilot — drafts + inbox conclusions |

## Middleware

Read: `semantic-core/docs/northside/middleware-developer-guide.md`

```env
MIDDLEWARE_API_URL=http://localhost:3000
MIDDLEWARE_API_KEY=mw_live_...
MIDDLEWARE_WORKSPACE_ID=01...
```

**This repo:** `src/lib/middleware/client.ts` — all server-side calls. Never expose API key to browser.

## Storage boundary

| Northside raw DB (future Supabase) | Middleware |
|-----------------------------------|------------|
| Identity links, sync state | Lead/competitor/listing objects |
| Raw enrichment responses | `enrichment_*` conclusions |
| — | `vehicle_preference`, `competitor_threat`, etc. |

## Dev

```bash
# semantic-core (separate terminals)
npm run dev:api
npm run dev:worker

# this app (port 3001)
cp .env.example .env.local   # fill in keys
npm run dev
npm run seed:john-cold
```

Open `http://localhost:3001/leads` after seed.
