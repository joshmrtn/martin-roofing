## Project Context

This is a demo site for a fictional business, built with a Next.js static export
and hosted on Cloudflare Workers. Static export means we don't use anything that
needs a server, such as dynamic route handlers.

## Use `pnpm` Only

Never use `yarn` or `npm`.

## Checks Must Pass

Run `pnpm check` to check for issues before proposing changes.

Test UI using `pnpm test:browser` before offering to merge. It tests the last
build, so run `pnpm check` first.

## Code Conventions

- All application code lives under `app/`, imported with the `@/` alias.
- Strict TypeScript. No `any` or `@ts-ignore` without a stated reason. Use `zod`
  where outside data comes in.
- Images go through the optimized image wrapper (`app/ui/optimized-image.tsx`),
  never `next/image` directly. Import images statically and pass to the wrapper.
- Use `clsx` for conditional class names.
- A component defines its own look, with optional variants. Its `className` prop
  is only for layout (size, spacing, position).
- Colors come from semantic tokens. No raw color values, and no Tailwind palette
  classes such as `blue-600`.
- UI text uses title case for headings and buttons; sentence case elsewhere.

## Refer to Up-to-Date Next Documentation

This version of Next is newer than your training data. Refer to
`node_modules/next/dist/docs` for the latest documentation, including
deprecation notices.

## Workflow

- Never commit or push without the repo owner's review.
- Conventional commit messages, with subjects of 50 characters or fewer.
- One branch per change.
- Don't add or change dependencies without asking first.
