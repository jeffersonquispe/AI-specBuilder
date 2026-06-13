# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Dev server
```
npm run dev
```

### Build
```
npm run build
```

### Lint
```
npm run lint
```

### Tests
Run all tests:
```
npm test
```

Run a single test:
```
npm test -- <test-file-path>
```

## Architecture

This is a Next.js + Tailwind static web app that converts a product idea into a structured spec document.

**Stack:** Next.js (App Router), Tailwind CSS, Gemini 2.5 Pro via a Route Handler (`app/api/generate/route.ts`).

**Core flow:** User pastes a product idea → `/api/generate` calls Gemini to produce 6 spec sections → user reviews, edits, and can regenerate individual sections → user exports the full spec as Markdown.

**6 spec sections:** Product Vision, Users & Use Cases, Features, User Flows, Architecture, Non-Functional Requirements.

**Key constraints:**
- The API route must always return all 6 sections, even on partial failures.
- If the input idea is too vague, the system prompts the user for more detail rather than generating a poor spec.
- UI must support language switching: Spanish, English, and Quechua.
- Handle Gemini API errors and rate limits gracefully.
