# Himanshu Singh · Interactive portfolio

An engineering portfolio built with Next.js and TypeScript. The site serves its fonts, portrait and skill icons locally.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost on port 4000](http://localhost:4000). Run `npm run lint` and `npm run build` before deploying.

## Interactive projects

All five project names stay visible together. The illustrated stories rotate every eight seconds while the section is in view. Select a name to pause on its story, then use **Try demo**. The play button resumes rotation. Reduced motion and the global animation switch disable autoplay. Links from Journey open the matching story. The five demos run locally with sample data. Closing a demo resets its state.

- ShipGoods shows a simulated driver approaching Connaught Place. Ask Shubh about the fare or arrival time in a simulated support call. Verify the sample code and confirm a move to Gate 3 before the driver arrives. No booking or call is placed.
- The Himachal Ultrasound Portal issues a sample referral token, lets a private centre accept or release it, and tracks the visit through completion. It uses no real patient data.
- BidKaro has a live bid history, quick increments, validation, simulated competitor bids and a reset control.
- Tiknow lets visitors pick a seat, start a five-minute hold, and simulate payment or expiration.
- AI Blog pairs a local editor with a live preview and example title suggestions. Publishing changes only the demo state.

The ShipGoods and AI Blog live sites are separate from the demos. Confirming a ride on the live ShipGoods site can create a real booking.

## Editing

- Personal links and availability live in `src/constants/strings.ts`. Project, role and skill data live in `src/data` and supply both the site and the assistant.
- Edit the intro, skills, journey and contact sections in `src/components/site`. Keep the experience total and breakdown in `strings.ts` in sync with the month ranges in `journey.ts`. The total includes internships and excludes education and personal projects.
- The project index, illustrations and dialogs live in `src/components/portfolio`. Edit the stories in `src/data/projects.ts` and their diagrams in `ProjectIllustration.tsx`. The ShipGoods simulation lives in `src/components/site/demos/TrackingDemo.tsx`.
- The navigation links to the résumé PDF in `public`. The motion switch saves its preference in local storage and the site honors the operating system’s reduced-motion setting.
- Set `SITE_URL` to the public URL for social previews on custom domains. Vercel URLs are detected automatically.
- Sentry uses `NEXT_PUBLIC_SENTRY_DSN`.

## Portfolio assistant

Open **Ask about me** in the desktop navigation or tap the floating chat icon at the bottom right on mobile. The full-page Contact section and the assistant share phone, email, LinkedIn, GitHub and Codolio details from `src/constants/strings.ts`.

Set `GEMINI_API_KEY` in an ignored `.env.local` file or in the deployment’s server environment, then restart Next.js. The default is `gemini-3.1-flash-lite`. To select a different model, set `GEMINI_MODEL`. A server with only `GROQ_API_KEY` uses Groq and accepts an optional `GROQ_MODEL`. Never commit a key or use a public environment variable for it.

Gemini takes priority when both providers are configured. The selected provider receives the new question, up to three recent visitor questions, locally reconstructed summaries and public portfolio context. The server ignores client-provided assistant messages. Keep sensitive information out of chat. The browser keeps the last 20 exchanges in memory until reset or reload. Closing chat cancels a pending request and restores the question.

The endpoint accepts JSON up to 32 KiB. Questions are limited to 600 UTF-16 code units. The server allows four seconds for the request body and ten seconds for a single model call. The browser falls back after 15 seconds. If no model is configured, the service is offline, or the reply fails validation, the assistant uses local portfolio answers. It never automatically forwards the question to a second provider. Maintain the local answers in `src/constants/portfolioAnswers.ts` and the model context in `src/constants/aboutMeContext.ts`.

### Deployment checks

- Use a fresh server-only provider key. Configure usage limits at the provider. Leave both keys unset to run exclusively on portfolio data.
- Apply a shared limit to `POST /api/ask` at the edge before exposing it publicly. The [Vercel Firewall](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) or a reverse proxy can enforce it across instances. Start with 12 requests per minute per visitor and adjust for shared networks.
- Each process separately allows six concurrent provider calls and 60 starts per minute. On Vercel the app also limits each platform-supplied address to 12 starts per minute. Replicas and restarts have independent counters. On other hosts only the process limits apply. Preserve the public Host header at the proxy.
- Watch for HTTP 429 responses and production `chat_fallback` events. These events report the provider, reason and latency. Check provider quotas and model settings if errors persist. Avoid logging request bodies or credentials.
- Verify a real conversation, a follow-up, a résumé download and the local fallback in staging. Test mobile Safari and Android with the keyboard open. Model answers can contain mistakes, especially on ambiguous questions.

## Tests

Run `npm test` for prompt, fallback and API cases. Tests simulate Gemini and Groq without using live keys. With a local server running, run `npx playwright-core install chromium` once, then `npm run test:browser`. Set `CHROMIUM_PATH` for an existing Chromium executable or `TEST_URL` for a different local port.

## Journey scenes

The journey opens on MAQ Software with five dated stops in a timeline. It rotates every 12 seconds while visible. Visitors can select a stop, swipe the illustration or use the up and down keys, Home and End. Selecting a stop pauses the rotation. The play button resumes it. Reduced motion and the global motion switch disable autoplay.

The local SVG scenes show Una, New Delhi for the Delhi Police project, Bengaluru for MobiGuest, and Noida for MAQ Software and freelancing. The browser fetches a batch of four city readings from [Open-Meteo](https://open-meteo.com/en/docs) every 15 minutes while the page is visible. This uses fixed coordinates, with no visitor geolocation or API key. Temperature and daylight set the color palette. Weather codes select clouds, rain, fog or snow. Una always has a snow animation. The weather label shows the measured conditions independently of this illustration. When weather data is unavailable or stale, the illustration still works and the temperature is omitted.


## Typography and icons

[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) are served locally with their OFL files in `public/fonts`. The Claude, Cursor, GitHub Copilot, Grok, Groq and Gemini SVGs come from [Lobe Icons](https://github.com/lobehub/lobe-icons), distributed under the [MIT license](public/skills/lobe-icons-LICENSE.txt).
