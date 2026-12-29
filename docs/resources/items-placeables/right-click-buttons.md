---
title: Right-click Place Button for ox_inventory | FWB Studio Docs
description: Add Place, amounts and Throw / carry buttons to the right-click menu of ox_inventory items and weapons in FiveM with Items Placeables (fwb_placeables).
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Right-click Buttons (ox_inventory)

Players can place or throw an item from the right-click menu of **ox_inventory**. This is optional: the `F9` menu works without it.

ox_inventory only shows buttons that are written in its own item files, so you add them there.

---

## Items

Open `ox_inventory/data/items.lua` and copy the buttons into every item that should have them:

```lua
['your_item'] = {
    label = 'Your item',
    weight = 500,
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
```

| Button | What it does |
| :--- | :--- |
| **Place** | Places one |
| **Throw / carry** | Takes one in the hand |

Exactly the item in that slot is used, so its durability and other data stay with it. Leave **Throw / carry** out when the item can't be thrown.

### A list of amounts

Give the buttons the same `group`, and the number to the export. **Place** then opens a list:

```lua
buttons = {
    { label = '10', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 10) end },
    { label = '50', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 50) end },
    { label = 'All', group = 'Place', action = function(slot) exports.fwb_placeables:placeStack(slot) end },
},
```

That many go into one prop. An amount without its own prop uses the prop of the next smaller amount. For cash, copy the [money buttons](./place-money-ox-inventory#add-buttons-to-the-money-item).

---

## All Weapons at Once

In `ox_inventory/data/weapons.lua`:

1. Change `return {` in the first line to `local data = {`.
2. Put this at the very end of the file:

```lua
for _, weapon in pairs(data.Weapons) do
    weapon.buttons = weapon.buttons or {}
    table.insert(weapon.buttons, { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end })
    table.insert(weapon.buttons, { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end })
end
return data
```

Ammo and serial number stay with the weapon.

---

Restart the whole server after a change in these files.

::: warning Updating ox_inventory
A new version of ox_inventory replaces these files. Keep a copy of your changes.
:::

## Another Inventory

* **jaksam_inventory**, **tgiann-inventory** and **one_inventory** have buttons too. The [item templates](./item-templates) show how they are written there.
* With any other inventory, start placing with the [events](./exports/client#events).
