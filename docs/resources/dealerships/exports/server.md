---
title: Dealership Creator Server Exports | FWB Studio Docs
description: Server-side exports for Dealership Creator on FiveM (ESX / QBCore / Qbox) — registerHook and removeHooks to add your own rules before a car is paid, spawned or test driven.
---

# Server Exports

Call these from any server script.

::: details registerHook
Adds a before hook: your function runs before something happens and can stop it. The list of hooks and their `data` is on [Hooks & Events](../editable-files/server).

### Export
```lua
local id = exports.fwb_dealerships:registerHook(name, fn, options)
```

- `name`: `buy`, `spawnVehicle`, `testDrive`, `financePay`, `buyShop`, `stockOrder` or `truckTake`
- `fn(data)`: return `false` (and a text for the player) to stop it; anything else lets it go on
- `options` (optional): `shopFilter = { 'pdm' }` (dealership ids), `modelFilter = { 'adder' }` (spawn names), `print = true`

### Returns
* The hook's id, or `nil` when the name is unknown

### Example
```lua
exports.fwb_dealerships:registerHook('buy', function(data)
    if exports.my_licenses:Has(data.source, 'driver') then return true end
    return false, 'You need a driving licence first'
end)
```
:::

::: details removeHooks
Removes hooks. A resource's hooks are also removed when it stops.

### Export
```lua
exports.fwb_dealerships:removeHooks(id)  -- that hook
exports.fwb_dealerships:removeHooks()    -- every hook of your resource
```
:::

## Events

React to what happened with `AddEventHandler('fwb_dealerships:<event>', function(data) ... end)`: `vehicleBought`, `vehicleSpawned`, `testDriveStarted`, `testDriveEnded`, `financePaid`, `financeMissed`, `vehicleRepossessed`, `shopBought`, `stockOrdered`, `truckDelivered`. See [Hooks & Events](../editable-files/server).
