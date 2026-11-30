---
title: Brownies Client Editable Files | FWB Studio Docs
description: Brownies open client files — TV sound bridge (built-in, xSound, mx-surround, high_3dsounds, qs-3dsound, Sounity), your MLO's prop models, zone engine, progress bar and notify bridges.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Brownies — Editable Files (Client)

| File | What it is for |
| :--- | :--- |
| `fwb_brownies/bridge/tv_sound/client.lua` | Where the TV sound comes from |
| `fwb_brownies/bridge/business_setup/mlo_models.lua` | Your MLO's own props, found first by the setup tool |
| `fwb_brownies/bridge/zone_engine/<ox_lib, polyzone>/client.lua` | The zone engine that knows when a player is inside |
| `bridge/progressbar/<builtin, ox_lib>/client.lua` | Progress bars (both resources) |
| `bridge/notify/<name>/client.lua` | Notifications (both resources) |
| `bridge/inventory/<name>/client.lua` | Inventory, client side (both resources) |
| `bridge/frameworks/<esx, qbcore, qbox>/client.lua` | The framework code (both resources) |

Restart the resource after you edit a file.

---

## TV sound bridge — `bridge/tv_sound/client.lua`

By default the TVs need **nothing else**: the TV's own hidden browser plays the picture and the sound, and the volume fades with the distance (`builtin`).

To send the sound through a 3D sound resource you already run, switch the `MODE` line at the top:

```lua
-- local MODE = 'builtin'
local MODE = 'xsound'
```

| Mode | Resource |
| :--- | :--- |
| `builtin` | None (default) |
| `xsound` | xSound (free) |
| `mx-surround` | Surround by MOXHA (paid) |
| `high_3dsounds` | 3D Sounds by High (paid) |
| `qs-3dsound` | 3D Sound by Quasar (paid) |
| `sounity` | Sounity (free) |

* The picture still comes from the built-in browser (muted then).
* If the chosen resource is not started, or it can't play a link (for example a YouTube link), the built-in sound plays instead.

**Add another sound resource:** copy an adapter (`adapters['xsound']` is the simplest), set `resource` to its folder name, and fill in its three functions with that resource's exports:

| Function | When |
| :--- | :--- |
| `Play(id, url, coords, elapsedSeconds, volume, range)` | Start the sound. Return `true` when it plays, `false` to use the built-in sound. `volume` is 0–100. |
| `Volume(id, volume)` | The volume slider on the TV moved |
| `Stop(id)` | The TV stopped, another link started, or the player left |

Then set `local MODE = 'my_sound'`. Every call is wrapped in `pcall`: a wrong export name only falls back to the built-in sound and prints one warning in F8.

---

## Your MLO's props — `bridge/business_setup/mlo_models.lua`

When a spot is added by picking a prop that is already in the map, the setup tool picks the models listed here first. It finds your MLO's own pole, TV, table or plant even when the aim is a little off.

1. Find the prop's model name (CodeWalker, or the MLO's `.ytyp` / stream files).
2. Add it to the list of that spot type:

```lua
FSBrowniesMloModels = {
    entertainment = { 'my_mlo_pole' },                          -- dance poles
    tvs = { { model = 'my_mlo_tv', target = 'tvscreen' } },     -- TVs need their screen name
    plants = {}, hookahTables = {}, labCrafting = {},
    shop = {}, register = {}, duty = {}, boss = {}, staff = {},
    stash = {}, supplies = {},
}
```

3. Restart the resource.

TVs need the name of their screen (render target) too. Most TVs use `tvscreen`; ask the MLO maker if yours is different. A TV model without a known screen can't show video.

---

## Zone engine — `bridge/zone_engine/`

The business zone needs `ox_lib` or `PolyZone`. **Auto** picks `ox_lib` first, then `PolyZone`. Pick one on the **Bridges** page (restart needed).

---

## Progress bar — `bridge/progressbar/`

The built-in progress bar is the default. `ox_lib` can be picked on the **Bridges** page / **Bridge** tab; ox_lib only has to run when you pick it.

**Add another:** copy the `builtin` folder, rename it, change `FSBridge.Progressbars.<name>` (`label`, `resource`, `detect()`) and write its `start(opts)`. The manifest loads every folder by itself.
