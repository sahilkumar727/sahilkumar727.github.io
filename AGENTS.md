<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep shared portfolio project data and reusable project artwork outside route files so the home section and gallery stay consistent.
- Keep the deployable site as prerendered static files in `dist/`; preserve TanStack Start for the editor-compatible source app while GitHub Pages serves the static artifact without a server.
