# Figma Code Connect templates

One `.figma.ts` template per component in the Moon Design System v1 Figma file. These are Code Connect [template files](https://developers.figma.com/docs/code-connect/template-files/), configured by `figma.config.json` at the repo root. Each template maps a Figma component's properties to the React component in `packages/src/components`.

- `// url=` uses the `<MOON_FIGMA>` placeholder, which `figma.config.json` resolves through `documentUrlSubstitutions`. To point every template at another copy of the file, change that one URL.
- Figma properties with no matching React prop are listed in a comment in each template rather than mapped.
- No templates are written for Carousel, which has no Figma component set, or for Combobox, Popover and Search, which have no React component.

From the repo root:

```sh
npm run figma:parse     # check the templates locally
npm run figma:publish   # needs FIGMA_ACCESS_TOKEN
```

Publishing requires the Figma file to be published as a team library on an Organization or Enterprise plan.
