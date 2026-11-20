# Kudos

A small site where members of the Code & Coffee meetup post their wins.

Every page is built. The posts on them are sample data until you connect Kudos
to your own Postgres database and write its queries in SQL.

## Run it

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Where you work

- `lib/data.ts`: the three functions every page gets its posts from. This is
  the only file you change.
- `.env.local`: you make this file, with one line, `DATABASE_URL=` followed by
  your connection string. Git ignores it, so it never reaches GitHub.

`lib/db.ts` gives you `sql`, which sends a query to your database. The badge at
the bottom of every page says whether Kudos can reach it.
