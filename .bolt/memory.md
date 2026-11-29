# Project memory

## Product intent & audience

- Vite + React web project with culturally styled decorative ornaments (PNG-based).
- Audience likely values visual richness and traditional motifs; ornaments are integral to brand identity, not optional decoration.

## Brand personality & voice

- Visual-first, aesthetic-driven; Polish/refinement tone in communications (Russian-language workflow).

## Visual design & UX direction

- **Ornaments**: real uploaded PNG files; old CSS-only ornaments removed/deprecated.
- **Placement**: horizontal ornament under header/navigation; symmetric pair in hero block; central motif only in large section dividers.
- **Avoid**: duplicate decorative elements in header; ornament overlap/collision with navigation, text, or buttons.
- **Responsive**: reduce ornament size/padding on mobile; verify no intersection with content and interactive elements.
- **Layout sections**: header with navigation, hero block, section dividers.

## Decisions, constraints & rationale

- Single canonical header ornament retained; duplicate removed to avoid visual clutter and nav collision.
- Central ornamental motifs reserved for large dividers only — prevents visual noise in smaller sections.
- CSS ornaments fully replaced by PNG assets for visual fidelity and consistency.
- Project builds successfully after ornament polish.

## Open questions & assumptions

- Exact brand/industry (cultural, artisanal, or editorial) unconfirmed — inferred from ornament usage.
- PNG ornament asset filenames and source locations not yet catalogued.
- No `.bolt/prompt` instructions exist yet; no global constraints to reference.