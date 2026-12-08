# Interview Prep Flashcards
Objective: Deliver a Spanish static study app with 200 interview questions; delivery branch chain: `feat/interview-prep-flashcards`; strategy: stacked PRs to `main`.
Test runner: `npm test` (`node --test`); browser-based visual/interaction review is pending because this environment has no browser executable.

## Specs

1. **S1 — Question bank:** Exactly 200 questions across the eight 25-question modules in `docs/promt.md`.
2. **S2 — Answers:** Each question has a concise interview pitch and a technical explanation tied to the user's stated experience or an honest conceptual bridge.
3. **S3 — Diagrams:** Clean, labeled SVGs with captions for key architecture/data-flow concepts.
4. **S4 — Static site:** GitHub Pages-compatible `index.html`, `css/styles.css`, and JavaScript under `js/`, responsive and Catppuccin-inspired.
5. **S5 — Practice:** Flashcards, module/all selection, “No sé” / “No tengo muy claro” / “Sí sé”, module/global progress, localStorage persistence, and fresh shuffle orders.
6. **S6 — Code examples:** Keep examples short and readable; code snippets are omitted where they do not improve the card.
7. **S7 — Privacy/delivery:** Personal and interviewer details may remain in repository files as authorized, but are not stored in platform memory. Push/PR actions target the repository upstream; merges remain separate.

## Tasks

- T1 — S1–S3 — Modules 1–2, P1–P50 — inline — complete; commit `f8c905f`; PR #1.
- T2 — S1–S3 — Modules 3–4, P51–P100 — inline — complete; commit `7ee0a27`; PR #2.
- T3 — S1–S3 — Modules 5–6, P101–P150 — inline — complete; commit `44f7080`; PR #3.
- T4 — S1–S3 — Modules 7–8, P151–P200 — inline — complete; commit `e8ae8a5`; PR #4.
- T5 — S4 — Static shell and base styling — inline — complete; commit `9e5ea76`; PR #5.
- T6 — S5 — Module selection, navigation, answer reveal — inline — complete; commit `af3966b`; PR #6.
- T7 — S5 — Confidence ratings, progress summaries, localStorage — inline — complete; commit `799936d`; PR #7.
- T8 — S4–S7 — Shuffle, responsive finishing, documentation and final verification — inline — partial; commit `d656028`; automated checks pass, browser review pending. Risk: none; no listed high-risk item applies.

## Log

- L1 — User request: “@docs/promt.md

vamos a trabajar con lo que te deje indicado en ese archivo.

Listame que es lo que vas a hacer para verificar que entendiste mis indicaciones.

No hace falta dejar registro en la plataforma sobre quien soy yo o del entrevistador. (en el repo no hay problema)”. The detailed brief remains in `docs/promt.md`.
- L2 — User clarification: “- sí fue un typo, es styles.css
- sí es hoy pero cuando escribí el promt era mañana.
- cuando puedas registralo en engram”
- L3 — User authorized implementation: “okey arranca”.
- L4 — Upstream `main` and the initial local `main` were unrelated roots; the delivery chain was rebuilt from fetched `origin/main` (`0926400`) so PRs share the actual destination history.
- L5 — User authorized push/PR work and the configured SSH session, and selected stacked PRs to `main`. No merge was requested or performed.
- L6 — PR slices, additions + deletions: #1 `f8c905f` (211); #2 `7ee0a27` (95); #3 `44f7080` (130); #4 `e8ae8a5` (105); #5 `9e5ea76` (346); #6 `af3966b` (379); #7 `799936d` (302); #8 `d656028` (259). PRs #5–#8 are drafts pending final browser review.
- L7 — `npm test`: 9 pass; all JS syntax checks, `git diff --check`, local HTTP asset checks and XML parsing of seven SVGs pass. No browser executable is available, so visual and DOM interaction verification remains pending. GitHub reports no workflows; branch-protection/ruleset API requests returned HTTP 403, so required checks are unknown. Engram still cannot resolve an authoritative session; no identity/interviewer details were saved there.
- L8 — Native assessment for the completed code slice: medium, `under_budget`, `review_due: false`; no review lifecycle was started.
