## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Portfolio development guidance

These project-specific practices are adapted from the [Awesome Copilot Astro instructions](https://github.com/github/awesome-copilot/blob/main/instructions/astro.instructions.md) and [accessibility instructions](https://github.com/github/awesome-copilot/blob/main/instructions/a11y.instructions.md). Consult those sources when more detail is needed.

### Astro and content

- Keep pages server-rendered/static by default. Prefer `.astro` components and add client-side JavaScript or hydrated framework components only for interactions that need them.
- Use typed Astro content collections for portfolio projects. Keep schemas aligned with frontmatter and render collection entries through Astro's content APIs.
- Define component props with TypeScript types, use semantic and valid HTML, and keep components focused.
- Optimize project imagery with Astro's asset tools where appropriate, provide useful alternative text, and avoid shipping unnecessarily large assets.
- Give each page a descriptive title and meta description. Use a logical heading hierarchy and semantic landmarks.
- Preserve the site's Spanish language metadata and ensure any content in another language is marked appropriately.

### Accessibility and responsive UI

- Target WCAG 2.2 AA fundamentals: keyboard-operable controls, visible focus, sufficient text and control contrast, meaningful link names, and layouts that reflow on narrow screens.
- Prefer native HTML controls and semantics over custom ARIA roles. Give every interactive control an accessible name and state.
- Use one clear page-level heading, maintain heading order, and include a way to bypass repeated navigation when the page structure warrants it.
- Do not communicate information by color alone; respect reduced-motion preferences for non-essential animation.

### Validation

- After changing routes, content schemas, or configuration, run the production build to catch content and static-path issues.
- For visual or interaction changes, verify the affected page at desktop and mobile widths and test keyboard navigation where relevant.
