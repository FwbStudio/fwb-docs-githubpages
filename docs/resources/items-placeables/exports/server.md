---
title: Items Placeables Server Exports | FWB Studio Docs
description: Server exports and events of Items Placeables (fwb_placeables) for FiveM — createItem, getItem, getItemByEntity, removeItem, additem and the placed and pickedUp events for ESX, QBCore and Qbox scripts.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Server Exports

| Name | What it does |
| :--- | :--- |
| [`additem`](#exports) | Gives an item its props from your script |
| [`createItem`](#exports) | Puts an item in the world |
| [`getItem`](#exports) | Tells what a placed item is, by its id |
| [`getItemByEntity`](#exports) | The same, by its entity |
| [`removeItem`](#exports) | Takes a placed item out of the world |
| [`placed`](#events) | Event: a player placed, threw or dropped an item |
| [`pickedUp`](#events) | Event: a player picked an item up |

---

## Exports

::: details additem(item, data)
Gives an item its props while the server runs. Call it on the **client** too, with the same data. See [additem on the client](./client#exports).

```lua
exports.fwb_placeables:additem('packaged_drugs', {
    [1] = `prop_weed_block_01`,
})
```
:::

::: details createItem(data)
Puts an item in the world without taking it from anyone. Players can pick it up like any other. Returns its `id`, or `nil` when something in `data` is wrong or the item could not be saved. Take the item from a player only after you got an `id`.

| Field | Required | What it is |
| :--- | :--- | :--- |
| `item` | Yes | The item's name |
| `coords` | Yes | A `vector3` |
| `count` | No | How many are in it. 1 when left out |
| `heading` | No | The direction, in degrees |
| `rotation` | No | A `vector3`, instead of `heading` |
| `metadata` | No | The item's data, such as `{ durability = 50 }` |
| `label` | No | The name players see. The item's name when left out |
| `model` | No | The prop. The item's own when left out |
| `bucket` | No | The routing bucket. 0 when left out |
| `owner` | No | The character's id: the ESX identifier or the citizenid. For items with **Only who placed it** |
| `temporary` | No | `true`: it is not saved, and gone after a restart |

```lua
local id = exports.fwb_placeables:createItem({
    item = 'water_bottle',
    label = 'Water',
    count = 2,
    coords = vector3(195.2, -933.8, 29.7),
    heading = 90.0,
    temporary = true,
})
```

The prop shows up as soon as a player is near. It stands at the exact height of `coords` and doesn't fall to the ground by itself.

::: warning Creating items when your script starts
Items without `temporary` are saved. If your script makes them again on every start, there will be more of them each time.
:::

::: details getItem(id)
Returns a placed item, or `nil` when it is gone.

| Field | What it is |
| :--- | :--- |
| `id` | Its number. It counts until `fwb_placeables` restarts |
| `item`, `count`, `label` | What is in it |
| `coords` | Where it is |
| `owner` | The character who placed it |
| `temporary` | `true` when it is not saved |
| `entity`, `netId` | The prop. `nil` while no player is near |

```lua
local info = exports.fwb_placeables:getItem(id)
if info then
    print(info.item, info.count, info.coords)
end
```
:::

::: details getItemByEntity(entity)
The same as `getItem`, for a prop's entity on the server.

```lua
local info = exports.fwb_placeables:getItemByEntity(NetworkGetEntityFromNetworkId(netId))
```
:::

::: details removeItem(id)
Takes a placed item out of the world. Nobody gets it. Returns `true` when it is gone, or `false` when it doesn't exist or a player has it in the hand.

```lua
exports.fwb_placeables:removeItem(id)
```
:::

---

## Events

Server events for your own code. Players can't send them. `info` has the same fields as [`getItem`](#exports).

::: details fwb_placeables:server:placed (source, info)
A player placed, threw or dropped an item.

```lua
AddEventHandler('fwb_placeables:server:placed', function(source, info)
    print(('%s placed %dx %s'):format(GetPlayerName(source), info.count, info.item))
end)
```
:::

::: details fwb_placeables:server:pickedUp (source, info)
A player picked an item up, or took a big one in the hands. `info.entity` and `info.netId` are `nil`.

```lua
AddEventHandler('fwb_placeables:server:pickedUp', function(source, info)
    print(('%s picked up %dx %s'):format(GetPlayerName(source), info.count, info.item))
end)
```
:::
