# Saiful Islam — Personal Portfolio

A sleek **Dark Glassmorphism**, **Bento Grid**, and **Glowing Timeline** personal portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion. Designed as a lightweight SPA ready for one-click deployment on **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Editing Portfolio Content

All profile text, skills, featured AI automation projects, and LinkedIn experience timeline entries live in a single clean TypeScript file:

- `src/data/portfolio.ts`

## Contact Form Setup (Web3Forms)

The Contact Form includes client-side validation, spam honeypot protection, and animated toast notifications. To enable live inbox delivery:

1. Get a free access key at [web3forms.com](https://web3forms.com/).
2. Copy `.env.example` to `.env` and set:
   ```env
   VITE_WEB3FORMS_KEY=your_actual_access_key
   ```
3. In Vercel, add `VITE_WEB3FORMS_KEY` under **Project Settings → Environment Variables**.

When no key is set, the form gracefully runs in demo mode so you can still test validation and the success toast notification.
