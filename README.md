# Himanshu Singh · Interactive portfolio

A project gallery built with Next.js and TypeScript. The site serves its font, portrait, organization logos and skill icons locally.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost on port 4000](http://localhost:4000). Run `npm run lint` and `npm run build` before deploying.

## Interactive projects

The four demos run locally with sample data. Closing a demo resets its state.

- ShipGoods simulates a trip and a Hindi assistant’s replies. Start the trip or skip to a waypoint to try it.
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
