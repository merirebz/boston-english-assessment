# Restaurant Complaints — Interactive English Lesson

A responsive, seven-slide A2 English lesson prototype inspired by the supplied Boston English Center reader and the provided Canva screenshots.

## Features
- Seven-slide lesson navigation with progress indicator
- Warm-up complaint/response matching activity
- Restaurant conversation transcript with browser text-to-speech
- Three-question multiple-choice quiz with scoring and explanations
- Vocabulary cards with pronunciation using the browser Speech Synthesis API
- Useful apology, acceptance, and refusal expressions
- Tap-to-order sentence builder with instant correctness feedback
- Responsive desktop, tablet, and mobile layouts

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy

### Vercel
1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

### Netlify
1. Import the GitHub repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy.

## Notes
- This is a front-end-only educational prototype; no backend or database is required for the requested activities.
- Speech playback uses the browser's built-in Speech Synthesis API and depends on device/browser voice availability.
- The Canva short link could not be opened during preparation. Content and activity wording are based on the screenshots supplied in the conversation. Please compare the final slides with the original Canva deck before submission.
