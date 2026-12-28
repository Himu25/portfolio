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

- Personal links live in `src/constants/strings.ts` and project details in `src/data/projects.ts`.
- Edit the intro, skills, journey and contact sections in `src/components/site`. Keep the experience total in Hero in sync with the month ranges in Journey. The total includes internships and excludes education and personal projects.
- The gallery, artwork and dialogs live in `src/components/portfolio`. The ShipGoods simulation lives in `src/components/site/demos/TrackingDemo.tsx`.
- The portrait is `public/images/himanshu.webp`. The motion switch saves its preference in local storage and the site honors the operating system’s reduced-motion setting.
- Set `SITE_URL` to the public URL for social previews on custom domains. Vercel URLs are detected automatically.
- The optional portfolio assistant requires `GROQ_API_KEY` at build time and runtime. Sentry uses `NEXT_PUBLIC_SENTRY_DSN`.

## Journey scenes

The journey rotates through five illustrated stops every 12 seconds while visible. Visitors can pause, move between stops with the arrow buttons or keys, and follow project links. Reduced motion and the global motion switch disable autoplay.

The local SVG scenes show Una, New Delhi for the Delhi Police project, Bengaluru for MobiGuest, and Noida for MAQ Software and freelancing. The browser fetches a batch of four city readings from [Open-Meteo](https://open-meteo.com/en/docs) every 15 minutes while the page is visible. This uses fixed coordinates, with no visitor geolocation or API key. Temperature and daylight set the color palette. Weather codes select clouds, rain, fog or snow. Una always has a snow animation. The weather label shows the measured conditions independently of this illustration. When weather data is unavailable or stale, the illustration still works and the temperature is omitted.


## Typography and icons

[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) are served locally with their OFL files in `public/fonts`. The Claude, Cursor, GitHub Copilot, Grok, Groq and Gemini SVGs come from [Lobe Icons](https://github.com/lobehub/lobe-icons), distributed under the [MIT license](public/skills/lobe-icons-LICENSE.txt).
