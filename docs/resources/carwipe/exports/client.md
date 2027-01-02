---
title: Carwipe Client Exports & Events | FWB Studio Docs
description: Client exports and events of Carwipe (fwb_carwipe) for FiveM.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Client Exports

The server checks both. They have no return value.

::: details WipeCars
Starts a wipe, when this player may use the wipe command.

```lua
exports.fwb_carwipe:WipeCars(true) -- true: with the countdown, false: at once
```
:::

::: details whitelistvehicle
Protects a vehicle by its plate. The vehicle has to be within 60 m of the player, and each player can protect up to 10 plates this way. Use the [server export](./server) for any plate.

```lua
exports.fwb_carwipe:whitelistvehicle('ABC 123', true) -- true: only for the next wipe
```
:::

---

## Client Events

| Event | Data |
| :--- | :--- |
| `fwb_carwipe:client:countdown` | `seconds` |
| `fwb_carwipe:client:stopped` | None |
| `fwb_carwipe:client:started` | None |
| `fwb_carwipe:client:finished` | `removed` |

```lua
AddEventHandler('fwb_carwipe:client:countdown', function(seconds)
    print('Car wipe in ' .. seconds .. ' seconds')
end)
```
