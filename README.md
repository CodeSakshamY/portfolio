# Saksham Yadav — portfolio

Workshop site adapted from [AstroZen](https://github.com/immois/astro-zen) by Moisés Machuca. Astro and Tailwind.

## Commands

| Command | Action |
| :------ | :----- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Local site at `localhost:4321`, including the certificate desk at `/studio` |
| `pnpm build` | Build the static site into `./dist/` |
| `pnpm preview` | Preview the production build |

## Certificates and photographs

The certificate desk runs on your computer. It writes files into `private/evidence/` and metadata into `src/data/evidence.json`.

An entry appears on the public Evidence page only when it is marked “Show on the public website.” The production build copies those published files into the site. Private files are left out of the website.

After a change, commit and push. Vercel rebuilds from GitHub, and that is what visitors see. The form on the deployed site cannot write back into the repository.

This GitHub repository is public. Anything you commit, including an unpublished certificate, can be read from the repository even when the website hides it.

Build photographs can be added by placing an image in `public/builds/` and setting `image` on that build in `src/data/builds.ts`.
