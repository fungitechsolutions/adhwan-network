This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Create a `.env` file (it is ignored by git):

```bash
DATABASE_URL=postgres://postgres:postgres@db.localtest.me:5446/adhwan
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAILS=you@example.com
BETTER_AUTH_SECRET=   # openssl rand -base64 32
ALLOW_SIGN_UP=true    # local only, see below
```

Then start the local database, create the tables and run the site:

```bash
bun install
docker compose up -d --wait
bun run db:migrate
bun dev
```

Sign-up is off unless `ALLOW_SIGN_UP=true`. To add an admin on the live site, add their
address to `ADMIN_EMAILS`, turn sign-up on, let them register, then turn it off again.

`docker compose down` stops the database and keeps its data.

On Vercel, production deploys run `db:migrate` before the build (see `vercel.json`).
Preview deploys don't, so they can't change the live database.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
