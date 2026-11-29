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

## Application architecture
- Keep institutional content, verified courses and supplied publications in a browser-safe content module; missing source facts stay absent to prevent fabricated catalog data.
- Use a shared site shell around the root Outlet and a dedicated file route for every public navigation destination, with leaf-specific metadata for independent discovery.
- Contact intake uses a validated public server function and a private service-role-only table; public visitors must never read or modify stored inquiries.
- Keep translation availability explicit in the content configuration and disable unsupported locales until approved translations exist.
- Treat uploaded site screenshots as reference sources, not gallery images; extract relevant article illustrations and use supplied real photographs in the centre gallery to avoid embedding browser chrome.
- Store poster-derived programme topics with their source asset and show advertised past sessions as historical; never transfer a course-specific fee or schedule to other courses.
