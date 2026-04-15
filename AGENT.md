## Project Overview

project นี้เป็น porfolio ของ นัก dev ฝึกหัด
มีประสบการณ์การทำงานด้านโปรแกรมเมอร์ 5 ปี +
เปิดเพจ facebook ชื่อเพจ นัก dev ฝึกหัด
มีผู้ติดตาม 1.6k +
เพจเกี่ยวกับความรู้ dev และ การใช้งาน AI
เหมาะกับทุกคน ทุกเพศ ทุกวัย

โทนสีน้ำเงินขาว มินิมอล

## Tech Stack

- Next.js 16 with App Router
- TypeScript (strict mode)
- Tailwind CSS

Do not introduce:

- styled-components or Emotion
- Material UI or Ant Design
  unless explicitly requested.

## Architecture

- app/ → routes and server components
- components/ui/ → reusable design-system primitives like: button, card, table
- components/ → all component for reusable like header, navbar, search, filter
- pages/ →all main page
- lib/ → shared utilities and API helpers
- types/ → shared TypeScript interfaces
- hooks/. → for keep custom hook

Rules:

- Keep API calls in api/ or server actions only
- Never put side effects inside presentational components
- New Requirement ? please check it has related shared component yet for reuse not create the new one to reduce duplicate code.
- Prefer editing existing components over creating near-duplicates

## Coding Conventions

- TypeScript strict mode — avoid `any` at all times
- Named exports only (except Next.js route files)
- async/await over chained .then()
- Keep components under 200 lines unless justified
- Descriptive variable names — no abbreviations (qty → quantity)
- No dead code, no commented-out blocks
- Add comments only when intent is non-obvious
- Extract repeated logic into hooks under hooks/

## UI & Design System

- Tailwind utilities only — no custom CSS files
- Images: always use next/image with proper aspect ratios
- Every interactive element needs: hover, focus, and disabled states
- Forms must be scannable and mobile-friendly
- Need Responsive

## Testing & Quality

Before marking any task complete:

- run typecheck
- run lint
- run relevant tests

Rules:

- Unit tests required for main function or main feature.
- No heavy test scaffolding for simple presentational components
- For all data-driven UI: verify empty, loading, and error states
- Checkout flow changes require E2E test coverage
