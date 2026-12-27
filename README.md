# Himanshu Singh · Interactive portfolio

A Next.js and TypeScript site with a locally hosted font, photo, social card and résumé.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost on port 4000](http://127.0.0.1:4000). Run `npm run lint` and `npm run build` before deploying.

## Interactive examples

The page uses sample data. It never uploads identity documents, charges a card or places a real call.

- The MAQ Software demo shows how time aggregation changes the number of chart points. The second view compares initial JavaScript sizes.
- The MobiGuest demo keeps the guest’s choices in memory across five check-in steps.
- ShipGoods simulates a trip and the Hindi assistant’s responses. Skip to five kilometres or arrival to inspect the automated call prompts.
- BidKaro, Tiknow and AI Blog each have a browser-only demo in the projects section. Closing a dialog resets its data.

External websites, the ShipGoods recording and GitHub links are separate from these examples.

## Editing

- Update personal and contact links in `src/constants/strings.ts` and project URLs in `src/data/projects.ts`.
- The hero, timeline, work examples, case studies, approach and contact section live in `src/components/site`.
- Additional project cards and demo dialogs live in `src/components/portfolio`.
- The photo is `public/images/himanshu.webp`. The résumé is `public/Himanshu_Singh_Resume.pdf`.
- Set `SITE_URL` to the full public URL for social previews on custom domains. Vercel URLs are detected automatically.
- Set `GROQ_API_KEY` before building and at runtime to enable the optional portfolio assistant. Its context lives in `src/constants/aboutMeContext.ts`. Sentry is optional and uses `NEXT_PUBLIC_SENTRY_DSN`.
