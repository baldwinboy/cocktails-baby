# Cocktails, Baby!

Discover cocktails using this bog-standard modern spreadsheet glorification of coktail recipes!

## Run and start

Install bun (or any Node package manager of your choosing) and in any shell where this repository is downloaded and your current directory, run your package manager's install and dev commands.

- Bun: `bun install; bun run dev;`
- Yarn: `yarn; yarn dev;`
- NPM: `npm install; npm run dev;`

If your port is open, the application will be available on http://localhost:5173/

## Configuring OpenAPI generator

RTK Query's OpenAPI codegen depends on a project not having `"type": "module"` declared, while the rest of the project depends heavily on this declaration. It is advisable to remove this line after making changes too the local schema, run `npx @rtk-query/codegen-openapi openapi-config.ts` and then re-add the line.
