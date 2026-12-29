---
title: Right-click Place Button for ox_inventory | FWB Studio Docs
description: Add Place, Place all and Throw / carry buttons to the right-click menu of ox_inventory items and weapons in FiveM with Items Placeables (fwb_placeables).
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Right-click Buttons (ox_inventory)

Players can place or throw an item from the right-click menu of **ox_inventory**. This is optional: the `F9` menu works without it.

ox_inventory only shows buttons that are written in its own item files, so you add them there. The same examples are in `INSTALL_ME_FIRST/ox_inventory_right_click.lua`.

---

## Items

Open `ox_inventory/data/items.lua` and copy the buttons into every item that should have them:

```lua
['your_item'] = {
    label = 'Your item',
    weight = 500,
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Place all', action = function(slot) exports.fwb_placeables:placeStack(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
```

| Button | What it does |
| :--- | :--- |
| **Place** | Places one |
| **Place all** | Places the whole stack as one prop |
| **Throw / carry** | Takes one in the hand |

Exactly the item in that slot is used, so its durability and other data stay with it.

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

Do you use another inventory? Start placing with the [events](./exports/client#events) instead.
