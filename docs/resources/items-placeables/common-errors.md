---
title: Items Placeables Common Errors | FWB Studio Docs
description: Items Placeables (fwb_placeables) troubleshooting for FiveM — the resource name, missing items and props, picking up, vehicles, dirty money and the old config.lua.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Common Errors

The server console names most setup problems. Look there first.

---

## Setup

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Console says the resource must be named `fwb_placeables` | The folder was renamed, or still has the old name. | Name it `fwb_placeables`, use that name in `server.cfg` and restart. |
| The script doesn't start and the console names `ox_lib`, `oxmysql` or `fwb_interact` | A script it needs is missing. | Install it and start it before `fwb_placeables`. |
| "no framework found" | No supported framework is running. | Start `es_extended`, `qb-core` or `qbx_core` before `fwb_placeables`. |
| "the database could not be reached" | `oxmysql` isn't running or can't connect. | Check your database settings. Until then the default settings are used and nothing can be saved. |
| `/fwb_placeables` shows "Permission denied" | You don't have the `fwb_placeables.admin` ACE. | Copy the line on that screen into `server.cfg` and restart the server. |
| "Not saved: the database did not answer" | The same database problem. | Check `oxmysql`, then press **Save** again. |
| `/placeprop` or `F9` does nothing | The command or the key was changed or turned off, or the player has another key. | Check the [Settings page](./configuration#settings), and the player's **Settings → Key Bindings → FiveM**. |

## Upgrade from v1.2

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Your old items are not in the menu | The old file is in another folder. | Put it at `fwb_placeables/config/config.lua` and restart the script. |
| "the old config/config.lua could not be read" | There is a mistake in the file. The message names the line. | Fix it and restart. |
| Your old settings didn't change anything | You saved these settings in the menu before. | That is on purpose: the menu wins. Change them there. |
| Your changes in `config.lua` do nothing | The file is taken over once; after that, only new items are added. | Change it in the menu. |

## Items and Props

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| `item "..." is not in your server's item list` | An item on the Items page doesn't exist on your server. | Add it to your inventory, or remove it in the menu. |
| `the prop of ... does not exist in the game files` (F8) | The prop's name is wrong, or its add-on isn't running. | Check the name on the Items page. |
| An item shows as a box | It has no prop of its own. | Add it on the [Items page](./configuration#items). |
| "You have nothing you can place" | The player carries nothing, or only items that are not allowed. | Check **Only the items on the Items page** and **Blocked items**. |
| "This item can't be placed" | It is blocked, or not on the Items page while only those are allowed. | The same. |
| An add-on weapon shows as a box | Only the game's own weapons have their props built in. | Add the weapon on the Items page and type its prop. |
| No picture in the player menu | Your inventory has no picture for the item. | Add it to your inventory's image folder. |

## Placing and Picking Up

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| The line stays red | It is bigger than what it stands on, or stacking is off. | Try the ground, or turn on stacking on the [Placing page](./configuration#placing). |
| "This is too big for your hand" | The prop is longer than **Biggest prop**. | Raise it on the [Throw and kick page](./configuration#throw-and-kick). |
| "You can't do that with this item" | Throwing is off, for everything or for this item. | Turn it on. |
| Nobody can pick anything up | `fwb_interact` isn't running. | Start it. The console also warns when it stops. |
| "Only the player who placed this can pick it up" or "Your job can't pick this up" | The rule of the item. | Change [Who can pick it up](./configuration#who-can-pick-it-up). |
| A big item doesn't go into the inventory | It goes into the hands first. | Press `Backspace` to put it away. |
| "You don't have enough space in your inventory" | The inventory is full. | Make room. The item stays where it is. |
| Placed items are gone after a restart | **Gone after a restart** is on for the item, or they were [cleaned up](./configuration#pick-up). | Turn it off, or raise the number of days. |

## Vehicles

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Items float or sink in a trunk | The trunk floor of that vehicle is somewhere else. | Set its [height](./vehicles#items-float-or-sink-in-a-trunk). |
| "The vehicle is locked" | It is locked and shut. | Unlock it. |
| "This vehicle is full" | The limit is reached. | Raise **Items per vehicle**. |
| "It has to be completely inside the vehicle" | The prop would stick out. | Turn it or look further inside. |
| "Nothing can be placed in this trunk" | The trunk is blocked in the menu. | Turn **Blocked** off for that vehicle. |
| The load fell out when the van tipped over | The van isn't a closed vehicle in your list. | [Add it](./vehicles#closed-vehicles). |
| The load didn't come back with the car | Its plate isn't in your vehicle table, or it was changed. | The items lie where the car was last. |

## Other

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Dirty money can't be placed on QBCore or Qbox | Another item is your dirty money. | Set it on the [Bridge page](./configuration#dirty-money). |
| `this inventory does not say what is in slot ...` (F8) | `placeSlot`, `placeStack` and `holdSlot` work only with ox_inventory, jaksam_inventory, tgiann-inventory and one_inventory. | Use the [events](./exports/client#events). |

---

### 💬 Need More Help?

Open a ticket in our Discord: **[Join FWB Studio Discord](https://discord.com/invite/sPqkfQHPAa)**
