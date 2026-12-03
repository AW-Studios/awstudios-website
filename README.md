# AW Studios website

The homepage of [AW Studios](https://awstudios.dev): privacy-first Android apps and open-source tools. Built with [Astro](https://astro.build), deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Editing content

Everything on the homepage comes from `src/data/studio.ts`: apps, open-source projects, principles and the developer intro. Add an app there and it appears on the site.

## How app sites fit in

Each app's website is its own Vercel project. `vercel.json` forwards paths to them, so they live under one domain:

| Address | Served by |
|---|---|
| `awstudios.dev` | this project |
| `awstudios.dev/lockra` | the `lockra-website` project |
| `awstudios.dev/securebackup` | the `secure-backup-site` project |

To add an app site at `awstudios.dev/name`: build that site with base path `/name`, deploy it as its own Vercel project, and add rewrites for `/name`, `/name/` and `/name/:path*` here.
