# Frontend architecture

The application is composed in `app/`, while product code lives under `frontend/src`.

- `core/` contains localization and shared UI primitives only.
- `features/` contains isolated product features.
- Every feature owns `data/`, `domain/`, `presentation/`, and `integration/`.
- `integration/` is the only public surface of a feature.
- A feature may communicate with another feature only through that public integration surface.
- Theme preference is an isolated feature: storage lives in `data`, theme types in `domain`, and the provider/switcher in `presentation`.
- Brand colors are semantic design tokens, so the palette can be changed centrally without editing feature components.
- The scroll-driven film choreography lives in the isolated `cinematic-scroll` feature. Its code-authored logo paths, Arabic/English camera profiles, and timeline live in `data`; chapter and stroke types live in `domain`; camera hooks and visual primitives live in `presentation`; other features consume it only through `integration`.
- UI text and text formatting live in `languages/<locale>/` and are discovered automatically by the localization registry.

No standalone backend is needed for this static portfolio. If server capabilities are added later, they should live in an independent `trusted-backend/functions/src` boundary rather than inside the frontend.
