# Karthick Visual Profile

This repository publishes one coherent visual profile: `karthick.md`. The file
describes the color, spacing, radius, typography and animation tokens used by
the Karthick template components.

## Synchronization

After changing tokens, run:

```bash
npm run design:sync
npm run design:lint
```

The script synchronizes the profile to `src/styles/themes.css`,
`src/styles/tailwind-theme.css` and `tailwind.tokens.js`. Generated files remain
in the repository so builds are reproducible after cloning.

Karthick is the only profile supported by the site and the internal Studio. New
visual directions should be developed in a separate repository or as a new
template, rather than as a hidden switch in this product.
