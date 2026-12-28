# Himanshu Singh · Interactive portfolio

A project gallery built with Next.js and TypeScript. The site serves its fonts, portrait and skill icons locally.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost on port 4000](http://localhost:4000). Run `npm run lint` and `npm run build` before deploying.

## Interactive projects

The five demos run locally with sample data. Closing a demo resets its state.

- ShipGoods shows a simulated driver approaching Connaught Place. Start the trip or skip to the six-minute pickup alert. Ritu answers scripted questions about traffic and pickup in Hindi. No call is placed.
- The Himachal Ultrasound Portal issues a sample referral token, lets a private centre accept or release it, and tracks the visit through completion. It uses no real patient data.
- BidKaro has a live bid history, quick increments, validation, simulated competitor bids and a reset control.
- Tiknow lets visitors pick a seat, start a five-minute hold, and simulate payment or expiration.
- AI Blog pairs a local editor with a live preview and example title suggestions. Publishing changes only the demo state.

The project repositories, ShipGoods recording and deployed AI Blog are separate from the demos.

## Editing

- Personal links and availability live in `src/constants/strings.ts`. Project, role and skill data live in `src/data` and supply both the site and the assistant.
- Edit the intro, skills, journey and contact sections in `src/components/site`. Keep the experience total and breakdown in `strings.ts` in sync with the month ranges in `journey.ts`. The total includes internships and excludes education and personal projects.
- The gallery, artwork and dialogs live in `src/components/portfolio`. The ShipGoods simulation lives in `src/components/site/demos/TrackingDemo.tsx`.
- The portrait is `public/images/himanshu.webp`. The motion switch saves its preference in local storage and the site honors the operating system’s reduced-motion setting.
- Set `SITE_URL` to the public URL for social previews on custom domains. Vercel URLs are detected automatically.
- Sentry uses `NEXT_PUBLIC_SENTRY_DSN`.

## Portfolio assistant

The navigation opens a keyboard-accessible Q&A dialog. Without a Groq key, the server returns labeled excerpts from the same data the page displays. Set `GROQ_API_KEY` in the server environment or an ignored `.env.local` file and restart Next.js to enable generated replies. `GROQ_MODEL` optionally overrides the default model. Never put the key in a public environment variable.

With Groq configured, questions and up to six recent messages are sent to the model with the portfolio context. Timeout, provider failure or empty output falls back to portfolio excerpts. The browser keeps the conversation in memory until reset or reload.

## Tests

Run `npm test` for prompt, fallback and API cases. Tests simulate Groq and never use a live key. With a local server running without a key, run `npx playwright-core install chromium` once, then `npm run test:browser`. Set `CHROMIUM_PATH` for an existing Chromium executable or `TEST_URL` for a different local port.

## Journey scenes

The journey opens on MAQ Software with all five stops and their dates listed above the scene. It rotates through five illustrated stops every 12 seconds while visible. Visitors can pause, move between stops with the arrow buttons or keys, and follow project links. Reduced motion and the global motion switch disable autoplay.

The local SVG scenes show Una, New Delhi for the Delhi Police project, Bengaluru for MobiGuest, and Noida for MAQ Software and freelancing. The browser fetches a batch of four city readings from [Open-Meteo](https://open-meteo.com/en/docs) every 15 minutes while the page is visible. This uses fixed coordinates, with no visitor geolocation or API key. Temperature and daylight set the color palette. Weather codes select clouds, rain, fog or snow. Una always has a snow animation. The weather label shows the measured conditions independently of this illustration. When weather data is unavailable or stale, the illustration still works and the temperature is omitted.


## Typography and icons

[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) are served locally with their OFL files in `public/fonts`. The Claude, Cursor, GitHub Copilot, Grok, Groq and Gemini SVGs come from [Lobe Icons](https://github.com/lobehub/lobe-icons), distributed under the [MIT license](public/skills/lobe-icons-LICENSE.txt).
