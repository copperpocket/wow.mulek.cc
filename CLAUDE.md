# CLAUDE.md

Site for Duckcraft, the mulek.cc World of Warcraft server (Wrath of the Lich King 3.3.5a on AzerothCore, with playerbots). Sister site to the `mulek.cc` and `mc.mulek.cc` repos, built from the same pattern as `mc.mulek.cc`.

- Don't commit, branch, or push unless the user asks. Commits use Conventional Commits. `ROADMAP.md` is the running to-do list; update it with each change.
- Yarn 1 (`yarn.lock`). If `yarn` isn't on PATH, `npx --yes yarn@1 <cmd>` works. No tests or linter.
- Every page sets `export const prerender = true`; only `src/pages/api/account.js` runs on the server. Env setup: see `README.md` and `.env.example`.
- All realm facts, addons, modules, and rules come from `src/config/server.js`. Never put lab IPs, internal hostnames, or VLANs on the site; the only address shown is the public realmlist `wow.mulek.cc`.
- Never host or link game client files (Blizzard's copyright). Players are told to mention it in their account request if they need help.
- Styling: Tailwind v4 with tokens in `src/styles/global.css` (`@theme`). Element defaults are in `@layer base` so the component classes (`.frame`, `.btn`, `.btn-frost`, `.rune-line`, `.code-box`, `.tag`, `.field`, `.page`) can override them. Dark only. Fonts are bundled via Fontsource (Cinzel for headings, Lexend for body). Original look only: no Blizzard logos, fonts, art, or UI textures. Keep the "not affiliated with Blizzard" line in the footer.
- Copy style: plain and friendly, Oxford comma, players are the audience.

## Deployment

- **Pushing to `main` deploys.** Dokploy project `wow`, app `wow-mulek-cc` (Nixpacks, live since 2026-12-06), the same way as `mc.mulek.cc`; see that repo's CLAUDE.md for the Nixpacks Node 22.11 `unifont` pin and the Traefik certificate gotcha (add the domain only after its DNS points at the VPS; if the cert is missing, delete and re-add the domain).
- **Work on `dev`; only `main` deploys.** Day-to-day work happens on `dev`. When a round of changes is ready, it goes to `main` through a PR from `dev`, and merging that PR is what deploys. PRs use `.github/pull_request_template.md`: a plain-English title naming the biggest changes, then what's in the release, the commit list, and an after-deploy checklist. Merge with "Create a merge commit". All three sites (`mulek.cc`, `mc.mulek.cc`, `wow.mulek.cc`) work this way.
- The realmlist `wow.mulek.cc` is the same name as the website, so the game ports (3724, 8085) have to be forwarded from the VPS to home. See ROADMAP.md.
