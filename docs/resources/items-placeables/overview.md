---
title: Items Placeables Overview | FWB Studio Docs
description: Items Placeables v2.0 features — place, stack, throw and kick items, weapons and money as props in FiveM, load car trunks, and set it all in game for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables

::: info Version 2.0 is coming soon
These pages describe v2.0, which is not out yet. The download is still v1.2 (`fs_placeables`). Using it now? See the [v1.2 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/9e125f0/docs/resources/items-placeables).
:::

### 📦 Items Placeables – Place, Throw and Kick What You Carry

Players turn what is in their inventory into real props: put a box on a table, load a trunk, throw a bottle, kick a ball to a friend, or drop a bag of cash. Someone else can pick it up again.

There is **no config file**. Everything is set in game with `/fwb_placeables` and saved in the database, which creates its tables on first start.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

| Package | |
| :--- | :--- |
| Folder | `fwb_placeables` (`fs_placeables` before v2.0) |
| Version | v2.0, coming soon |
| Frameworks | ESX, QBCore, Qbox |
| Admin command | `/fwb_placeables` (can be renamed) |
| Player command | `/placeprop` (can be renamed or turned off) |
| Shortcut key | `F9` (can be changed) |
| Needs | `ox_lib`, `oxmysql`, [`fwb_interact`](/resources/interact/) |
| Languages | 11 included; add your own in `locale/` ([Languages](./configuration#language)) |

Coming from v1.2? See [Upgrade from v1.2](./upgrade).

---

#### 📍 Placing

* **See it before you place it** — a see-through preview follows where the player looks. The line around it shows if it fits.
* **Turn, raise and lower** — with a faster and a slower speed for exact work.
* **Stack items** — on tables, on other props and on each other. Take the lower one away and what stood on it comes down.
* **Everything they carry** — an item without its own prop uses the default prop. You can also allow only the items you choose, or block some.
* **Different props for different amounts** — a pile of cash, a money bag, a briefcase.
* **Weapons** — every weapon of the game has its own prop and lies flat on the ground.

#### 🤾 Throwing and Kicking

* **In the hand** — take an item in the hand, hold the key for a longer throw, drop it or put it away.
* **Kick** — hold the key to kick harder. A player standing in front gets the pass.
* **Weight counts** — big items are carried with two hands and pushed instead of kicked. Heavy ones don't fly as far, and leave dust and a crack where they land.

See [Placing, Throwing & Kicking](./how-it-works).

#### 🚚 Vehicles

* **Load trunks, vans and pickups** — the trunk opens to load it and shuts again after.
* **The load stays with the car** — it goes into the garage with a player's own car and comes back with it.
* **It can fall out** — when an open vehicle tips over. A closed van or a shut trunk keeps its load.

See [Vehicles & Trunks](./vehicles).

#### 💾 Nothing Gets Lost

* **Saved** — placed items are still there after a restart, unless you make an item temporary.
* **Item data stays** — ammo, serial number and durability come back with the item.
* **Safe** — the server keeps what each prop holds. A player's game can't change the item or the amount.

#### 🛠️ Admin

* **In-game menu** — items and props, distances, keys, colors, language and theme. Changes apply at once for everyone.
* **Who can pick it up** — everyone, only the player who placed it, or certain jobs, for each item.
* **Clean up** — remove items nobody touched for a number of days.
* **4 themes** for the menus, notifications and key hints.

#### 🔓 Open Files

* The `bridge/` folder (frameworks, inventories, notifications and themes) and the `locale/` folder. See [Integrations](./integrations).
* [Exports and events](./exports/client) for your own scripts.

---

## More

* [Installation](./installation)
* [Upgrade from v1.2](./upgrade)
* [Placing, Throwing & Kicking](./how-it-works)
* [Vehicles & Trunks](./vehicles)
* [Place Money Using ox_inventory](./place-money-ox-inventory)
* [Ready-made Items](./ready-made-items)
* [Right-click Buttons](./right-click-buttons)
* [Configuration](./configuration)
* [Commands & Keys](./commands)
* Exports: [Client](./exports/client) / [Server](./exports/server)
* [Integrations](./integrations)
* [Common Errors](./common-errors)
