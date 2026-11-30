# Fonts

The site's six web fonts, self-hosted so that builds never download anything from Google Fonts. `app/layout.tsx` loads them with `next/font/local`.

| File | Font | Weights |
| --- | --- | --- |
| `press-start-2p-latin-400.woff2` | Press Start 2P | 400 |
| `vt323-latin-400.woff2` | VT323 | 400 |
| `inter-latin-var.woff2` | Inter (variable) | declared as 400, 600, 700 |
| `fira-sans-latin-{400,500,600,700}.woff2` | Fira Sans | 400, 500, 600, 700 |
| `fira-code-latin-var.woff2` | Fira Code (variable) | declared as 400, 500, 600, 700 |
| `fraunces-latin-var.woff2` | Fraunces (variable, with the optical-size axis) | 100–900 |

These are the Latin subsets Google Fonts serves: basic Latin plus Latin-1, which covers English and most Western European languages, and common punctuation. Characters outside that range fall back to system fonts. To support another script, add that subset's `.woff2` and load it in `app/layout.tsx`.

**Why not `next/font/google`?** Google Fonts sometimes returns a font file URL without an extension, and Next.js 15.5 crashes on it at build time ([vercel/next.js#100158](https://github.com/vercel/next.js/pull/100158), fixed only in Next.js 16). Self-hosting avoids the download entirely.

## Licenses

All six fonts are under the SIL Open Font License 1.1. Each font's license, with its copyright notice, is in [`licenses/`](licenses):

- Press Start 2P: Copyright 2012 The Press Start 2P Project Authors
- VT323: Copyright 2011, The VT323 Project Authors
- Inter: Copyright 2020 The Inter Project Authors
- Fira Sans: Copyright (c) 2012-2015, The Mozilla Foundation and Telefonica S.A.
- Fira Code: Copyright 2014-2020 The Fira Code Project Authors
- Fraunces: Copyright 2018 The Fraunces Project Authors
