---
title: Starter Pack Integrations | FWB Studio Docs
description: Starter Pack bridges for FiveM — frameworks, inventories, notifications, progress bars, vehicle keys, HUD, interaction and themes.
---

# Starter Pack — Integrations

Everything outside the script goes through a bridge in `bridge/`. On **auto**, the first one that is running is used; pick another in **Settings → Bridges**. Every file in `bridge/` is open to edit, and a new file dropped in a folder loads on restart.

---

## Bridges

| Kind | Folder | Supported |
| :--- | :--- | :--- |
| Framework | `bridge/framework/` | ESX, QBCore, Qbox |
| Inventory | `bridge/inventory/` | ox_inventory, qb-inventory (and ps / lj), qs-inventory, codem-inventory, framework |
| Notifications | `bridge/notify/` | **fwb_notify / fs_notify** (used by itself when it runs), otherwise **Built in**; or pick ox_lib, okokNotify, mythic_notify or framework |
| Progress bar | `bridge/progressbar/` | **Built in** (default), fwb_hud, ox_lib, progressbar (QB), esx_progressbar, none |
| Vehicle keys | `bridge/keys/` | fwb_vehiclekeys, qb-vehiclekeys, qbx_vehiclekeys, qs-vehiclekeys, mk_vehiclekeys, wasabi_carlock, none |
| HUD | `bridge/hud/` | fwb_hud, native (the HUD is hidden while a menu, the tour or a tool is open) |
| Interaction | `bridge/target/` | fwb_interact: Press E, or Target through ox_target / qb-target / qtarget |
| Spawn | `bridge/spawn.lua` | fwb_multicharacter, or a general check: the intro waits until the character stands in the world |

### Dirty money

ESX uses the `black_money` account; QBCore and Qbox give an item, counted or with its worth in the metadata. See [Installation → Dirty Money](./installation#dirty-money).

---

## Themes

`bridge/themes.lua` holds the menus' themes: **FwB** (default), **Dark Grey**, **White** and **Fluid Glass**. The admin picks one in **Settings → General → Theme**, and it is used for every player.

To add your own, copy one block in that file, give it a new `id` and `label`, change the colours and restart the resource.
