# Hubert Śleszyński — Full Stack Developer

My personal portfolio featuring selected web applications, professional experience, and the technologies I work with. Built with Next.js and designed as a responsive, animated single-page website.

**Live portfolio:** [hrs-dev.netlify.app](https://hrs-dev.netlify.app/)  
**GitHub:** [HubertSleszynski](https://github.com/HubertSleszynski)  
**LinkedIn:** [Hubert Śleszyński](https://www.linkedin.com/in/hubertsleszynski/)

## Featured projects

### ProjectFlow

A full-stack project and task management application with team workspaces, project boards, task assignment, role-based access, and a private demo workspace that can be explored without creating an account.

**Stack:** Next.js, TypeScript, Express.js, Prisma, PostgreSQL (Neon), Vercel.

[Live application](https://projectflow-client-three.vercel.app/) · [Source code](https://github.com/HubertSleszynski/projectflow)

![ProjectFlow sign-in and demo screen](public/assets/work/projectflow.png)

### Gatherly

A full-stack event discovery and booking platform with user accounts, event reservations, transactional ticket availability, an organizer dashboard, and attendee management.

**Stack:** Next.js, TypeScript, Prisma, PostgreSQL (Neon), Vercel.

[Live application](https://gatherly-xi-eight.vercel.app/) · [Source code](https://github.com/HubertSleszynski/gatherly)

![Gatherly homepage](public/assets/work/gatherly.webp)

### Cognitive Games

A full-stack application for interactive cognitive games, built with Next.js and a PostgreSQL database.

**Stack:** Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL.

[Live application](https://cognitive-games-dun.vercel.app/) · [Source code](https://github.com/HubertSleszynski/cognitive-games)

The portfolio also includes frontend projects such as W'Food, FitPhysique, Serene, and Zenbrew. Browse them using the **All / Frontend / Fullstack** filters on the website.

## Portfolio tech stack

- **Framework:** Next.js 15, React 19
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion, Locomotive Scroll
- **UI:** Radix UI tabs, Lucide and React Icons
- **Contact form:** Formspree
- **Hosting:** Netlify

## Run locally

Requirements: Node.js and Yarn (classic / v1).

```bash
yarn install --frozen-lockfile
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
yarn build
yarn start
```

The Formspree contact form requires its configured form endpoint to remain active.

## Project structure

```text
app/                  Next.js App Router pages and styles
components/           Portfolio sections, cards, and UI components
components/work/      Project data, categories, and project cards
public/assets/work/   Project screenshots
public/assets/        Other static images and icons
```

## Contact

- [Portfolio](https://hrs-dev.netlify.app/)
- [GitHub](https://github.com/HubertSleszynski)
- [LinkedIn](https://www.linkedin.com/in/hubertsleszynski/)

