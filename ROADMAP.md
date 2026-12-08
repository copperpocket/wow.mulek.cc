# Roadmap

## Before launch
- [ ] Review the drafted content in `src/config/server.js`: features, addon text, module text, and rules. Check the VoiceOver install (the fork's README only covers Classic; is copying `AI_VoiceOver` enough, and are voice packs needed for 3.3.5?)
- [x] Create the Dokploy app (project `wow`, app `wow-mulek-cc`): GitHub repo `wow.mulek.cc`, branch `main`, Nixpacks, env vars copied from the mulek.cc app. Done 2026-12-06; live at https://wow.mulek.cc
- [x] DNS: CNAME `wow` → `proxy.mulek.cc`, and wait until it resolves **before** adding the domain in Dokploy (Traefik only tries Let's Encrypt once)
- [x] Add the domain `wow.mulek.cc` (path `/`, port 4321, HTTPS, Let's Encrypt) and check the certificate
- [x] Send one real account request end to end (2026-12-06: email arrived)
- [ ] Link the site from the Duckcraft write-up on mulek.cc (`src/content/projects/warcraft.md`, which still says to use the contact page)

## Make the realm reachable
- [ ] The realmlist is `wow.mulek.cc`, which points at the VPS (the website). So the VPS must pass TCP 3724 (login) and 8085 (world) through to the AzerothCore server at home, for example over a WireGuard tunnel with a NAT rule on the VPS. This also gets around home's CGNAT. Then set the realm's address in the auth database (`realmlist.address`) to `wow.mulek.cc`, so the world connection goes the same way.
- [ ] Test a login from outside the home network

## Next
- [ ] Realm status on the home page (online, players), read from the server
- [ ] Self-service signup (writes to the auth database with SRP6), instead of the request form
- [ ] Screenshots of the realm and the addons
- [ ] Link preview image (og:image) and an apple-touch-icon

## Upkeep
- [x] Same workflow as mulek.cc: work on `dev`, release to `main` through a PR from `.github/pull_request_template.md` (December 2026)
- [ ] Drop the `unifont` 0.7.4 pin in `package.json` `resolutions` once the Dokploy build gets Node 22.19 or newer (Nixpacks gives 22.11; unifont 0.7.5 pulls in undici 8, which refuses older Node)
