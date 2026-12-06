<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Portfolio copy lives in `src/lib/portfolio-data.ts`; sections in `src/components/portfolio/` only render it. Why: one place to update personal details.
- The site is one page (`src/routes/index.tsx`) with in-page anchors; nav ids come from `navItems`. Why: the scroll-spy nav depends on matching section ids.
- Dark-only theme: tokens are defined once in `:root` of `src/styles.css`, no `.dark` block. Why: the design has a single dark look.
- Contact form inserts into `public.contact_messages` from the browser; the table allows INSERT only (no read policy) and its CHECK limits mirror `src/lib/contact-schema.ts`. Why: no sign-in exists, so messages must never be readable from the site.
- A project link with a `null` URL renders as a non-clickable "coming soon" pill. Why: no broken or invented links.
- Animate with `motion/react` under the page-level `MotionConfig reducedMotion="user"`; CSS animations rely on the reduced-motion block in `src/styles.css`. Why: reduced-motion support is a requirement.
- The profile photo is a real file at `public/profile.jpg`, referenced as `/profile.jpg`, not a CDN asset pointer. Why: the site is also deployed outside Lovable (Vercel via GitHub), where Lovable asset URLs do not resolve.
