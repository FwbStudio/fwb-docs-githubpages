---
title: Items Placeables Client Exports | FWB Studio Docs
description: Client exports and events of Items Placeables (fwb_placeables) for FiveM — additem, placeSlot, placeStack, holdSlot, getItem, placeitemhook and holditemhook for ESX, QBCore and Qbox scripts.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Client Exports

| Name | What it does |
| :--- | :--- |
| [`additem`](#exports) | Gives an item its props from your script |
| [`placeSlot`](#exports) | Starts placing one item from a slot |
| [`placeStack`](#exports) | Starts placing the whole stack from a slot |
| [`holdSlot`](#exports) | Takes one item from a slot in the hand |
| [`getItem`](#exports) | Tells what a placed prop holds |
| [`placeitemhook`](#events) | Event: starts placing an item |
| [`holditemhook`](#events) | Event: takes an item in the hand |

The old `exports['fs_placeables']:additem` and `fs_placeables:placeitemhook` [keep working](../upgrade#scripts-that-use-the-old-name).

---

## Exports

::: details additem(item, data)
Gives an item its props while the server runs, without the admin menu.

**Call it on the client and on the server**, with the same data. An item that is in the admin menu already is left as it is: the admin's choice wins.

* `item` — the item's name.
* `data` — the prop for each amount: `[amount] = model`.

```lua
-- in a shared script, or in both your client and your server file
exports.fwb_placeables:additem('repairkit', {
    [1] = `prop_tool_box_04`,
})
```
:::

::: details placeSlot(slot, amount)
Starts placing the item in this inventory slot.

* `slot` — the slot number.
* `amount` — optional. Exactly this many go into one prop. Without it, **one** is placed, or for money the smallest amount you set.

```lua
exports.fwb_placeables:placeSlot(slot)
exports.fwb_placeables:placeSlot(slot, 1000)
```

`placeSlot`, `placeStack` and `holdSlot` are made for the [right-click buttons](../right-click-buttons) of **ox_inventory** and work only with it. With another inventory, use the [events](#events).
:::

::: details placeStack(slot)
Starts placing **everything** in this slot as one prop. ox_inventory only.

```lua
exports.fwb_placeables:placeStack(slot)
```
:::

::: details holdSlot(slot, amount)
Takes one of the item in this slot in the hand, to throw or carry it. `amount` is optional, as above. ox_inventory only.

```lua
exports.fwb_placeables:holdSlot(slot)
```
:::

::: details getItem(entity)
Returns what a placed prop holds, or `nil` when the entity is not a placed item.

```lua
local info = exports.fwb_placeables:getItem(entity)
if info then
    print(info.item, info.count, info.label)
end
```
:::

---

## Events

Use these from a usable item, a radial menu or your own inventory's buttons. The server checks that the player has the item before anything happens.

::: details fwb_placeables:placeitemhook (item, count, slot)
Starts the preview.

* `item` — the item's name.
* `count` — optional, 1 when left out. This many go into one prop.
* `slot` — optional. Exactly the item in this slot, so its data stays with it.

```lua
-- client
TriggerEvent('fwb_placeables:placeitemhook', 'repairkit', 1)

-- server
TriggerClientEvent('fwb_placeables:placeitemhook', source, 'repairkit', 1)
```
:::

::: details fwb_placeables:holditemhook (item, count, slot)
Takes the item in the hand. The same arguments as above. The item has to be allowed to be thrown, and small enough for the hand.

```lua
-- client
TriggerEvent('fwb_placeables:holditemhook', 'water_bottle', 1)

-- server
TriggerClientEvent('fwb_placeables:holditemhook', source, 'water_bottle', 1)
```
:::
