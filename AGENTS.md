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

- Keep long-form supplied article copy in a dedicated Markdown content file and render it through the article page, so editorial wording stays separate from presentation.
- Keep the BAC article's dedicated palette in semantic global tokens and scope its use to that route; import local photography through Vite so GitHub Pages receives bundled image paths.
- When changing a public route, keep its previous path as a router redirect so existing links continue to work.
