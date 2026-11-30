# voxfolio

Make your personal site a small 3D island that people can explore. You paint it in a visual editor, so no 3D modelling is needed.

**[Live demo](https://voxfolio.vercel.app) · [Try the editor](https://voxfolio.vercel.app/editor)**

Welcome to voxfolio~

This is the framework behind [my personal portfolio](https://brian-pz.vercel.app), and I've decided to open-source it.

Full disclosure: although the idea and the system architecture design are mostly done by me, most of the code implementation was by AI.

![voxfolio in action: an island sprouts in, switches to night, swaps to a projects gallery, shows a hover card and opens an article](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/hero.webp)

## See it in action

My portfolio runs on voxfolio: **[brian-pz.vercel.app](https://brian-pz.vercel.app)**

| | |
| --- | --- |
| ![A sakura voxel island with a pink voxel name, icon buttons and a glowing counter](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/portfolio-home.jpg) | ![The same island at night, in a moonlit blue palette](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/portfolio-night.jpg) |
| The home island: voxel title, icon buttons, a Nixie counter, and generated surroundings | Same island, one click on the light/dark switch |
| ![A dusk gallery of voxel sculptures with a hover card over one of them](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/portfolio-gallery.jpg) | ![A project article open in a frosted-glass panel above the island](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/portfolio-article.jpg) |
| A second island with its own dusk mood, plus a hover card | A project opened in the frosted-glass reading panel |

### What you start with

Clone this repo and you get a demo island where every button is named after the feature it shows off:

![The voxfolio demo island: title, image, counter, animated GIF and five labelled buttons](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/demo-island.jpg)

- **ARTICLE PANEL** opens a panel section, a single Markdown (MDX) file (`content/article.mdx`). On a personal site, this is your "About me".
- **LIST PANEL** opens a list section, a folder of MDX files grouped into cards (`content/list/`). On a personal site, these are your projects or posts.
- **HOVER ME** shows a hover card for one list item, and clicking it opens that item directly.
- **NEXT ISLAND** swaps the whole scene to a second island, `dusk`, in place.
- **EXTERNAL LINK** opens a URL in a new tab. It and NEXT ISLAND also show icon images on buttons.
- **IMAGE**, **ANIMATED GIF** and **COUNTER** are standalone elements, and the pink tree in the corner is blocks built upward in the 3D editor.

| | |
| --- | --- |
| ![The dusk demo island: slate ground, lantern pillars and an upright DUSK title](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/demo-dusk.jpg) | ![The map editor: block types, ground painter, 3D preview and element list](https://raw.githubusercontent.com/that1potato/voxfolio/main/docs/screenshots/editor.jpg) |
| The `dusk` island: an atmosphere preset, an upright title, lantern pillars built from blocks, and generated surroundings | The map editor at `/editor` |

## Make your own in 10 minutes (no terminal)

You need a GitHub account and a free Vercel account. Want to try it first? Paint something in the [live demo editor](https://voxfolio.vercel.app/editor).

1. Click **Deploy with Vercel**. Vercel copies voxfolio into a new repo on your GitHub and puts the demo online.

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fthat1potato%2Fvoxfolio&project-name=voxfolio&repository-name=voxfolio)

2. Turn on the editor for your copy. In your Vercel project, open **Settings → Environment Variables**, add `NEXT_PUBLIC_ENABLE_EDITOR` with the value `1`, then redeploy (**Deployments → ⋯ → Redeploy**). Your site now shows an **Open editor** button.
3. Paint your island. Your changes stay in the browser until you export them, and reloading the page throws them away.
4. Click **Export Current** to download your island (`home.json`). If you added or changed block types, also click **Export Block Types** (bottom of the Block Types panel) to download `block-types.json`.
5. Upload the files on GitHub. In your repo, open `data/`, choose **Add file → Upload files**, drop in `block-types.json` if you have one, and commit. Then do the same with `home.json` in `data/terrains/`. Vercel redeploys in about a minute.
6. Change your name and text on GitHub too: open `site.config.ts` or a file in `content/` and click the pencil icon (see [Make it yours](#make-it-yours)).

When you're done, you can delete the environment variable so `/editor` stays off your live site. For bigger changes, like adding islands or generating surroundings, run voxfolio on your computer (see [Quick start](#quick-start)).

**Won't every site look the same?** No. Every island is painted by hand, block by block.

## Features

- **Voxel island homepage.** Terrain, voxel text, button labels, counter digits and generated surroundings are rendered as instanced voxels; image elements are textured planes. The island grows in with a radial reveal when the page loads.
- **Visual map editor** at `/editor`. You can paint the ground, build upward in 3D, place and style elements, and manage block colors. During development, changes save straight to JSON files in `data/`.
- **MDX content in overlays.** Single-page panels and grouped lists (projects, posts and so on) open in an animated "mosaic glass" reading surface, and the camera reframes the island below it.
- **Multiple terrains.** A button can swap the scene to another island in place, with a radial transition and a camera move.
- **Hover cards.** A button can show a card for a list item (category, summary, tech tags) when you hover over it.
- **Light and dark themes** for the whole scene and the reading surface. By default the site matches the visitor's system theme and follows it live if the system switches; visitors can also pick light or dark for the current visit.
- **Atmosphere presets.** A terrain can have its own sky, water and surroundings palette. One preset, "Dusk", is included.
- **Generated surroundings.** One click grows a coastline, beach, hills and trees around your island from a random seed.
- **Nixie counter.** Glowing digits that show a fixed number, or a count loaded from any JSON endpoint you provide.
- **Mixed reality.** On a WebXR headset, a "View in your space" button places the island on a virtual table: passthrough AR where the device supports it, otherwise VR. Content opens in a reading panel inside the scene.
- **Lightweight.** The canvas only re-renders when something changes, voxels are drawn with instanced meshes, and the XR code is split out of the initial bundle (the performance HUD loads only when you ask for it).

## Quick start

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

- http://localhost:3000 is the site.
- http://localhost:3000/editor is the map editor. The site also shows an **Open editor** button while you develop.

Or deploy your own copy straight away (see [Make your own in 10 minutes](#make-your-own-in-10-minutes-no-terminal) for what to do next):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fthat1potato%2Fvoxfolio&project-name=voxfolio&repository-name=voxfolio)

The demo includes two islands, `home` and `dusk`, plus sample content for one panel section and one list section (see [What you start with](#what-you-start-with)).

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, and `npm run dev:https` (see [Mixed reality](#mixed-reality)).

## Make it yours

### 1. Name and sections: `site.config.ts`

```ts
export const site = {
  name: "Voxfolio",        // page <title> and PWA manifest name
  description: "…",        // meta description and manifest description
  credit: true,            // small "made with voxfolio" link in the corner; false hides it
};

export const sections: Section[] = [
  { id: "article", label: "ARTICLE PANEL", kind: "panel" },
  { id: "list",    label: "LIST PANEL",    kind: "list"  },
];
```

For a portfolio you'd probably rename these to something like `{ id: "about", label: "ABOUT", kind: "panel" }` and `{ id: "projects", label: "PROJECTS", kind: "list" }`. Rename the content file and folder to match, and update the buttons in `/editor`.

- A section's `id` is also the name of its content file or folder, and it's what a button's content action points to. `label` is the header of a list overlay.
- The large 3D title on the island is not `site.name`. It's a `title` element on the terrain, which you edit in `/editor`.
- The `palette` export at the bottom of the file holds the shared UI colors. Tailwind and the default 3D text and button colors read it, so keep the export when you edit it.

### 2. Content: `content/`

| Section kind | Files | Shown as |
| --- | --- | --- |
| `panel` | `content/<id>.mdx` | A single article |
| `list` | `content/<id>/*.mdx` | Cards grouped by category. Clicking a card opens the item, and Back returns to the list |

A panel reads one frontmatter field, `title`. If it's missing, the section label is used.

List items can use any of these frontmatter fields, all optional:

```yaml
---
title: Sample Item                             # defaults to the file name
date: "2025-06-01"                             # YYYY-MM-DD; lists sort newest first
summary: One line about it.                    # card text, article lede, hover card
category: Demo                                 # group heading and eyebrow; items without one go under "Other", listed last
tech: ["TypeScript", "React"]                  # tag pills in the article header and hover card
repo: https://github.com/your-name/sample-item   # button in the article header
demo: https://example.com                      # button in the article header
---
```

An item's slug is its file name without `.mdx`.

Missing content doesn't break the site. A panel with no file shows a hint to add `/content/<id>.mdx`, and an empty list shows a hint to add files to its folder.

MDX is Markdown with GFM (tables, task lists, strikethrough, autolinks). You can use these three components without importing them:

| Component | Props |
| --- | --- |
| `<Figure>` | `src` (required), `alt`, `caption`, `width` (a CSS max width, e.g. `"420px"` or `"60%"`) |
| `<YouTube>` | `id` (required; the part after `v=`), `title` |
| `<Video>` | `src` (required), `poster` |

```mdx
<Figure src="/samples/voxel-cube.png" alt="A voxel island" caption="Images live in public/." width="420px" />

<YouTube id="VIDEO_ID" title="Project demo" />

<Video src="/clips/demo.mp4" poster="/clips/demo.jpg" />
```

- Put images and videos in `public/` and reference them with root-relative paths.
- Links that start with `http` open in a new tab. Other links go through Next.js `<Link>`. voxfolio has no page per content item, so don't link to routes like `/projects/…`.
- Write component attributes as double-quoted strings (`width="420px"`, not `width={420}`) so the XR reading panel can read them too.

The demo content is safe to delete or replace: `content/article.mdx`, `content/list/*.mdx`, and the images, GIF and icons in `public/samples/`. The demo islands are `data/terrains/home.json` and `data/terrains/dusk.json` (plus `data/generated-surroundings/dusk.json`).

**To add a section:**

1. Add an entry to `sections`.
2. Create `content/<id>.mdx` (for a panel) or the folder `content/<id>/` (for a list).
3. In `/editor`, add a button (or select an existing one) and set its action to that content section.

### 3. The island: `/editor`

Run `npm run dev` and open http://localhost:3000/editor, or click **Open editor** on the site. Paint the ground, build upward in 3D, place titles, captions, buttons, images and counters, and choose what each button does. Edits stay in your browser until you click **Save Changes** (Ctrl/Cmd+S), which writes the JSON files in `data/`.

The [editor guide](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#the-editor) explains every control, and [Terrain files](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#terrain-files) covers the JSON format if you'd rather edit islands by hand.

## More docs

The [reference](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md) covers the rest:

- [The editor](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#the-editor): every toolbar button, the ground painter, 3D building, elements, buttons, images and block types
- [Mixed reality](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#mixed-reality): testing on a computer or headset, the in-scene reading panel and its limits
- [Project structure](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#project-structure): what lives where in the repo
- [Terrain files](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#terrain-files): the JSON format, if you'd rather edit islands by hand
- [Counter element](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#counter-element): digits, a fixed value, or a count loaded from an endpoint
- [Atmospheres](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#atmospheres): per-island sky, water and surroundings palettes, and adding your own
- [Generated surroundings](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#generated-surroundings): what Gen Surroundings writes and when to regenerate
- [Theme](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#theme): which file controls which colors
- [Performance notes](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#performance-notes): instancing, on-demand rendering and the perf HUD

## Mixed reality

On a WebXR headset, a **View in your space** button places the island on a virtual table: passthrough AR where the device supports it (Meta Quest), otherwise VR (for example Safari on Apple Vision Pro). Buttons respond to controller rays and hands, and content opens in a reading panel inside the scene. Desktop visitors never see the button, and the XR code stays out of the initial bundle.

To try it on your computer, install the Immersive Web Emulator browser extension. On a headset, WebXR needs HTTPS: run `npm run dev:https` or open your deployed site. [Mixed reality details](https://github.com/that1potato/voxfolio/blob/main/docs/reference.md#mixed-reality) covers testing, the reading panel and its limitations.

## The editor in production

`/editor` returns 404 in production builds. To serve it anyway, set `NEXT_PUBLIC_ENABLE_EDITOR=1` before you run `npm run build`; the value is baked in at build time. See `.env.local.example`.

Even then, every write (saving, generating surroundings, uploading images, deleting a saved terrain) only works under `npm run dev`. The API routes refuse writes in production and the matching buttons are disabled. So a production editor is only good for looking around, making edits that stay in the browser, and exporting them (**Export Current** and **Export Block Types**). The editor shows a short notice saying so, and the home screen shows an **Open editor** button. [Make your own in 10 minutes](#make-your-own-in-10-minutes-no-terminal) explains how to publish the exported files without a terminal.

## Deploy

voxfolio is a standard Next.js 15 app with no required environment variables or external services.

- Deploy it to Vercel (import the repository and keep the defaults), or to any Node host with `npm run build && npm start`.
- The island and content are files. The server reads `data/` and `content/` when it renders pages, and nothing is written in production. To publish a change, edit locally with `npm run dev`, commit, and redeploy.
- The production editor reads `data/` and `content/` on every request. Next.js bundles both with `/editor`, so it works on serverless hosts like Vercel.
- Vercel Web Analytics is built in (`<Analytics />` in `app/layout.tsx`). It starts counting visits once you turn on Web Analytics in your Vercel project's Analytics tab. On other hosts, or if you don't want it, delete that line.
- The small "made with voxfolio" link in the corner is on by default. Set `credit: false` in `site.config.ts` to hide it.

## Credits and licensing

- **Code:** MIT. See [`LICENSE`](./LICENSE).
- **Demo images:** the pixel art in `public/samples/` (postcard, spinning-cube GIF, icons, voxel cube) was made for this repo. Use it however you like.
- **XR font atlases:** the MSDF atlases in `public/fonts/msdf/` are made from Fira Sans, Fira Code and Fraunces, which are licensed under the SIL Open Font License 1.1. The copyright notices and license text are in [`public/fonts/msdf/OFL.txt`](./public/fonts/msdf/OFL.txt).
- **Web fonts:** Press Start 2P, VT323, Inter, Fira Sans, Fira Code and Fraunces are self-hosted in [`app/fonts/`](./app/fonts) (Latin subsets), so builds don't download anything. They're also under the SIL OFL; each font's license is in [`app/fonts/licenses/`](./app/fonts/licenses).
- **Built with:** [Next.js](https://nextjs.org), [React Three Fiber](https://r3f.docs.pmnd.rs), [drei](https://github.com/pmndrs/drei), [@react-three/xr](https://github.com/pmndrs/xr), [@react-three/uikit](https://github.com/pmndrs/uikit), [Three.js](https://threejs.org), [Tailwind CSS](https://tailwindcss.com), [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote), [zustand](https://github.com/pmndrs/zustand), [gifuct-js](https://github.com/matt-way/gifuct-js) and [r3f-perf](https://github.com/utsuboco/r3f-perf).
