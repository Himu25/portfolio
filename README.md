# Himanshu Singh · Interactive portfolio

A project gallery built with Next.js and TypeScript. The site serves its font, portrait, organization logos and skill icons locally.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost on port 4000](http://localhost:4000). Run `npm run lint` and `npm run build` before deploying.

## Interactive projects

The five demos run locally with sample data. Closing a demo resets its state.

- ShipGoods simulates a trip and a Hindi assistant’s replies. Start the trip or skip to a waypoint to try it.
- Himachal Ultrasound Portal simulates issuing a referral token, accepting or releasing it at a private centre, and completing a visit. It uses no patient data and sends no messages.
- BidKaro checks a bid against the current price and updates the bid history.
- Tiknow simulates a ticket hold, expiration and payment. No payment is collected.
- AI Blog previews an editable post without uploading it.

The project repositories, ShipGoods recording and deployed AI Blog are separate from the demos.

## Editing

- Personal links live in `src/constants/strings.ts` and project details in `src/data/projects.ts`.
- Edit the intro, skills, journey and contact sections in `src/components/site`. Keep the experience total in Hero in sync with the month ranges in Journey. The total includes internships and excludes education and personal projects.
- The gallery, artwork and dialogs live in `src/components/portfolio`. The ShipGoods simulation lives in `src/components/site/demos/TrackingDemo.tsx`.
- The portrait is `public/images/himanshu.webp`. The motion switch saves its preference in local storage and the site honors the operating system’s reduced-motion setting.
- Set `SITE_URL` to the public URL for social previews on custom domains. Vercel URLs are detected automatically.
- The optional portfolio assistant requires `GROQ_API_KEY` at build time and runtime. Sentry uses `NEXT_PUBLIC_SENTRY_DSN`.

## Journey scenes

The five timeline tabs use local SVG illustrations. The location labels represent Una, the Delhi Police project, MobiGuest’s Bengaluru base, and Noida for MAQ Software and freelancing. The [MobiGuest app icon](https://play.google.com/store/apps/details?id=com.mobiguest.businessmanager) is stored locally at 512 × 512 pixels.

The browser fetches a batch of four city readings from [Open-Meteo](https://open-meteo.com/en/docs) every 15 minutes while the page is visible. This uses fixed coordinates, with no visitor geolocation or API key. Temperature and daylight set the color palette. Weather codes select clouds, rain, fog or snow. The snow preview on the Una tab changes only the illustration. When weather data is unavailable or stale, the illustration still works and the temperature is omitted.


## Typography and icons

[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) are served locally with their OFL files in `public/fonts`. The Claude, Cursor, GitHub Copilot, Grok, Groq and Gemini SVGs come from [Lobe Icons](https://github.com/lobehub/lobe-icons), distributed under the [MIT license](public/skills/lobe-icons-LICENSE.txt).
