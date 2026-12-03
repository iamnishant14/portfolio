# Room frames

Blender room to scroll-scrubbed WebP frames in `public/room`.

## Install

- `brew install --cask blender` (Blender 4.2 or newer).
- If `blender` is not on PATH, use `/Applications/Blender.app/Contents/MacOS/Blender`.
- Node deps are already in `package.json`. Python tests use `python3` only.

## Scene contract

Nishant builds the room by hand in `blender/room.blend` (gitignored). `render.py` checks:

- One camera object named `RoomCam`, animated freely. Its sensor fit is AUTO or HORIZONTAL.
- Five timeline markers named `couch`, `tv`, `monitor`, `whiteboard`, `door`, each exactly once, in that frame order.
- Five mesh planes `quad.couch`, `quad.tv`, `quad.monitor`, `quad.whiteboard`, `quad.door`, each with exactly 4 vertices, lying on the surface where the overlay sits.
- Scene frame range is exactly 97 frames (`frame_end - frame_start + 1 == 97`).
- Frame index = Blender frame - `frame_start`.

## Commands

Build the fixture room (`blender/fixture.blend`):

```
blender -b -P scripts/room/fixture.py
```

Build the dressed night room (simple modern props, warm lamps, a window on a city at night, rendered with Cycles) into `blender/room.blend`. A re-run replaces hand edits, so it first copies an existing `room.blend` to `room.before-dress-<timestamp>.blend`:

```
blender -b -P scripts/room/dress.py
```

Cycles on the CPU takes about a minute a frame. To render on an Apple GPU (about 15 s a frame) without changing your Blender preferences, enable Metal for that run only:

```
blender -b blender/room.blend --python-expr "import bpy;p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.get_devices();[setattr(d,'use',True) for d in p.devices]" -P scripts/room/render.py -- --force
```

Render both orientations and write `stations.json` into `blender/renders/<name>/`:

```
blender -b blender/room.blend -P scripts/room/render.py -- [--force]
```

Encode renders to `public/room` (WebP frames and `manifest.json`). `--debug` writes only the 5 station frames with dashed quad outlines to `blender/debug/` and leaves `public/room` alone:

```
npm run frames:encode -- [--from blender/renders/fixture] [--debug]
```

Restore numbered placeholder frames:

```
npm run frames:placeholder
```

Tests: `npm run test:py`.

## Export the live room

Bake the room to one unlit GLB for the live 3D view. Never saves the .blend.

```
blender -b blender/room.blend -P scripts/room/export.py -- --size 256
npm run room:glb
```

- Needs `toktx` for texture compression: install the KTX-Software .pkg from github.com/KhronosGroup/KTX-Software/releases (Homebrew has no `ktx` formula).
- `export.py` runs the same scene-contract checks as `render.py`, then for each visible non-`quad.*` mesh adds UV map `Lightmap`, first flips flat meshes that face out of the room (dress.py walls and poster face outward; a bake looks along the normal), bakes Cycles COMBINED into a `--size` square image (default 1024; the shipped room uses 256: 216 meshes at 1024 bake too slowly and overshoot the 8 MB budget) and swaps the material for a Background shader on that image. The glTF exporter writes it as `KHR_materials_unlit`. Writes `public/room/room.raw.glb` (gitignored).
- `room:glb` runs `gltf-transform etc1s` then `meshopt`, deletes the raw file, writes `public/room/room.glb`.
- Cap: `room.glb` must be 8 MB or less. Over it, the script exits 1 with `room.glb: <size> MB is over the 8 MB cap`.
- Extras contract: each `quad.*` node carries `extras.corners`, 4 world-space points `[x, y, z]` in glTF axes (Y up, the same space as the exported nodes), ordered TL, TR, BR, BL as the camera sees them at that station's marker frame (landscape). The `quad.*` nodes are hidden from render but stay in the GLB. `RoomCam` exports with one animation.

## Resume and `--force`

`render.py` skips frames whose PNG already exists. After a crash, run the same command again: it continues where it stopped. Add `-- --force` to re-render every frame. Delete a bad PNG to redo just that frame. If Blender crashed mid-frame, rerun with `-- --force`: a half-written PNG would otherwise be kept.

After you change the camera, a marker or a `quad.*` plane, the station quads no longer match the old frames. `render.py` then stops with `render: stations changed since the last render; rerun with -- --force`, so old frames never ship with new overlay positions.

A quad that sits behind the camera at its station frame fails with `render: <id> <orientation> quad is behind the camera`. Move the marker to a frame where the camera faces the plane.

## Credits

Edit `scripts/room/credits.json`, an array of entries. CC-BY assets need an entry (with `author`). CC0 entries are optional. `encode.mjs` exits 1 on an incomplete entry, for example `credits.json entry 0 is missing author`.

## Art checklist

- Each station frame shows its object: couch with a generic controller, TV, desk monitor, whiteboard, door with badminton racket.
- Each `quad.*` plane covers the overlay surface.
- Night scene with a warm lamp as key light, plus screen glow.
- No console maker branding, and no real TV show's look, logo or theme.
- No phone number, résumé PDF or other personal data readable on any prop, screen or paper.
- Assets only from Poly Haven or ambientCG (CC0), or Sketchfab CC-BY added to `credits.json`.

## Release checklist

Gated on Nishant's finished `blender/room.blend` and his go.

1. `render.py` on `blender/room.blend`. Fix contract errors with Nishant (he edits the .blend).
2. `npm run frames:encode -- --debug`. Show Nishant the station debug frames.
3. `credits.json` entry for every CC-BY asset.
4. `npm run frames:encode`.
5. Nishant visual sign-off and art checklist. Stop for his written OK.
6. `npm test && npm run test:py && npm run build && npm run e2e`.
7. `npm run preview`, then `npx lighthouse http://localhost:3000 --only-categories=performance --form-factor=mobile --screenEmulation.mobile --output=json --output-path=blender/lighthouse.json`. Score 85 or more. Record performance, bytes before interaction, FCP, LCP, TBT, CLS. Below 85: stop and report, do not lower caps.
8. `docs/redesign/room-plan.md` line 47 measured line.
9. `DESIGN.md` line 88: swap the placeholder sentence for "Frames come from `scripts/room` (README there); `npm run frames:placeholder` restores numbered placeholders for work without renders."
10. One commit for frames and docs.
11. Ask Nishant before pushing, updating PR 23, or sharing a Vercel link.
12. Never merge to main.

## Broken fixture copy

Makes a copy with `quad.tv` deleted and marker `door` renamed to `exit`, for testing the contract errors:

```
blender -b blender/fixture.blend --python-expr "import bpy; bpy.data.objects.remove(bpy.data.objects['quad.tv']); bpy.context.scene.timeline_markers['door'].name='exit'; bpy.ops.wm.save_as_mainfile(filepath='blender/broken.blend')"
```
