# Frontend architecture

The application is composed in `app/`, while product code lives under `frontend/src`.

- `core/` contains localization and shared UI primitives only.
- `features/` contains isolated product features.
- Every feature owns `data/`, `domain/`, `presentation/`, and `integration/`.
- `integration/` is the only public surface of a feature.
- A feature may communicate with another feature only through that public integration surface.
- Theme preference is an isolated feature: storage lives in `data`, theme types in `domain`, and the provider/switcher in `presentation`.
- Brand colors are semantic design tokens, so the palette can be changed centrally without editing feature components.
- `hero` owns the professional profile, profile links, and lightweight page controls.
- `projects` owns the animated hologram card stack, hover and touch previews, accessible project selection and case study navigation.
- `about` owns the professional profile, product-building story and viewport reveal lifecycle.
- The optional interactive canvas remains isolated in `immersive-scene`; the current home page does not load it, keeping the portfolio landing experience lighter on mobile.
- UI text and text formatting live in `languages/<locale>/` and are bundled by the server catalog for both Vercel and Cloudflare Worker usage.

No standalone backend is needed for this static portfolio. If server capabilities are added later, they should live in an independent `trusted-backend/functions/src` boundary rather than inside the frontend.
