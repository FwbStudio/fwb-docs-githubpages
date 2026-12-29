---
title: FiveM Place Money Using ox_inventory (ESX, QBCore, Qbox) | FWB Studio Docs
description: Drop and place cash, money bags and black money as 3D props in FiveM with ox_inventory. Step-by-step fwb_placeables setup for ESX, QBCore and Qbox.
head:
  - - meta
    - name: keywords
      content: fivem place money, fivem drop cash, fivem money prop, ox_inventory money, ox_inventory drop money, fivem black money prop, fivem cash pile, fivem money bag, esx ox_inventory money, qbcore ox_inventory money, fwb_placeables, fs_placeables
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@graph":[{"@type":"TechArticle","headline":"Place Money Using ox_inventory in FiveM","description":"Drop and place cash, money bags and black money as 3D props in FiveM with ox_inventory, using FWB Studio Items Placeables (fwb_placeables) on ESX, QBCore and Qbox.","about":["FiveM","ox_inventory","ESX","QBCore","Qbox"],"author":{"@type":"Organization","name":"FWB Studio","url":"https://fwbstudio.tebex.io/"},"publisher":{"@type":"Organization","name":"FWB Studio","logo":{"@type":"ImageObject","url":"https://docs.fwbstudio.com/logo.png"}},"mainEntityOfPage":"https://docs.fwbstudio.com/resources/items-placeables/place-money-ox-inventory"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Items Placeables","item":"https://docs.fwbstudio.com/resources/items-placeables/"},{"@type":"ListItem","position":2,"name":"Place Money Using ox_inventory","item":"https://docs.fwbstudio.com/resources/items-placeables/place-money-ox-inventory"}]}]}'
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Place Money Using ox_inventory

With **Items Placeables** (`fwb_placeables`) players can put **cash**, **money bags** and **black money** in the world as real 3D props, throw them, and pick them up again. This guide is for **ox_inventory** on **ESX**, **QBCore** and **Qbox**. It's good for cash handoffs, drug deals, ransom drops and robbery loot.

Money works as soon as the script runs. You only need this page to change the amounts, the props or your dirty money.

---

## How It Works

| Name on the Items page | What it is |
| :--- | :--- |
| `money`, `cash` | The player's cash |
| `black_money` | Dirty money on ESX |
| `markedbills` | Dirty money on QBCore and Qbox. You can [choose another item](#dirty-money-on-qbcore-and-qbox) |

The script takes and gives money through your framework. ox_inventory keeps its own money item in step, so placing $10,000 takes 10,000 from the stack in the inventory, and picking it up gives it back.

---

## Place Money in Game

1. Give yourself money.
2. Press `F9` or type `/placeprop`. **Money** and **Dirty money** are on top when you carry some.
3. Choose the amount with `←` and `→`, and press `Enter`.
4. Look where it should go and press `E`.
5. Look at it and hold `E` to pick it up again.

The amounts are the ones you set, and always everything the player carries. A player with $25,000 can choose $100, $1,000 or $25,000.

---

## Change the Amounts and Props

1. Type `/fwb_placeables` and open **Items**.
2. Open **money**. The menu uses this entry for cash. For dirty money open `black_money` (ESX) or `markedbills` (QBCore and Qbox).
3. Change the props and their amounts:

| Amount | Default prop |
| :--- | :--- |
| 100 | `prop_anim_cash_pile_01`, a small pile |
| 1,000 | `prop_cash_pile_01`, a pile of cash |
| 100,000 | `prop_money_bag_01`, a money bag |
| 1,000,000 | `prop_cash_case_01`, a briefcase |
| 10,000,000 | `hei_prop_heist_cash_bag_01`, a big bag of cash |

4. Press **Save**.

An amount in between uses the prop below it: $25,000 is a pile of cash. Less than the smallest amount uses the smallest prop.

---

## Dirty Money on QBCore and Qbox

QBCore and Qbox keep dirty money as an item. Set it in `/fwb_placeables`, on the **Bridge** page:

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Item** | `markedbills` | The name of your dirty money item |
| **Each item holds its value** | On | On: every item carries its own amount (`worth`). Off: one item is worth 1 |

Does the item not exist in ox_inventory yet? Add it to `ox_inventory/data/items.lua`, with a `markedbills.png` in `ox_inventory/web/images/`:

```lua
['markedbills'] = {
    label = 'Marked Bills',
    weight = 100,
},
```

On ESX there is nothing to set: `money` and `black_money` come with ox_inventory.

---

## Add Buttons to the Money Item

With these buttons, a right-click on money shows **Place** and **Throw / carry**, each with a list of amounts. ox_inventory has both money items already, so replace yours in `ox_inventory/data/items.lua` and restart the server:

```lua
['money'] = {
    label = 'Money',
    buttons = {
        { label = '$100', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 100) end },
        { label = '$1,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000) end },
        { label = '$100,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 100000) end },
        { label = '$1,000,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000000) end },
        { label = '$10,000,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 10000000) end },
        { label = '$100', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 100) end },
        { label = '$1,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000) end },
        { label = '$100,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 100000) end },
        { label = '$1,000,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000000) end },
        { label = '$10,000,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 10000000) end },
    },
},
['black_money'] = {
    label = 'Dirty Money',
    buttons = {
        { label = '$100', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 100) end },
        { label = '$1,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000) end },
        { label = '$100,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 100000) end },
        { label = '$1,000,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000000) end },
        { label = '$10,000,000', group = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot, 10000000) end },
        { label = '$100', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 100) end },
        { label = '$1,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000) end },
        { label = '$100,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 100000) end },
        { label = '$1,000,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000000) end },
        { label = '$10,000,000', group = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot, 10000000) end },
    },
},
```

Buttons with the same `group` stand together in one list. They are also in `INSTALL_ME_FIRST/items/ox_inventory.lua`.

::: tip Other amounts
The buttons don't follow the admin menu. Did you change the amounts there? Change the label and the number here too. An amount without its own prop uses the prop of the next smaller amount.
:::

The server checks that the player has enough before anything is placed. For other items, see [Right-click Buttons](./right-click-buttons).

---

## FAQ

### Can players drop cash on the ground with ox_inventory?
Yes, with the `/placeprop` menu or a right-click button. The cash becomes a pile, a money bag or a briefcase.

### Does it work with black money and marked bills?
Yes. `black_money` on ESX and your dirty money item on QBCore and Qbox work the same way as cash.

### Is dropped money saved after a restart?
Yes, since v2.0. It is still there after a restart, unless you turn on **Gone after a restart** for it.

### Can other players pick up money I dropped?
Yes. That is what makes handoffs and robberies work. You can also allow only the player who placed it, or certain jobs. See [Who can pick it up](./configuration#who-can-pick-it-up).

### Do I need ox_target?
No. Picking up goes through [FWB Interact](/resources/interact/), which is free and works with Press E or with a target.

---

Next: [Configuration](./configuration) · [Commands & Keys](./commands) · [Common Errors](./common-errors)
