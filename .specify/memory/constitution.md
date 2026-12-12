# Tasks Constitution

## Core Principles

### Nextcloud CalDAV is the source of truth
Every Task and List lives in Nextcloud as a CalDAV VTODO or calendar. This app's database holds only identity and encrypted Nextcloud credentials, so losing it means people connect their accounts again and lose no tasks.

### Offline first, from a full replica
The client keeps a full IndexedDB Replica of every List and Task and renders only from it. Every change is an Op with a client-generated UID, replayed in order when online. Conflicts resolve as silent last-writer-wins, with no merge UI (ADR-0001).

### The browser never speaks CalDAV
The server alone handles CalDAV sync tokens, ETags, ICS and recurrence, and the client talks to it through the JSON delta-sync API in `src/shared/contract.ts`. That contract stays byte-compatible with the PWAs already installed.

### Data on phones survives every deploy
The IndexedDB name, version and stores (`src/shared/replica-contract.ts`), the Op wire format, the service worker URL and the web manifest URL are a contract with installed PWAs. A change to one ships with a migration path for data already on phones.

### Credentials are each person's own and encrypted
Each person connects their own Nextcloud app password, which the server checks with a live CalDAV request and stores Fernet-encrypted (ADR-0002). The key comes from Vault and never lives in the database.

### Server code stays out of the browser
Code that touches the database, CalDAV, crypto or secrets lives in `src/server/**/*.server.ts` and is never imported from client or shared code. Anything a non-browser client calls is a zod-validated server route under `/api`.

Working rules for agents live in AGENTS.md; this file holds only what a plan for this repo must respect.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
