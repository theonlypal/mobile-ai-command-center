# Mobile AI Command Center

Mobile-first Progressive Web App built with Next.js 15 + TypeScript. Capture text, images, and PDFs, run AI workflows, and keep artifacts locally.

## Features
- App Router with mobile-safe layout and sticky bottom navigation
- Universal input sheet for text, images, PDFs, and quick notes
- AI workflows: summarize, rewrite, email draft, tasks, create PDF summary
- LocalStorage-backed item library with detail screens and artifacts
- Installable PWA with offline cache and manifest
- Tailwind-powered design system (buttons, cards, bottom sheet, etc.)

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- lucide-react icons
- jsPDF for lightweight PDF exports

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Run the dev server
```bash
npm run dev
```

3. Environment variables
Create `.env.local` and set:
```
AI_API_KEY=your-ai-key
```
The app will simulate responses if the key is missing.

## AI API
`/api/ai` accepts POST JSON:
```
{
  "task": "summarize" | "rewrite" | "email" | "tasks" | "createPdfSummary",
  "inputText": "...",
  "metadata": { "tone": "Formal", "recipient": "Client" }
}
```
Returns `{ success: boolean, result?: string, error?: string }`. GET `/api/ai` returns `{ configured: boolean }`.

## PWA
- Manifest at `public/manifest.json`
- Service worker at `public/service-worker.js`
- Meta tags included in `app/layout.tsx`
- Add to Home Screen from Safari/Chrome for standalone mode

## Deploying to Vercel
1. Push this repository to GitHub.
2. Import into Vercel and select the Next.js framework preset.
3. Add `AI_API_KEY` in Project Settings → Environment Variables.
4. Deploy. The PWA assets and API route work out of the box.

## Installing as a PWA
- **iOS Safari**: Open the site → Share → Add to Home Screen → Open from the icon.
- **Android Chrome**: Open the site → Menu (⋮) → Add to Home Screen.

## Data
All captures and artifacts are stored in browser `localStorage` under `command-center-items`. Use Settings → "Clear local data" to reset.
