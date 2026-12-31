---
title: Upgrade Items Placeables from v1.2 to v2.0 | FWB Studio Docs
description: Upgrade Items Placeables from fs_placeables v1.2 to fwb_placeables v2.0 on FiveM — the new name, taking over your old config.lua, old exports and events, and everything that is new.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Upgrade from v1.2

Version 2.0 has a **new name**: `fs_placeables` is now `fwb_placeables`. Your old `config.lua` is taken over by itself, and scripts that use the old exports keep working.

---

## Upgrade Steps

1. **Pick up what lies around.** v1.2 doesn't save placed items, so they are gone when it stops.
2. **Copy your old file** `fs_placeables/config/config.lua` to a safe place.
3. **Delete the `fs_placeables` folder** and put `fwb_placeables` in its place. Don't run both.
4. **Install what v2.0 needs**: `oxmysql` and [FWB Interact](/resources/interact/). This script doesn't need `ox_lib` any more. OneSync has to be on.
5. **Put your old file** in the new script, as `fwb_placeables/config/config.lua`. Next to `fxmanifest.lua` works too.
6. **Change `server.cfg`**: `fs_placeables` becomes `fwb_placeables`, after `fwb_interact`. Add your admin line:

```cfg
ensure fwb_interact
ensure fwb_placeables

add_ace identifier.license:YOUR_LICENSE fwb_placeables.admin allow
```

7. **Restart the server.** The console says how many items were taken over:

```text
[fwb_placeables] config/config.lua was taken over: 12 items. From now on everything is set in game with /fwb_placeables; the file is not needed any more.
```

8. Type `/fwb_placeables`, look through your items, and delete the old `config/config.lua`.

`fs_bridge` is not needed for this script any more. Keep it if another script on your server uses it.

---

## What Is Taken Over

| In your old `config.lua` | In the new menu |
| :--- | :--- |
| `Config.Items` | **Items**, with all amounts and props |
| `Config.Menu` | The player menu: on or off, its command and its key |
| `Config.MaxFar` | **Placing distance** |
| `Config.ContinuePlacing` | **Keep placing** |
| `Config.disallowItemStacking` | **Stacking**, outside and in vehicles |
| `Config.defaultprop` | **Default prop** |
| `Config.PropAplha` | **Outline** |
| `Config.Speed` | **Rotate speed** and **Height speed** |
| `Config.Controls` | **Keys** for rotate, raise, lower, place and cancel |

* What you already saved in the new menu is never overwritten. Items that are not in the menu yet are added.
* The same file is taken over only once. An item you remove in the menu does not come back. If you change the file and restart, only items the menu doesn't have are added.
* The items that come with v2.0 are added to yours. An item that is in both keeps the props from your file.

::: tip Two old defaults are not taken over
Did you never change `Config.MaxFar` (5.0) or `Config.PropAplha` (100)? Then you get the new defaults: 2 metres and a line strength of 160. Your own values are kept.
:::

### Not taken over

| In v1.2 | In v2.0 |
| :--- | :--- |
| `Config.target` and the 3D text settings | Press E or target is chosen for all your scripts at once in [FWB Interact](/resources/interact/configuration) |
| `Config.Context` and `Config.Controls.pickup` | The option shows the item's name by itself; the key comes from FWB Interact's Press E |
| The dirty money settings of `fs_bridge` | Set them on the [Bridge page](./configuration#dirty-money) (QBCore and Qbox) |
| Your texts in `locales/en.lua` | The texts are in `locale/`, one line per text. An old file is not used |
| Changes in `client/unlocked.lua` | This file is gone. See [Integrations](./integrations) for the open files |

---

## Scripts That Use the Old Name

These keep working, so your other scripts don't have to change:

| Old | New |
| :--- | :--- |
| `exports['fs_placeables']:additem(...)` | `exports.fwb_placeables:additem(...)` |
| Client event `fs_placeables:placeitemhook` | `fwb_placeables:placeitemhook` |
| Server event `fs_placeables:placeonground` | `fwb_placeables:placeonground` |

Use the new names in new code. Everything that is new in v2.0 has only the new name. See the [client](./exports/client) and [server](./exports/server) exports.

---

## Update From v2.0 to v2.0.1

A small update without new features. On Qbox the script asks `qbx_vehicles` whether a car is a player's own, and it waits for the database and the settings with timers instead of loops.

1. Save a copy of the files you changed yourself, for example in `bridge/` or `locale/`.
2. Replace the `fwb_placeables` folder and put your changes back.
3. Restart the server.

Your settings and placed items are in the database, so they stay. There is no SQL to run.

---

## What's New in v2.0

**New**

* In-game admin menu instead of `config.lua`, with 11 languages and 4 themes
* Throw items from the hand and kick placed ones, with a force bar
* Load trunks, vans and pickups. The load stays with the car, also in the garage
* Placed items are saved over a restart
* Ammo, serial number and durability stay with the item
* All weapons can be placed, each with its own prop
* A new player menu, without the mouse, that shows the inventory slot
* Choose who can pick an item up: everyone, the player who placed it, or certain jobs and grades
* Block items, allow only listed ones, make items temporary, clean up old ones
* 36 [ready-made items](./ready-made-items) with pictures
* Right-click buttons for ox_inventory
* Exports to create, find and remove placed items from your own scripts

**Changed**

* The name: `fwb_placeables`
* `fs_bridge` is replaced by an open `bridge/` folder in the script
* Picking up goes through [FWB Interact](/resources/interact/), and by default the key is held for half a second
* Any amount can be placed, not only the ones in the list
* A thin line around the prop instead of the old glow
* Stacked items stay in place, and come down when the lower one is taken
