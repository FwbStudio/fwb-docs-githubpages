---
title: Starter Pack Client Exports | FWB Studio Docs
description: Client-side exports for Starter Pack on FiveM (ESX / QBCore / Qbox) — openMenu, startIntro and playTour.
---

# Client Exports

Call these from any client script.

::: details openMenu
Opens the player menu (Daily rewards, My pack) for this player, for example from a phone app. Does nothing while another Starter Pack screen, the city tour or the pause menu is open.

```lua
exports.fwb_starterpack:openMenu()
```
:::

::: details startIntro
Starts the intro (city tour + welcome screen) for this player if they have not had it yet, for example from a spawn selector when **Settings → General → When new players see the intro** is set to the Starter Pack person. Returns `true` when it starts.

```lua
local started = exports.fwb_starterpack:startIntro()
```
:::

::: details playTour
Plays camera stops like the city tour. Blocks until it ends; returns `true` when it was watched to the end.

`stops` uses the same shape as the city tour stops; `skip` (default `true`) lets the player skip it.

```lua
local watched = exports.fwb_starterpack:playTour(stops, true)
```
:::
