# ProRail OTL

The app shows how many subtypes each concept in the current ProRail OTL has. It counts direct and indirect subtypes. For example, Overweg has 6.

## Run locally

Use Node.js 24 or 26 and npm.

```sh
npm ci
cp -n .env.example .env.local
```

Add the API key from the assignment to `OTL_API_KEY` in `.env.local`. The API URL is already set in the example file. Keep `.env.local` out of version control.

```sh
npm run dev
```

Open the URL Vite prints. The Vite dev server adds the API key when it forwards requests to ProRail, so the key stays out of the browser. Restart Vite if you change `.env.local`.

## How it works

The REST endpoint gives me the list of concepts. I use one SPARQL query to get the direct subtype relations, so I don't have to make a separate request for every concept.

- `src/api` fetches the data and checks the responses with Zod.
- `src/queries` sets up the two TanStack Query queries.
- `src/domain` counts subtypes by following each concept's children. For each concept, the app counts each subtype once, even if it can be reached in more than one way. The same function can use child and parent pairs from a local file.
- `src/ConceptTable.tsx` shows the names and counts. It matches them by IRI because concept names can repeat.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
npm test
```

The tests check that Overweg has 6 subtypes and that shared subtypes and cycles don't cause double counting. You can run these checks without an API key.
