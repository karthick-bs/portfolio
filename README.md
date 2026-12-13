# Karthick B Portfolio redesign

This is a Next.js App Router implementation with a separate homepage and dedicated routes for projects, experience, expertise, about and contact.

## Add to your existing project

1. Back up your current `app` and `components` folders.
2. Copy the folders from this package into your Next.js project.
3. Ensure your `jsconfig.json` contains the `@/*` alias pointing to the project root. The standard Next.js alias is:
   ```json
   { "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["./*"] } } }
   ```
4. Run `npm run dev`.

The styling is in `app/globals.css`. This implementation uses CSS for its visual design and does not require extra UI packages. The `@import "tailwindcss"` line can remain if your project already uses Tailwind CSS.

## Before publishing

- Verify dates, company names, project descriptions and skill levels.
- Replace the abstract project visual panels with genuine screenshots you have permission to publish.
- Add verified live demo / repository links where available.
- Add your downloadable resume if desired.
