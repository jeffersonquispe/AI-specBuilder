# Changelog

All notable changes to **AI Spec Builder** are documented in this file.

Format per entry: `[version] — YYYY-MM-DD`
Types: `Added`, `Changed`, `Fixed`, `Removed`, `Security`

---

## [Unreleased]

### Fixed
- **Hydration mismatch** en el botón "Generar Spec": Next.js 16 pre-renderiza el shell del componente en el servidor con `disabled={null}`, pero el cliente hidrata con `disabled={true}` (porque `idea` empieza vacío). Añadido `suppressHydrationWarning` al botón para suprimir el warning sin cambiar el comportamiento.

### Fixed
- **Export to Markdown** (`handleExport`): el archivo `.md` descargado ahora tiene formato válido. Problemas anteriores:
  - `lines.join("\n")` producía separación insuficiente entre secciones (`\n\n` en lugar de los dos saltos necesarios más un separador visual).
  - El contenido de cada sección no se recortaba (`.trim()`), dejando saltos de línea extra al inicio/fin que rompían el render.
  - Se añade `---` como separador horizontal entre secciones para mayor legibilidad.
  - `charset=utf-8` añadido al MIME type para garantizar caracteres especiales (tildes, ñ, caracteres Quechua).

---

## [0.1.0] — 2026-06-10

### Added
- Initial release of AI Spec Builder.
- `POST /api/generate` route handler that calls Groq (`llama-3.3-70b-versatile` by default) to produce a structured spec from a free-text product idea.
- 6 spec sections: Product Vision, Users & Use Cases, Features, User Flows, Architecture, Non-Functional Requirements.
- Per-section regeneration: users can regenerate individual sections without re-running the full spec.
- Inline editing of any section via `<textarea>` after generation.
- Export to Markdown (`.spec.md`) via the browser's Blob/anchor download pattern.
- Vague-idea detection: API returns `vision = "__VAGUE__"` and the UI shows a warning instead of a broken spec.
- Graceful error handling: partial Groq failures fall back to `ERROR_SPEC` so all 6 sections are always returned.
- Internationalization (i18n) with language switcher: **Spanish (ES)**, **English (EN)**, **Quechua (QU)**.
- Model and API key configurable via environment variables (`GROQ_API_KEY`, `GROQ_MODEL`).

### Technical
- Stack: Next.js 16 (App Router) · React 19 · Tailwind CSS 3 · TypeScript 5 · Groq SDK.
- `lib/i18n.ts` centralises all UI strings and section key types (`SectionKey`, `Spec`, `Lang`).
- API route enforces `response_format: { type: "json_object" }` and strips stray markdown fences before parsing.
- `GROQ_MODEL` defaults to `llama-3.3-70b-versatile` when not set.
