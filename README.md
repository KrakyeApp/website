# Krakye website

The marketing site for Krakye. It tells the story of one school day: the page's sky moves from dawn
to night and back to the next morning as you scroll, with a clock dial in the corner, and each
moment of the day has a small demo you can try (register, fees, news, grades, the parent app).

The copy follows the StoryBrand framework: the school head is the hero, the paper pile is the
problem, Krakye is the guide with a three-step plan, and the page shows what success and failure
look like before asking them to start a trial.

## Run it

```bash
npm install
npm run dev -- --port 3100
```

## Links to fill in before launch

Set these in `.env.local` (or in the hosting provider):

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | This site's own address, used in the sitemap, robots file and canonical links. Optional: on Vercel it comes from the deployment (production domain in production, the deployment URL on previews), and locally it is `http://localhost:<PORT>`. Set it for a custom domain, e.g. `https://krakye.app`. |
| `SITE_INDEXABLE` | `true` or `false` to say whether search engines may index this copy. Optional: by default Vercel production is indexable, Vercel preview and dev deployments are not, and local copies are. |
| `NEXT_PUBLIC_ADMIN_URL` | The admin app's address. "Start free" goes to `/register-school`, "Sign in" to `/login`. Defaults to `https://krakyeadmin.vercel.app`. |
| `NEXT_PUBLIC_TEACHER_PLAY_URL`, `NEXT_PUBLIC_TEACHER_APP_STORE_URL` | Store links for the teacher app. While empty, the Apps section says "Coming soon" for that store. |
| `NEXT_PUBLIC_PARENT_PLAY_URL`, `NEXT_PUBLIC_PARENT_APP_STORE_URL` | The same for the parent app. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Where the contact form's "Send by email" goes; also shown on the contact and maintenance pages. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international form, e.g. `233201234567`. Adds "Send on WhatsApp" to the contact form. |
| `NEXT_PUBLIC_CONTACT_PHONE` | A phone number to show on the contact page, written as you want it to appear. |

Set at least one of the email or WhatsApp settings before launch, or the contact form has nowhere to send.

Prices and plan features live in `src/lib/site.ts` and mirror `krakye-api/src/modules/billing/plans.ts`;
change both together.

## Where things are

- `src/components/day-engine.tsx`: the time of day from the scroll position, the sky colours, the stars and the dial.
- `src/components/sections/`: the opening (hero, problem, guide), the day's scenes with their demos, and the closing (stakes, plan, pricing, questions, final call).
- `src/components/art.tsx`: the drawings (school block, bell, cap, phone frame) and the `#sketch` filter that makes lines look hand-drawn.

## Writing a blog post

Add a Markdown file to `content/blog/`. Its name becomes the address: `content/blog/term-dates.md` is published at `/blog/term-dates`. Start it with a header:

```md
---
title: The post's title
description: One or two sentences for the blog page, search results and link previews.
date: 2026-12-06
author: The Krakye team
---

The post, in Markdown: ## for headings, - for lists, **bold**, [links](https://example.com).
```

The blog page, the sitemap, the share picture and the search-engine details pick it up on their own. Newest posts come first.
