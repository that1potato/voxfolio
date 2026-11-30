# voxfolio reference

The details that don't fit in the [README](https://github.com/that1potato/voxfolio#readme). Start there if you're new.

## Terrain files

The editor writes plain JSON, so you can also edit the files by hand.

- **`data/terrains/index.json`**: `{ "version": 2, "rootTerrainId": "home", "terrainIds": ["home", "dusk"] }`. The root terrain loads first. Every id in `terrainIds` needs a matching `data/terrains/<id>.json`.
- **A terrain file** has these fields:
  - `id`: must match the file name. Use lowercase letters, digits and single hyphens, and don't use `index`.
  - `label`
  - `atmosphere` (optional)
  - `grid`
  - `elements`
- **`grid`**:
  - `width` and `depth`: whole numbers from 1 to 200.
  - `originX` and `originZ`: where the grid starts in the world.
  - `layers`: each layer has a unique whole-number `y`, which can be negative, for example a dirt base below the waterline. It also has `masks`, with one entry per block type. Each mask is `depth` strings of `width` characters, each `0` or `1`, and cell `(i, j)` of layer `y` is the block at world position `(originX + i, y, originZ + j)`. Row 0 is north.
  - Masks in the same layer can't overlap, and each mask needs at least one `1`.
- **Elements**:
  - Every element needs a unique `id`, a `type` (`title`, `caption`, `button`, `image` or `counter`), a `position` `[x, y, z]` and an `orientation` (`"ground"` or `"upright"`).
  - `rotationY` is in radians. The editor shows it in degrees.
  - World axes: +X is east, +Z is south (toward the camera), and +Y is up.
- **Buttons**:
  - Use at most one of `targetTerrainId`, `contentSectionId` and `href`. `contentItemSlug` only works together with `contentSectionId`.
  - `href` must start with `https:` or `mailto:`.
  - Image sources must be root-relative or `https:`.
- **Validation** doesn't check that `targetTerrainId`, `contentSectionId` or `hoverCardItem` point to something that exists. Keep those in sync yourself.

If a file breaks these rules, the page fails to load with an error that describes the problem. Saving from the editor checks the whole map first.

## Counter element

A counter shows a number as glowing, zero-padded digits. Add one in `/editor` with **+ Counter**, then set:

- **Digits**: 1–12. Default 6. If the number is longer, only its last digits are shown.
- **Value**: a fixed whole number, 0 or more. Default 0.
- **Endpoint** (optional): a root-relative path or an `https:` URL that returns JSON `{ "count": number }`.

The endpoint is fetched once per page load; counters that use the same URL share one request. If the response arrives, its count replaces **Value**. If the request fails, the counter keeps showing **Value**. The editor preview fetches it too. An endpoint on another domain needs to send CORS headers.

voxfolio doesn't include a counter backend. Here is an example of one you could add yourself. It isn't part of the template:

```ts
// app/api/count/route.ts (an example you'd write yourself)
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Stand-in store: this number resets whenever the server restarts and isn't
// shared between serverless instances. Swap in a KV store, a database row,
// or a call to another API.
let count = 0;

export async function GET() {
  count += 1; // the counter fetches once per page load, so this counts page loads
  return NextResponse.json({ count });
}
```

Then set the counter's **Endpoint** to `/api/count`.

## Atmospheres

An atmosphere preset gives a terrain its own mood in both light and dark mode. It replaces:

- the sky gradient behind the scene
- the water colors
- the palette of generated surroundings

Terrains without an atmosphere use the default light and dark look.

To use a preset, pick it from the **Atmosphere** menu in the editor toolbar, or add `"atmosphere": "dusk"` to the terrain's JSON. The sky and water update right away. The surroundings palette only applies the next time you click **Gen Surroundings**, because the colors are stored in the generated file.

To add a preset, add an entry to `atmospheres` in `atmosphere.config.ts`. It then appears in the editor menu:

```ts
export const atmospheres: Record<string, AtmospherePreset> = {
  dusk: { /* included */ },
  dawn: {
    label: "Dawn",
    sky:   { skyTop: "#8fb3d9", skyMid: "#f2c6b4", skyBottom: "#f7dcb4" },
    water: { base: "#7fa6c4", foam: "#fff4e6", horizon: "#f7dcb4" }, // horizon = skyBottom
    // Optional. Partial overrides of the surroundings palette.
    surroundings: {
      grass: { light: "#9cc08a", dark: "#9cc08a" },
    },
  },
};
```

- Keep `water.horizon` equal to `sky.skyBottom` so distant water blends into the sky.
- Preset ids use lowercase letters, digits and hyphens.
- If a terrain names an id that isn't in the config, it falls back to the default look.
- The surroundings palette keys are `grass-edge`, `grass-mid`, `grass`, `cliff`, `rock`, `sand`, `seabed`, `trunk`, `leaf`, `blossom`, `blossom-light` and `flower`.

## Generated surroundings

**Gen Surroundings** in the editor builds a decorative ring around the current terrain: a coastline, beach, sloping seabed, rolling hills with cliffs, and trees, rocks and flowers. Each click uses a new random seed.

- The result is written straight to `data/generated-surroundings/<id>.json`. This happens outside the Save/Revert flow.
- The output fits the terrain's current size. If you change the island's footprint, generate again.
- Surroundings are optional. Without them the island sits on open water.
- The default colors live in `lib/surroundings/generate.ts`. An atmosphere's `surroundings` palette overrides them.

## Theme

| File | Controls |
| --- | --- |
| `theme.config.ts` | `defaultPreference`: what the theme switcher starts on (`"system"`, `"light"` or `"dark"`). `"system"` follows the visitor's OS theme, including live changes. The switcher lets a visitor pick light, dark or system for the current visit; the choice isn't saved. `activeMode` (`"light"` or `"dark"`) is the mode rendered on the server, used where the OS theme can't be read, and the editor preview's starting mode. |
| `article.config.ts` | The reading surface: fonts, corner radius, max width, mosaic-glass block size, motion, typography, and light/dark colors and glass effects. These become CSS variables that `app/article.css` uses. |
| `components/map/voxel-backdrop.config.ts` | The default sky gradient for each mode, drawn with CSS behind the canvas. |
| `components/map/water.config.ts` | The default water base, foam and horizon colors for each mode. Keep `horizon` equal to the sky's `skyBottom`. |
| `components/map/scene-lighting.config.ts` | Ambient, hemisphere, sun and rim lights, and exposure, for each mode. |
| `data/block-types.json` | Light and dark color for each block type. Edit them in `/editor`. |
| `lib/map-element-appearance.ts` | Default colors for text, buttons and counters. Individual elements can override them in `/editor`. |
| `components/map/text/typography.ts` | Voxel text sizes for titles, button labels, captions and counter digits. |
| `site.config.ts` `palette` | UI colors for the editor and Tailwind, plus the default cream color of voxel text. |

## Performance notes

- **Instancing.** Terrain, voxel text and surroundings each render through `InstancedVoxels`, which draws one `InstancedMesh` per batch. If you add something with many cubes, batch it the same way instead of creating one mesh per cube.
- **On-demand rendering.** The canvas uses `frameloop="demand"`, so it only re-renders when something calls `invalidate()` (from `useThree`). Anything you add that changes the scene has to call `invalidate()`, every frame until it settles if it animates. Otherwise the change won't appear.
- **Perf HUD.** Add `?perf` to any URL, or set `NEXT_PUBLIC_PERF=1`, to show an r3f-perf overlay with draw calls, triangles and fps. It's loaded dynamically.
- **Bundle treemap.** Run `ANALYZE=1 npm run build`.
- **Code splitting.** The XR session layer and XR store load in async chunks outside the initial bundle (fetched after the page renders). The XR reading panel and grab handles load only inside a session, and the perf HUD only with `?perf`.
