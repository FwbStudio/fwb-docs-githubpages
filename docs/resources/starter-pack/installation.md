---
title: Starter Pack Installation | FWB Studio Docs
description: Install Starter Pack on FiveM (ESX / QBCore / Qbox) — dependencies, server.cfg order, the fwb_starterpack.admin ACE, VIP ACE, dirty money and giving the intro to existing players.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Starter Pack — Installation

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| `fwb_interact` | Yes (Free) | How players talk to the pickup people: **Press E** by default. |
| Target | Optional | `ox_target`, `qb-target` or `qtarget`, only if you pick **Target** in fwb_interact. |
| Inventory | Optional | `ox_inventory`, `qb-inventory`, `qs-inventory` or `codem-inventory` (item pictures in the menus). Without one, the framework's own item functions are used. |
| Vehicle keys | Optional | `fwb_vehiclekeys`, `qb-vehiclekeys`, `qbx_vehiclekeys`, `qs-vehiclekeys`, `mk_vehiclekeys` or `wasabi_carlock`. |

There are no items to add.

---

## Install Steps

1. Create a category folder named `[fs]` inside your server's `resources/` directory if you haven't already (`resources/[fs]/`).
2. Place the `fwb_starterpack` folder into `resources/[fs]/fwb_starterpack`. Keep the folder name.
3. Add the resource to your `server.cfg` **after** your framework and `oxmysql`:

```lua
ensure oxmysql
ensure es_extended      # or qb-core / qbx_core
ensure fwb_interact
ensure fwb_starterpack
```

4. Give yourself admin access ([Admin Access](#admin-access)) and restart the server.
5. In game, run `/fwb_starterpack`. Set up your packs, place a pickup person and record your city tour.

---

## Admin Access

The admin panel needs the `fwb_starterpack.admin` ACE. Without it, the player sees a screen with their own `add_ace` line and a copy button.

```lua
add_ace group.admin fwb_starterpack.admin allow
# or
add_ace identifier.license:your_license_here fwb_starterpack.admin allow
```

The command name can be changed in **Settings → General**.

---

## VIP Players

Rewards marked **VIP only** go to VIP players. Who is VIP is set on the **VIP** page:

* **VIP by ACE** (on by default) — everyone with the ACE (`fwb_starterpack.vip` by default, renamable there):

```lua
add_ace group.vip fwb_starterpack.vip allow
```

* **Add VIP** — pick players from the online list. They are saved by license and stay VIP on every character.

---

## Give the Intro to Existing Players

On the first start, every character **already in your database** is marked as an existing player: they skip the city tour and the welcome screen (they can still pick a pack at a pickup person). Only new characters get the intro.

To give the intro and a starter pack to the players who were already on your server too:

1. Open `/fwb_starterpack` → **Settings → General**.
2. Click **Reset for everyone**.
3. Choose **Existing players** and confirm.

They get the intro on their next login. Packs already taken stay taken.

**Everything** in the same popup starts it all again for everyone: every player can take a pack again, watch the tour again and starts the daily calendar at day 1. Rewards already given are not taken back.

---

## Dirty Money

| Framework | How dirty money is given |
| :--- | :--- |
| ESX | The `black_money` account. |
| QBCore / Qbox | An item: **Settings → Rewards → Dirty money item** (the item name) and **Dirty money counts as** (below). |

**Dirty money counts as** (QBCore / Qbox):

| Choice | For | A $500 reward gives |
| :--- | :--- | :--- |
| **Auto** (default) | Most servers | One item with worth when the item is `markedbills`, Item count for any other item |
| **Item count** | An item without metadata counted in dollars (e.g. `black_money`) | 500 x the item |
| **One item with worth** | An item that keeps its value in its metadata (QBCore's `markedbills`) | 1 x the item with `worth = 500` |

Does your server do dirty money another way (an account, other metadata)? Change the `giveBlack` function in `bridge/framework/qbcore/server.lua` (or `qbox/server.lua`). On ESX, the account name is in `bridge/framework/esx/server.lua` (`ACCOUNTS`). Both files are open to edit.

---

## Languages

The script ships in 11 languages: English, Arabic (`ar`), German (`de`), Spanish (`es`), French (`fr`), Italian (`it`), Dutch (`nl`), Polish (`pl`), Portuguese – Brazil (`pt`), Russian (`ru`) and Turkish (`tr`).

Pick one in the admin menu: **Settings → General → Language**. It is used for the whole server: the welcome screen, the player menu, the admin menu and the notifications. It changes right away, no restart needed.

The files are in `locale/` and are open to edit:

* **Change a word** — open your language's file (e.g. `locale/de.lua`) and change the text on the right of the `=`. Keep every `%s`: the script puts a name, a number or a place there.
* **Add a language** — copy `locale/de.lua` to a new file named after the language code (e.g. `locale/sv.lua`), change `Locales.de` on the third line to the new code (`Locales.sv`) and translate the text. Restart the script; the new code shows in the Language list.
* A line you leave out shows in English.

Names you type in the admin menu (packs, welcome cards, rules, tour stops, pickup people) and item names are not translated: write them in your server's language.

---

## Database

These tables are created on first start:

| Table | What is in it |
| :--- | :--- |
| `fwb_starter_settings` | Every setting (one row per section) |
| `fwb_starter_claims` | Who took which pack, and their vehicles |
| `fwb_starter_daily` | Each character's daily streak |
| `fwb_starter_seen` | Characters that watched the city tour or closed the welcome screen |
| `fwb_starter_old` | Characters that were on the server before the first start |
