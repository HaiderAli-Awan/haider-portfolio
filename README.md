# Haider Ali — Personal Portfolio

A multi-page personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS v4 and deployed on Vercel.

## Included in this ZIP

- Home page with responsive hero and featured projects
- About, Projects, project detail, Services, Experience, Contact and Resume pages
- Dark/light theme toggle
- Responsive navigation and layouts
- Project case studies for InsightFlow AI, AutoFix Pro, Lumière Clinic, Axion Systems and Applied AI & Agentic Workflows
- SEO metadata, Open Graph defaults, sitemap, robots.txt and Person JSON-LD
- Contact API route with Zod validation and honeypot field
- Optional email delivery through Resend
- Your supplied CV at `public/resume/Haider-Ali-CV.pdf`
- Windows and macOS/Linux quick-start scripts

## Requirements

- Node.js 22 LTS (Node 20.9+ should also work with this Next.js version)
- npm
- Internet connection for the first dependency installation

## Fastest setup — Windows

1. Extract the ZIP file.
2. Open the extracted `haider-portfolio` folder.
3. Double-click `setup-windows.bat`.
4. Wait for dependencies to install. Your browser can then open `http://localhost:3000`.

If Windows blocks the script, open PowerShell in this folder and run:

```powershell
npm install
npm run dev
```

## macOS / Linux setup

Open a terminal in the extracted project folder and run:

```bash
chmod +x setup.sh
./setup.sh
```

Or run `npm install` followed by `npm run dev`.

## Before publishing

### 1. Add your portrait

Place your professional photo at:

`public/images/haider-ali.jpg`

The homepage currently shows a deliberate portrait placeholder until the photo is supplied and wired into the hero component.

### 2. Review your public CV

The supplied CV is included at `public/resume/Haider-Ali-CV.pdf` and the Resume page links to it. Review the PDF before publishing because it contains personal contact details.

### 3. Verify portfolio content

Review `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts` and `src/data/skills.ts`. Confirm every project description, technology, achievement, date, live URL and repository URL. Replace any project screenshots/placeholders with genuine screenshots. Do not publish confidential employer/client information or unverified metrics.

### 4. Configure contact email (optional)

The contact form requires a verified Resend sending domain to deliver messages. Copy `.env.example` to `.env.local` and set:

```env
RESEND_API_KEY=re_your_key
CONTACT_TO_EMAIL=your-inbox@example.com
CONTACT_FROM_EMAIL=Portfolio <hello@your-verified-domain.com>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Without valid Resend settings, the contact API will return a configuration message and visitors can use the direct email link. Set the production values in Vercel too. Never commit `.env.local` or expose API keys in browser code.

## Test before deployment

Run each command from the project folder:

```bash
npm run typecheck
npm run lint
npm run build
```

Or run all three sequentially:

```bash
npm run check
```

Then test the production build locally:

```bash
npm run start
```

Check every page, mobile navigation, theme toggle, CV download, external links and contact form. Also run Lighthouse and an accessibility audit in Chrome DevTools.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository. Vercel should detect Next.js automatically.
4. Add the environment variables from `.env.example` under Project Settings → Environment Variables. For production, set `NEXT_PUBLIC_SITE_URL` to your final HTTPS domain.
5. Deploy and wait for the build to finish.
6. Open the deployed URL and test all pages and forms.
7. Add your custom domain under Settings → Domains and follow Vercel's DNS instructions.

Useful references:
- Next.js: https://nextjs.org/docs
- Vercel deployment: https://vercel.com/docs/deployments
- Resend: https://resend.com/docs

## Important notes / known remaining personalisation

- The portfolio source code is included; no separate code snippets are required to assemble the pages.
- The portrait is still a placeholder because you have not supplied the photo yet.
- The InsightFlow dashboard visual on its case study is an illustrative portfolio mockup, not a captured screenshot of the running product.
- The InsightFlow case study describes its current assistant as a pattern-matched responder over seeded transactions, not as a deployed LLM agent.
- The case studies and experience details should be checked against your actual source projects and approved CV before publication.
- Build verification must be run on your machine or CI. Dependency installation could not be completed in the preparation environment, so this ZIP is supplied as source code with test commands, not as a claim of a verified successful production build.
- If you later add databases or server-side persistence, use a managed production database. Do not rely on a local SQLite file for durable Vercel serverless storage.
