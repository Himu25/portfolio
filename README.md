# Himanshu Singh · Portfolio

A Next.js and TypeScript portfolio with a locally hosted portrait, font and résumé.

## Development

```sh
npm ci
npm run dev
```

Open [localhost:4000](http://localhost:4000). Run `npm run lint` and `npm run build` before deploying.

## Project demos

The four **Try demo** buttons run interactive examples with sample data in the browser. Closing the dialog resets the example. No credentials, payments or external API calls are involved. The **Visit site** and **Watch video** links point to independent services.

- ShipGoods steps through a delivery route from pickup to arrival.
- BidKaro validates bids and updates the auction history.
- Tiknow simulates a five-minute reservation, expiration and payment.
- AI Blog previews edits to a local draft.

## Maintenance

- Edit project descriptions and links in `src/data/projects.ts` and employment history in `src/data/experiences.ts`.
- The portrait outline in `src/components/portfolio/Portrait.tsx` follows the supplied 1254 × 1254 photograph.
- The downloadable résumé is `public/Himanshu_Singh_Resume.pdf`.
- Set `GROQ_API_KEY` before building and at runtime to enable the optional portfolio assistant. Its reference material lives in `src/constants/aboutMeContext.ts`. Sentry is optional and enabled with `NEXT_PUBLIC_SENTRY_DSN`.
- Set `SITE_URL` to the full production URL for social previews on custom domains. Vercel deployment URLs are detected automatically.
