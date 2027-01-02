---
title: Carwipe Server Exports & Events | FWB Studio Docs
description: Server exports and events of Carwipe (fwb_carwipe) for FiveM — start and stop a wipe, protect vehicles and get the next wipe time.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Server Exports

The old names `exports['fs_carwipe']:whitelistvehicle` and `exports['fs_carwipe']:WipeCars` keep working.

::: details WipeCars
Starts a wipe without checking a permission. Returns `false` when one is running already.

| Name | Type | Notes |
| :--- | :--- | :--- |
| `people` | `boolean` | `true`: players get the countdown. `false`: at once, without a message |

```lua
exports.fwb_carwipe:WipeCars(true)
```
:::

::: details StopWipe
Stops the countdown. Returns `false` when there is none.

```lua
exports.fwb_carwipe:StopWipe()
```
:::

::: details GetNextWipe
Seconds until the next wipe of the whole map. `nil` when none is planned, or when it waits until there are enough vehicles and players.

```lua
local seconds = exports.fwb_carwipe:GetNextWipe()
if seconds then print(('Next car wipe in %d minutes'):format(seconds // 60)) end
```
:::

::: details GetWipeState
`'idle'`, `'warning'` (the countdown runs) or `'working'`.

```lua
local state = exports.fwb_carwipe:GetWipeState()
```
:::

::: details whitelistvehicle
Protects the vehicle with exactly this plate.

| Name | Type | Notes |
| :--- | :--- | :--- |
| `plate` | `string` | The number plate |
| `once` | `boolean` | `true`: only for the next wipe. `false`: until the script restarts |

```lua
exports.fwb_carwipe:whitelistvehicle('ABC 123', true)
```
:::

::: details UnprotectVehicle
Takes that protection away again. Returns `true` when the plate was protected. Plates from the admin menu stay protected.

```lua
exports.fwb_carwipe:UnprotectVehicle('ABC 123')
```
:::

::: details IsVehicleProtected
`true` when a script or the admin menu protects this plate.

```lua
local safe = exports.fwb_carwipe:IsVehicleProtected('ABC 123')
```
:::

---

## Server Events

```lua
AddEventHandler('fwb_carwipe:server:finished', function(wipe)
    print(wipe.removed, wipe.impound, wipe.garage)
    for _, car in ipairs(wipe.cars) do print(car.plate, car.owner, car.goal) end
end)
```

| Event | Data |
| :--- | :--- |
| `fwb_carwipe:server:countdown` | `seconds` |
| `fwb_carwipe:server:stopped` | None |
| `fwb_carwipe:server:started` | `{ by, name, zone }` |
| `fwb_carwipe:server:finished` | `{ removed, garage, impound, by, name, zone, cars }` |

`by` is `'auto'`, `'zone'`, `'player'`, `'console'` or `'script'`. `zone` is the id of the zone, or `nil` for the whole map. `cars` has only the cars of players.
