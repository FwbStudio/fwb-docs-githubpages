---
title: Starter Pack Server Exports | FWB Studio Docs
description: Server-side exports and events for Starter Pack on FiveM (ESX / QBCore / Qbox) — openMenu, startIntro, packClaimed, vehicleCollected and dailyClaimed.
---

# Server Exports

::: details openMenu
Opens the player menu for a player. Returns `true` when the player is online.

```lua
exports.fwb_starterpack:openMenu(source)
```
:::

::: details startIntro
Starts the intro (city tour + welcome screen) for a player who has not had it yet. Returns `true` when something is shown.

```lua
local started = exports.fwb_starterpack:startIntro(source)
```
:::

---

## Server Events

Listen to these with `AddEventHandler` in your own server script.

::: details fwb_starterpack:packClaimed
A player took their starter pack.

```lua
AddEventHandler('fwb_starterpack:packClaimed', function(data)
    -- data.source, data.charid, data.pack (pack id), data.given (rewards given), data.vehicles
end)
```
:::

::: details fwb_starterpack:vehicleCollected
A player collected their starter vehicle at a pickup person.

```lua
AddEventHandler('fwb_starterpack:vehicleCollected', function(data)
    -- data.source, data.model, data.plate
end)
```
:::

::: details fwb_starterpack:dailyClaimed
A player claimed a daily reward.

```lua
AddEventHandler('fwb_starterpack:dailyClaimed', function(data)
    -- data.source, data.charid, data.day (calendar day), data.given (rewards given)
end)
```
:::
