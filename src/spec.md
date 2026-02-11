# Specification

## Summary
**Goal:** Build the core experience for a U.S.-based social connection app for lonely moms and dads, featuring a glowing activity map of active users and an instant 1:1 “In Need of a Friend” chat, backed by Internet Identity authentication.

**Planned changes:**
- Add onboarding/login flow gated by Internet Identity, with signed-in state and sign-out.
- Create user profile create/update and persistence (display name, parent role, U.S. state + optional city, active/visible toggle) keyed by authenticated principal.
- Build main app shell with navigation to Map and Chat screens, responsive for mobile and desktop, English-only copy.
- Implement U.S.-focused glowing activity map that shows active users as glowing markers (state/city-based placement with jitter), refreshed via polling; include visibility toggle and periodic activity heartbeat.
- Implement instant “In Need of a Friend” matchmaking (pairing or waiting queue) and a simple 1:1 chat thread with message polling, send, end chat, and session persistence.
- Add “judgment-free” UX guardrails: brief chat guidelines plus end chat and report/block actions, with backend block enforcement for future matching and report storage.
- Add empty/loading/error states for map and chat (including waiting/cancel), and keep app functional when no other users are online.
- Create a minimal Motoko single-actor backend API for profile CRUD, activity/active listing, matchmaking/queueing, chat lifecycle, message send/list, blocking, and reporting with required authorization checks.
- Add and reference required static image assets under `frontend/public/assets/generated`.

**User-visible outcome:** Users can sign in with Internet Identity, set a basic profile and toggle map visibility, view a U.S. map with glowing active users (updating via refresh), and start an “In Need of a Friend” flow to get matched into a judgment-free 1:1 chat they can end, block, or report.
