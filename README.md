# wow.mulek.cc

Website for Duckcraft, the mulek.cc World of Warcraft (Wrath of the Lich King 3.3.5a, AzerothCore) server: how to join,
recommended addons, the rules, and an account request form.
Astro 5 + Tailwind v4, built with the Node standalone adapter. Every page is prerendered; only `/api/account` runs on the server.

```sh
yarn install
yarn dev     # http://localhost:4321
yarn build   # dist/
yarn start   # node dist/server/entry.mjs
```

## Editing content

Realm details, features, addons, server modules, and rules all live in `src/config/server.js`.

## Account requests

AzerothCore has no self-signup, so `/api/account` verifies hCaptcha and emails the request, including the
`account create` and `account set addon` console commands to run. It needs the variables in `.env.example` at build
time and at runtime; without them it logs one `[account] ... disabled` line and answers 503. Rate limit: 5 valid
requests per IP per hour, in memory, keyed on the last `X-Forwarded-For` entry.

A private fan server. Not affiliated with or endorsed by Blizzard Entertainment. This site hosts no game files.
