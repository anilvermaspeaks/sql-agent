This is a [Next.js](https://nextjs.org) project with a Drizzle ORM database and an AI sales assistant.

## Getting Started

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root with the following variables:

```env
# OpenAI API key used by the chat route
OPENAI_API_KEY=sk-your-openai-api-key

# Turso/libSQL database URL
TURSO_DATABASE_URL=libsql://your-database.turso.io

# Turso authentication token
TURSO_AUTH_TOKEN=your-turso-auth-token
```

For local development, these dummy values can be used:

```env
OPENAI_API_KEY=sk-dummy
TURSO_DATABASE_URL=file:./local.db
TURSO_AUTH_TOKEN=dummy
```

Replace the dummy values with real credentials before using the OpenAI chat or a remote Turso database.

Apply the existing migrations:

```bash
npm run db:migrate
```

Seed the database with dummy products and sales:

```bash
npx --yes tsx --env-file=.env.local db/db.seed.ts
```

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
