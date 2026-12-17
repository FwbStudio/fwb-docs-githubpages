---
title: Starter Pack Client Exports | FWB Studio Docs
description: Client-side exports for Starter Pack on FiveM (ESX / QBCore / Qbox) — openMenu, startIntro and playTour.
---

# Client Exports

Call these from any client script. They never block: each one returns at once and does its work in the background.

::: details openMenu
Opens the player menu (Daily rewards, My pack) for this player, for example from a phone app. Returns at once. Does nothing while another Starter Pack screen, the city tour or the pause menu is open.

```lua
exports.fwb_starterpack:openMenu()
```
:::

::: details startIntro
Starts the intro (city tour + welcome screen) for this player if they have not had it yet, for example from a spawn selector when **Settings → General → When new players see the intro** is set to the Starter Pack person. Returns `true` when the request was sent, `false` when another Starter Pack screen or the city tour is open. A player who already had the intro sees nothing.

```lua
local asked = exports.fwb_starterpack:startIntro()
```
:::

::: details playTour
Plays camera stops like the city tour. Returns at once: `true` when the tour starts, `false` when another Starter Pack screen or the tour is already open, or when a stop has no valid camera. When the tour ends, the client event `fwb_starterpack:client:tourDone` fires with `true` when it was watched to the end.

`skip` (default `true`) lets the player skip it with SPACE. Each stop shows camera `a` for `time` seconds; with a camera `b` it glides from `a` to `b`. A camera is a position plus `rx` (pitch) and `rz` (heading).

```lua
local stops = {
    { title = 'Legion Square', text = 'The heart of the city.', icon = 'map', time = 8,
      a = { x = 265.0, y = -1010.0, z = 80.0, rx = -26.0, rz = 43.0, fov = 50.0 },
      b = { x = 140.0, y = -1012.0, z = 72.0, rx = -24.0, rz = -35.0, fov = 50.0 } },
}

if exports.fwb_starterpack:playTour(stops, true) then
    print('tour started')
end

AddEventHandler('fwb_starterpack:client:tourDone', function(watched)
    print('tour ended, watched to the end:', watched)
end)
```
:::
